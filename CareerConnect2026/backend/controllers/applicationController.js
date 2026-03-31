const Application = require('../models/Application');
const Job = require('../models/Job');

exports.applyForJob = async (req, res) => {
    try {
        const { jobId } = req.body;
        const job = await Job.findById(jobId);
        if (!job) return res.status(404).json({ msg: 'Job not found' });

        const existingApp = await Application.findOne({ user: req.user.id, job: jobId });
        if (existingApp) return res.status(400).json({ msg: 'You have already applied for this job' });

        const application = new Application({
            user: req.user.id,
            job: jobId,
            status: 'Applied'
        });

        await application.save();
        res.json({ msg: 'Application submitted successfully', application });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};

exports.getApplications = async (req, res) => {
    try {
        const applications = await Application.find({ user: req.user.id }).populate('job').sort({ createdAt: -1 });
        res.json(applications);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};

exports.updateApplicationStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const application = await Application.findOne({ _id: req.params.id, user: req.user.id });
        if (!application) return res.status(404).json({ msg: 'Application not found' });
        
        application.status = status;
        await application.save();
        res.json(application);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};
