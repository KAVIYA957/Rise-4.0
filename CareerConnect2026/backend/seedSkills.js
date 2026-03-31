require('dotenv').config();
const mongoose = require('mongoose');
const Skill = require('./models/Skill');

const seedSkills = [
    { name: 'React', category: 'Frontend', marketDemand: 95, description: 'A JavaScript library for building user interfaces.' },
    { name: 'Vue.js', category: 'Frontend', marketDemand: 75, description: 'The Progressive JavaScript Framework.' },
    { name: 'Angular', category: 'Frontend', marketDemand: 70, description: 'A platform for building mobile and desktop web applications.' },
    { name: 'Node.js', category: 'Backend', marketDemand: 90, description: 'JavaScript runtime built on Chromes V8 JavaScript engine.' },
    { name: 'Express', category: 'Backend', marketDemand: 85, description: 'Fast, unopinionated, minimalist web framework for Node.js.' },
    { name: 'Python', category: 'Backend', marketDemand: 92, description: 'A programming language that lets you work quickly and integrate systems more effectively.' },
    { name: 'MongoDB', category: 'Database', marketDemand: 88, description: 'The database for modern applications.' },
    { name: 'PostgreSQL', category: 'Database', marketDemand: 82, description: 'The Worlds Most Advanced Open Source Relational Database.' },
    { name: 'Docker', category: 'DevOps', marketDemand: 80, description: 'Empowering App Development for Developers and Teams.' },
    { name: 'Kubernetes', category: 'DevOps', marketDemand: 78, description: 'Production-Grade Container Orchestration.' },
    { name: 'AWS', category: 'Cloud', marketDemand: 94, description: 'Amazon Web Services offers reliable, scalable, and inexpensive cloud computing services.' },
    { name: 'Azure', category: 'Cloud', marketDemand: 86, description: 'Cloud computing services for building, testing, deploying, and managing applications.' },
    { name: 'System Design', category: 'Architecture', marketDemand: 88, description: 'The process of defining the architecture, components, modules, interfaces, and data for a system.' },
    { name: 'Microservices', category: 'Architecture', marketDemand: 84, description: 'An architectural style that structures an application as a collection of services.' }
];

mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        console.log('MongoDB Connected for Seeding Skills');
        await Skill.deleteMany();
        console.log('Old skills removed');
        await Skill.insertMany(seedSkills);
        console.log('New skills inserted');
        process.exit();
    })
    .catch(err => {
        console.error(err);
        process.exit(1);
    });
