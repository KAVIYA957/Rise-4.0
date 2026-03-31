const mongoose = require('mongoose');

const CareerReportSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    careerDNAScore: { type: Number, required: true },
    skillGap: [String],
    recommendedSkills: [String],
    careerGoal: String,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('CareerReport', CareerReportSchema);
