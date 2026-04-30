const express = require('express');
const router = express.Router();
const { getDriverProfile, toggleOnline, updateLocation, getDriverRequests, getDriverEarnings } = require('../controllers/driverController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.use(authorize('driver', 'admin'));

router.get('/me', getDriverProfile);
router.put('/toggle-online', toggleOnline);
router.put('/location', updateLocation);
router.get('/requests', getDriverRequests);
router.get('/earnings', getDriverEarnings);

module.exports = router;
