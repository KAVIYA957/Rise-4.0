const User = require('../models/User');

exports.generateRoadmap = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ msg: 'User not found' });
        
        const missing = user.missingSkills || [];
        
        const roadmap = missing.map((skill, index) => {
             return {
                 id: index + 1,
                 title: `Learn ${skill}`,
                 desc: `Master the fundamentals of ${skill} to close your skill gap for your target role of ${user.careerGoal || 'Software Engineer'}.`,
                 status: index === 0 ? 'current' : 'upcoming'
             }
        });
        
        if (roadmap.length === 0) {
            roadmap.push({ id: 1, title: 'Start Interviewing', desc: 'You have no major skill gaps detected! Navigate to the Jobs board to start applying.', status: 'current' });
            roadmap.push({ id: 2, title: 'Negotiate Offers', desc: 'Prepare to negotiate your salary for your new roles.', status: 'upcoming' });
        }
        
        res.json({ roadmap });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};
