const express = require('express');
const router = express.Router();
const { searchRoutes, getRouteById } = require('../controllers/routeController');
const { protect } = require('../middleware/auth');

router.get('/', searchRoutes);
router.get('/:id', getRouteById);

module.exports = router;
