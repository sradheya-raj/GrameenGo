const express = require('express');
const router = express.Router();
const { createDonation, getAllDonations } = require('../controllers/donationController');

router.post('/create', createDonation);
router.get('/all', getAllDonations);

module.exports = router;
