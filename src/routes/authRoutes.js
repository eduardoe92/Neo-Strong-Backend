const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middlewares/authMiddleware');

router.post('/register', authController.register);
router.get('/profile', authMiddleware, authController.getProfile);
router.post('/login', authController.login);

module.exports = router;