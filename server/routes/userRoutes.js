const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, getMyTrips } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

router.route('/profile').get(protect, getProfile).put(protect, updateProfile);
router.get('/trips', protect, getMyTrips);

module.exports = router;
