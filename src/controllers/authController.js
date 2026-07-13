const UserModel = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const authController = {
    register: async (req, res) => {
        try {
            const { name, email, phone, birth_date, shipping_address, password } = req.body;
            if (!name || !email || !password) {
                return res.status(400).json({ message: 'Nombre, email y contraseña son obligatorios.' });
            }
            const existingUser = await UserModel.findByEmail(email);
            if (existingUser) {
                return res.status(400).json({ message: 'El correo electrónico ya está registrado.' });
            }
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);
            const newUser = await UserModel.create({
                name, email, phone, birth_date, shipping_address, password: hashedPassword
            });
            res.status(201).json({ message: 'Usuario registrado exitosamente.', user: newUser });
        } catch (error) {
            console.error('Error en el registro:', error);
            res.status(500).json({ message: 'Error interno del servidor al registrar usuario.' });
        }
    },

    login: async (req, res) => {
        try {
            const { email, password } = req.body;
            if (!email || !password) {
                return res.status(400).json({ message: 'Email y contraseña son obligatorios.' });
            }
            const user = await UserModel.findByEmail(email);
            if (!user) {
                return res.status(401).json({ message: 'Credenciales inválidas.' });
            }
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return res.status(401).json({ message: 'Credenciales inválidas.' });
            }
            const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '24h' });
            res.json({ message: 'Login exitoso.', token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
        } catch (error) {
            console.error('Error en el login:', error);
            res.status(500).json({ message: 'Error interno del servidor al iniciar sesión.' });
        }
    },

    // En tu authController.js
    getProfile: async (req, res) => {
        try {
            const userId = req.user.id;
            const user = await UserModel.findById(userId);

            if (!user) {
                return res.status(404).json({ message: 'Usuario no encontrado.' });
            }
            res.json({
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                phone: user.phone,
                birth_date: user.birth_date,
                shipping_address: user.shipping_address
            });
        } catch (error) {
            console.error('Error al obtener perfil:', error);
            res.status(500).json({ message: 'Error interno del servidor.' });
        }
    },

    updateProfile: async (req, res) => {
        try {
            const userId = req.user.id;
            const { name, phone, birth_date, shipping_address } = req.body;
            const updatedUser = await UserModel.update(userId, {
                name, phone, birth_date, shipping_address
            });

            res.json({ message: 'Perfil actualizado con éxito.', user: updatedUser });
        } catch (error) {
            console.error('Error al actualizar perfil:', error);
            res.status(500).json({ message: 'Error interno del servidor.' });
        }
    }
};

module.exports = {
    register: authController.register,
    login: authController.login,
    getProfile: authController.getProfile,
    updateProfile: authController.updateProfile
};