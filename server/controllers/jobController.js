const JobApplication = require('../models/JobApplication');

const applyJob = async (req, res) => {
  try {
    const { name, email, phone, disabilityType, preferredRole, resumeUrl } = req.body;
    const application = await JobApplication.create({
      name, email, phone, disabilityType, preferredRole, resumeUrl
    });
    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllJobs = async (req, res) => {
  try {
    const jobs = await JobApplication.find().sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateJobStatus = async (req, res) => {
  try {
    const job = await JobApplication.findById(req.params.id);
    if (job) {
      job.status = req.body.status;
      await job.save();
      res.json(job);
    } else {
      res.status(404).json({ message: 'Application not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { applyJob, getAllJobs, updateJobStatus };
