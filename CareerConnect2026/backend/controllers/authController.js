const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ msg: 'User already exists' });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        user = new User({ name, email, password: hashedPassword });
        await user.save();

        const payload = { user: { id: user.id } };
        jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' }, (err, token) => {
            if (err) throw err;
            res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        let user = await User.findOne({ email });
        if (!user) return res.status(400).json({ msg: 'Invalid Credentials' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ msg: 'Invalid Credentials' });

        const payload = { user: { id: user.id } };
        jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' }, (err, token) => {
            if (err) throw err;
            res.json({ token, user: { id: user.id, name: user.name, email: user.email, skills: user.skills } });
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.json(user);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.updateProfile = async (req, res) => {
    try {
        const { name, careerGoal } = req.body;
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ msg: 'User not found' });
        
        if (name) user.name = name;
        
        if (careerGoal && careerGoal !== user.careerGoal) {
            user.careerGoal = careerGoal;
            
            // Re-calculate metrics
            const roleRequirements = {
                'Software Engineer': ['React', 'Node.js', 'MongoDB', 'System Design', 'Git', 'Docker', 'AWS'],
                'Frontend Developer': ['React', 'CSS', 'HTML', 'JavaScript', 'TypeScript', 'Framer Motion', 'Tailwind'],
                'Backend Developer': ['Node.js', 'Express', 'MongoDB', 'SQL', 'Docker', 'System Design', 'Python'],
                'Full Stack Developer': ['React', 'Node.js', 'MongoDB', 'TypeScript', 'Docker', 'AWS', 'System Design']
            };

            const required = roleRequirements[careerGoal] || roleRequirements['Software Engineer'];
            const userSkills = user.skills || [];
            
            const missing = required.filter(skill => !userSkills.some(s => s.toLowerCase() === skill.toLowerCase()));
            user.missingSkills = missing;
            user.careerScore = Math.round(((required.length - missing.length) / required.length) * 100);
        }

        await user.save();
        res.json(user);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};
