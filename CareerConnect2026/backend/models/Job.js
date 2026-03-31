const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    title: { type: String, required: true },
    company: { type: String, required: true },
    salary: { type: String },
    location: { type: String },
    skillsRequired: [{ type: String }],
    description: { type: String },
    responsibilities: [{ type: String }],
    benefits: [{ type: String }],
    companyCulture: { type: String },
    growthMetrics: { type: Object }
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);
