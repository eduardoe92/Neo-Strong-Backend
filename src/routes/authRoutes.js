const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middlewares/authMiddleware');

router.post('/register', authController.register);
router.post('/login', authController.login);

router.get('/profile', authMiddleware, (req, res) => {
    if (typeof authController.getProfile !== 'function') {
        console.error('ERROR: authController.getProfile no es una función.');
        return res.status(500).json({ message: 'Error de configuración en el servidor.' });
    }
    return authController.getProfile(req, res);
});

module.exports = router;