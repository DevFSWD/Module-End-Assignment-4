const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/userController');
const auth = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);

router.get('/profile', auth, (req, res) => {
  res.json({ id: req.user.id, role: req.user.role, message: 'This is your profile' });
});

module.exports = router;