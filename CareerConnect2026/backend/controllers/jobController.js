const Job = require('../models/Job');
const User = require('../models/User');
const { calculateJobMatch } = require('../algorithms/careerDNA');

exports.getJobs = async (req, res) => {
    try {
        const jobs = await Job.find().sort({ createdAt: -1 });
        
        let userSkills = [];
        if (req.user) {
            const user = await User.findById(req.user.id);
            if (user) userSkills = user.skills || [];
        }

        const jobsWithMatchScore = jobs.map(job => {
            const { matchScore, matchedSkills, missingSkills } = calculateJobMatch(userSkills, job.skillsRequired);

            return {
                ...job._doc,
                matchScore,
                matchedSkills,
                missingSkills
            };
        });

        res.json(jobsWithMatchScore);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};

exports.getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        if (!job) return res.status(404).json({ msg: 'Job not found' });
        
        let userSkills = [];
        if (req.user) {
            const user = await User.findById(req.user.id);
            if (user) userSkills = user.skills || [];
        }

        const { matchScore, missingSkills } = calculateJobMatch(userSkills, job.skillsRequired);

        res.json({
            ...job._doc,
            matchScore,
            missingSkills
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};
