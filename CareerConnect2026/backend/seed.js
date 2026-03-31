require('dotenv').config();
const mongoose = require('mongoose');
const Job = require('./models/Job');
const Skill = require('./models/Skill');
const User = require('./models/User');
const Application = require('./models/Application');
const CareerReport = require('./models/CareerReport');
const bcrypt = require('bcryptjs');

const seedSkills = [
    { name: 'React', category: 'Frontend', marketDemand: 95, description: 'User interface library for dynamic web apps.' },
    { name: 'Node.js', category: 'Backend', marketDemand: 88, description: 'JavaScript runtime for scalable network applications.' },
    { name: 'MongoDB', category: 'Database', marketDemand: 82, description: 'NoSQL database for modern applications.' },
    { name: 'TypeScript', category: 'Architecture', marketDemand: 90, description: 'Typed superset of JavaScript.' },
    { name: 'Docker', category: 'DevOps', marketDemand: 85, description: 'Containerization platform.' },
    { name: 'AWS', category: 'Cloud', marketDemand: 92, description: 'Amazon Web Services cloud platform.' },
    { name: 'System Design', category: 'Architecture', marketDemand: 88, description: 'Architecting large scale applications.' },
    { name: 'Framer Motion', category: 'Frontend', marketDemand: 75, description: 'Animation library for React.' },
    { name: 'Tailwind', category: 'Frontend', marketDemand: 85, description: 'Utility-first CSS framework.' },
    { name: 'Python', category: 'Backend', marketDemand: 94, description: 'General purpose programming language.' },
    { name: 'Express', category: 'Backend', marketDemand: 80, description: 'Web application framework for Node.js.' },
    { name: 'SQL', category: 'Database', marketDemand: 88, description: 'Structured Query Language.' },
    { name: 'Next.js', category: 'Frontend', marketDemand: 91, description: 'React framework for server-side rendering.' }
];

const seedJobs = [
    {
        title: 'Senior Frontend Engineer',
        company: 'AI Dynamic Systems',
        salary: '$130,000 - $160,000',
        location: 'Remote',
        skillsRequired: ['React', 'TypeScript', 'Tailwind', 'Framer Motion', 'Next.js'],
        description: 'Lead the frontend development of our core AI dashboard using React and advanced animations.',
        responsibilities: [
            'Architect complex UI components with Framer Motion',
            'Develop high-performance React features',
            'Collaborate with designers on premium UX'
        ],
        benefits: [
            'Premium Health Insurance',
            'Remote-first Culture',
            'Learning Stipend ($5k/year)'
        ],
        companyCulture: 'Innovation-driven, fast-paced, and highly collaborative environment focused on cutting-edge AI.',
        growthMetrics: { retention: 94, promotionRate: 20 }
    },
    {
        title: 'Backend Systems Architect',
        company: 'CloudScale Solutions',
        salary: '$140,000 - $180,000',
        location: 'New York, NY',
        skillsRequired: ['Node.js', 'Express', 'MongoDB', 'Docker', 'System Design', 'AWS'],
        description: 'Design and optimize distributed backend systems for our cloud-native enterprise customers.',
        responsibilities: [
            'Design scalable microservices architecture',
            'Optimize database performance and query cycles',
            'Implement robust security protocols'
        ],
        benefits: [
            'Stock Options',
            'Unlimited PTO',
            'Gym Membership'
        ],
        companyCulture: 'Data-driven and engineering-led culture with a focus on reliability and scalability.',
        growthMetrics: { retention: 88, promotionRate: 15 }
    },
    {
        title: 'Full Stack Developer',
        company: 'Nexus FinTech',
        salary: '$110,000 - $145,000',
        location: 'San Francisco, CA',
        skillsRequired: ['React', 'Node.js', 'MongoDB', 'TypeScript', 'Docker'],
        description: 'Build end-to-end financial tools using a modern technical stack.',
        responsibilities: [
            'Maintain and scale full-stack financial applications',
            'Integrate third-party payment gateways',
            'Review code and mentor junior developers'
        ],
        benefits: [
            '401(k) Match',
            'Commuter Benefits',
            'Daily Catered Lunch'
        ],
        companyCulture: 'Professional yet dynamic environment where financial expertise meets technical innovation.',
        growthMetrics: { retention: 91, promotionRate: 18 }
    },
    {
        title: 'Junior Software Engineer',
        company: 'FutureCode',
        salary: '$80,000 - $100,000',
        location: 'Austin, TX',
        skillsRequired: ['JavaScript', 'HTML', 'CSS', 'React', 'Node.js'],
        description: 'Entry-level position focusing on building internal tools and learning modern development patterns.',
        responsibilities: [
            'Support feature development for internal platforms',
            'Fix bugs and optimize existing codebases',
            'Participate in daily standups and sprint planning'
        ],
        benefits: [
            'Mentorship Program',
            'Annual Tech Budget',
            'Parental Leave'
        ],
        companyCulture: 'Inclusive and supportive environment designed to accelerate junior talent growth.',
        growthMetrics: { retention: 95, promotionRate: 25 }
    },
    {
        title: 'DevOps Engineer',
        company: 'Infrasource',
        salary: '$120,000 - $155,000',
        location: 'Remote',
        skillsRequired: ['Docker', 'AWS', 'Kubernetes', 'CI/CD', 'System Design'],
        description: 'Manage our infrastructure pipelines and ensure high availability across global regions.',
        responsibilities: [
            'Automate deployment pipelines (CI/CD)',
            'Monitor system uptime and performance',
            'Implement infrastructure as code (IaC)'
        ],
        benefits: [
            'Comp Time',
            'Global Team Retreats',
            'Home Office Stipend'
        ],
        companyCulture: 'Reliability-obsessed culture where automation is the first principle of engineering.',
        growthMetrics: { retention: 85, promotionRate: 12 }
    }
];

