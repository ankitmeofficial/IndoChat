const express = require('express');
const { register, login, getUsers, updatePublicKey } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/users', protect, getUsers);
router.put('/update-key', protect, updatePublicKey);

module.exports = router;
