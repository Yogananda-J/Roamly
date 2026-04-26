const express = require('express');
const router = express.Router();
const { search, getById, create } = require('../controllers/tripController');
const { protect } = require('../middleware/auth');

router.get('/', search);
router.get('/:id', getById);
router.post('/', protect, create);

module.exports = router;
