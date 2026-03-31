const Skill = require('../models/Skill');

exports.getSkills = async (req, res) => {
    try {
        const skills = await Skill.find();
        res.json(skills);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.addSkill = async (req, res) => {
    try {
        const { name, category, marketDemand, description } = req.body;
        let skill = await Skill.findOne({ name });
        if (skill) return res.status(400).json({ msg: 'Skill already exists' });

        skill = new Skill({ name, category, marketDemand, description });
        await skill.save();
        res.json(skill);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};
