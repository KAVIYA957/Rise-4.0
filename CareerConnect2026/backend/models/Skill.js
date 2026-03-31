const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    marketDemand: { type: Number, default: 50 }, // 0–100 scale
    description: String
});

module.exports = mongoose.model('Skill', SkillSchema);
