require('dotenv').config();
const mongoose = require('mongoose');
const Skill = require('../models/Skill');
const Job = require('../models/Job');
const User = require('../models/User');
const CareerReport = require('../models/CareerReport');
const bcrypt = require('bcryptjs');

const skillsData = [
    { name: 'React', category: 'Frontend', marketDemand: 95 },
    { name: 'Node.js', category: 'Backend', marketDemand: 90 },
    { name: 'MongoDB', category: 'Database', marketDemand: 80 },
    { name: 'Docker', category: 'DevOps', marketDemand: 85 },
    { name: 'AWS', category: 'Cloud', marketDemand: 92 },
    { name: 'Python', category: 'Backend', marketDemand: 88 },
    { name: 'Java', category: 'Backend', marketDemand: 82 },
    { name: 'System Design', category: 'Architecture', marketDemand: 89 },
    { name: 'Machine Learning', category: 'Data Science', marketDemand: 86 },
    { name: 'SQL', category: 'Database', marketDemand: 84 },
    { name: 'TypeScript', category: 'Frontend', marketDemand: 91 },
    { name: 'Tailwind CSS', category: 'Frontend', marketDemand: 87 }
];

const jobsData = [
    {
        title: 'Frontend Developer',
        company: 'Google',
        location: 'Mountain View, CA',
        description: 'Building world-class UI for the next generation of search.',
        skillsRequired: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
        salary: '$150,000 - $200,000',
        experienceLevel: 'Senior'
    },
    {
        title: 'Full Stack Engineer',
        company: 'Amazon',
        location: 'Seattle, WA',
        description: 'Scalable cloud-integrated services across the full stack.',
        skillsRequired: ['React', 'Node.js', 'MongoDB', 'AWS'],
        salary: '$140,000 - $190,000',
        experienceLevel: 'Mid'
    },
    {
        title: 'Backend Developer',
        company: 'Microsoft',
        location: 'Redmond, WA',
        description: 'Core infrastructure for distributed cloud computing systems.',
        skillsRequired: ['Node.js', 'SQL', 'Docker', 'System Design'],
        salary: '$160,000 - $210,000',
        experienceLevel: 'Senior'
    },
    {
        title: 'Software Engineer',
        company: 'Netflix',
        location: 'Los Gatos, CA',
        description: 'High-performance streaming engine optimization.',
        skillsRequired: ['Java', 'Node.js', 'Docker', 'AWS'],
        salary: '$180,000 - $250,000',
        experienceLevel: 'Senior'
    },
    {
        title: 'Cloud Architect',
        company: 'Apple',
        location: 'Cupertino, CA',
        description: 'Designing high-availability systems for global distribution.',
        skillsRequired: ['AWS', 'Docker', 'System Design', 'Kubernetes'],
        salary: '$200,000 - $300,000',
        experienceLevel: 'Lead'
    },
    {
        title: 'Junior Web Developer',
        company: 'Zillow',
        location: 'Remote',
        description: 'Collaborative development for real estate marketplace features.',
        skillsRequired: ['React', 'JavaScript', 'HTML', 'CSS'],
        salary: '$80,000 - $110,000',
        experienceLevel: 'Junior'
    },
    {
        title: 'Data Engineer',
        company: 'Meta',
        location: 'Menlo Park, CA',
        description: 'Constructing robust data pipelines at multi-terabyte scale.',
        skillsRequired: ['Python', 'SQL', 'MongoDB', 'AWS'],
        salary: '$170,000 - $220,000',
        experienceLevel: 'Mid-Senior'
    },
    {
        title: 'Site Reliability Engineer',
        company: 'Stripe',
        location: 'San Francisco, CA',
        description: 'Ensuring 99.999% uptime for global financial transactions.',
        skillsRequired: ['Go', 'Docker', 'AWS', 'System Design'],
        salary: '$190,000 - $240,000',
        experienceLevel: 'Senior'
    },
    {
        title: 'Mobile Engineer (React Native)',
        company: 'Airbnb',
        location: 'Remote',
        description: 'Creating high-fidelity mobile experiences for global travelers.',
        skillsRequired: ['React', 'TypeScript', 'Tailwind CSS'],
        salary: '$155,000 - $195,000',
        experienceLevel: 'Mid'
    },
    {
        title: 'Backend Systems Expert',
        company: 'Uber',
        location: 'Chicago, IL',
        description: 'Solving real-time logistical challenges at planetary scale.',
        skillsRequired: ['Java', 'SQL', 'Docker', 'System Design'],
        salary: '$165,000 - $215,000',
        experienceLevel: 'Senior'
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Seed connection established...');

        // Clear existing data
        await Skill.deleteMany({});
        await Job.deleteMany({});
        await User.deleteMany({});
        await CareerReport.deleteMany({});
        console.log('Existing analytics cleared...');

        // Insert Skills
        await Skill.insertMany(skillsData);
        console.log('Skill intelligence seeded...');

        // Insert Jobs
        await Job.insertMany(jobsData);
        console.log('Global job listings seeded...');

        // Insert Demo Evaluator (Existing)
        const hashedPassword1 = await bcrypt.hash('demo123', 10);
        const demoUser = new User({
            name: 'Demo Principal Engineer',
            email: 'demo@careerconnect.com',
            password: hashedPassword1,
            skills: ['React', 'Node.js', 'JavaScript', 'AWS'],
            experienceLevel: 75,
            projectStrength: 82,
            marketDemand: 90,
            careerScore: 82,
            careerGoal: 'Full Stack Architect'
        });
        await demoUser.save();
        console.log('Demo evaluator identity seeded (Pass: demo123)...');

        // Insert Requested Demo User (New)
        const hashedPassword2 = await bcrypt.hash('password123', 10);
        const kaviyaUser = new User({
            name: 'Kaviya Demo',
            email: 'kaviya123@gmail.com',
            password: hashedPassword2,
            skills: ['Java', 'SQL', 'Testing', 'Python'],
            experienceLevel: 60,
            projectStrength: 70,
            marketDemand: 85,
            careerScore: 72,
            careerGoal: 'Software Engineer'
        });
        await kaviyaUser.save();
        console.log('Kaviya demo user seeded (Pass: password123)...');

        // Insert Career Report for Demo User
        const report = new CareerReport({
            userId: demoUser._id,
            careerDNAScore: 82,
            skillGap: ['Docker', 'System Design', 'TypeScript'],
            recommendedSkills: ['Docker', 'AWS', 'Microservices'],
            careerGoal: 'Full Stack Architect'
        });
        await report.save();
        console.log('Intelligence report synchronization complete...');

        console.log('Database seeded successfully.');
        process.exit();
    } catch (err) {
        console.error('Seeding Engine Failure:', err);
        process.exit(1);
    }
};

seedDB();
