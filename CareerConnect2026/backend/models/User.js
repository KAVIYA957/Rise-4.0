const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    skills: [{ type: String }],
    missingSkills: [{ type: String }],
    careerGoal: { type: String, default: 'Software Engineer' },
    careerScore: { type: Number, default: 0 },
    experienceLevel: { type: Number, default: 0 }, // 0 to 100
    projectStrength: { type: Number, default: 0 }, // 0 to 100
    marketDemand: { type: Number, default: 0 }, // 0 to 100
    role: { type: String, default: 'user' }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
