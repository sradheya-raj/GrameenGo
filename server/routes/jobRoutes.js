const express = require('express');
const router = express.Router();
const { applyJob, getAllJobs, updateJobStatus } = require('../controllers/jobController');
const { protect, authorize } = require('../middleware/auth');

router.post('/apply', applyJob);
router.get('/all', protect, authorize('admin'), getAllJobs);
router.put('/:id/status', protect, authorize('admin'), updateJobStatus);

module.exports = router;
