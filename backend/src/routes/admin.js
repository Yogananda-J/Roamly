const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

router.get('/stats', protect, (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
  res.json({ users: 120, bookings: 450, revenue: 12345 });
});

module.exports = router;