const getHashedPassword = async (password) => {
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(password, salt);
};

mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        console.log('MongoDB Connected for High-Level Seeding');
        
        // 1. Clear Old Data
        await Job.deleteMany();
        await Skill.deleteMany();
        await User.deleteMany();
        await CareerReport.deleteMany();
        
        // Use a safe drop for applications to clear legacy indices
        try {
            await mongoose.connection.db.dropCollection('applications');
            console.log('Collection dropped');
        } catch (e) {
            await Application.deleteMany();
            console.log('Old applications removed (Drop skipped as collection did not exist)');
        }
        console.log('--- RESET: Old data flushed ---');

        // 2. Seed Jobs
        const jobs = await Job.insertMany(seedJobs);
        console.log('New premium jobs inserted');

        // 3. Seed Skills
        await Skill.insertMany(seedSkills);
        console.log('Neural skill nodes synced');

        // 4. Seed Demo User
        const hashedPassword = await getHashedPassword('kaviya123');
        const user = new User({
            name: 'Kaviya Demo',
            email: 'kaviya123@gmail.com',
            password: hashedPassword,
            skills: ['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind'],
            careerGoal: 'Full Stack Developer',
            careerScore: 78,
            experienceLevel: 45,
            projectStrength: 70,
            marketDemand: 85,
            missingSkills: ['Node.js', 'MongoDB', 'Docker', 'System Design']
        });
        await user.save();
        console.log('Demo Identity Activated: kaviya123@gmail.com');

        // 5. Seed Applications (Filling the Kanban Board)
        const demoApplications = [
            { user: user._id, job: jobs[0]._id, status: 'Applied' },
            { user: user._id, job: jobs[1]._id, status: 'Interview' },
            { user: user._id, job: jobs[2]._id, status: 'Offer' },
            { user: user._id, job: jobs[3]._id, status: 'Applied' }
        ];
        await Application.insertMany(demoApplications);
        console.log('Demo Applications Initialized (Pipeline filled)');

        // 6. Seed a Career Report
        const report = new CareerReport({
            userId: user._id,
            careerDNAScore: 78,
            skillGap: ['Node.js', 'MongoDB', 'Docker', 'System Design'],
            recommendedSkills: ['Node.js', 'Express', 'System Design'],
            careerGoal: 'Full Stack Developer'
        });
        await report.save();
        console.log('Neural Career Report Generated');

        console.log('--- SEEDING COMPLETE: Pipeline Ready ---');
        process.exit();
    })
    .catch(err => {
        console.error('Seeding failed:', err);
        process.exit(1);
    });
