const express = require('express');
const User = require('../models/User');
const { auth, isAdmin, isSelfOrAdmin } = require('../middleware/auth');
const router = express.Router();

// Получить пользователя по ID
router.get('/:id', auth, isSelfOrAdmin, async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ['password'] }
    });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Получить всех пользователей (только админ)
router.get('/', auth, isAdmin, async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['password'] }
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Блокировка пользователя
router.patch('/:id/status', auth, isSelfOrAdmin, async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    user.isActive = req.body.isActive;
    await user.save();
    
    res.json({ 
      id: user.id, 
      isActive: user.isActive,
      message: `User ${user.isActive ? 'activated' : 'deactivated'}`
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;