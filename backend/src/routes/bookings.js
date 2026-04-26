const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const bookingController = require('../controllers/bookingController');

router.post('/', bookingController.create);
router.get('/user', bookingController.getUserBookings);
router.get('/:id', bookingController.getBookingById);

module.exports = router;
