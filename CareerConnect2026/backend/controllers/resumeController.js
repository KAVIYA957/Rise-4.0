const multer = require('multer');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
const User = require('../models/User');
const CareerReport = require('../models/CareerReport');
const { calculateCareerDNA } = require('../algorithms/careerDNA');

const storage = multer.memoryStorage();
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;

const detectFileKind = (file) => {
    const mimetype = (file?.mimetype || '').toLowerCase();
    const name = (file?.originalname || '').toLowerCase();

    if (mimetype === 'application/pdf' || mimetype === 'application/x-pdf' || mimetype === 'application/acrobat') return 'pdf';
    if (mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') return 'docx';

    if (name.endsWith('.pdf')) return 'pdf';
    if (name.endsWith('.docx')) return 'docx';

    return null;
};

exports.upload = multer({
    storage,
    limits: { fileSize: MAX_FILE_SIZE_BYTES },
    fileFilter: (req, file, cb) => {
        const kind = detectFileKind(file);
        if (!kind) return cb(new Error('Unsupported file type. Use PDF or DOCX.'));
        cb(null, true);
    }
});

const keywords = [
    'React', 'Node.js', 'Node', 'MongoDB', 'Python', 'Java', 'AWS', 
    'TypeScript', 'System Design', 'Testing', 'Express', 'Next.js', 
    'Angular', 'Vue', 'SQL', 'Docker', 'Kubernetes', 'C++', 'C#', 'Go', 
    'JavaScript', 'HTML', 'CSS', 'Tailwind', 'Framer Motion'
];

exports.analyzeResume = async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ msg: 'No file uploaded' });
        
        const kind = detectFileKind(req.file);
        if (!kind) return res.status(400).json({ msg: 'Unsupported file type. Use PDF or DOCX.' });

        let text = '';
        let meta = { kind };

        if (kind === 'pdf') {
            const pdfData = await pdfParse(req.file.buffer);
            text = pdfData?.text || '';
            meta = { ...meta, pages: pdfData?.numpages };
        } else {
            const docxData = await mammoth.extractRawText({ buffer: req.file.buffer });
            text = docxData?.value || '';
        }

        text = text.replace(/\u0000/g, '').trim();
        if (!text) {
            return res.status(422).json({ msg: 'Unable to extract text from this file. Try a text-based PDF/DOCX.' });
        }

        const lowerText = text.toLowerCase();
        let extractedSkills = [];
        keywords.forEach(kw => {
            if (lowerText.includes(kw.toLowerCase())) {
                extractedSkills.push(kw);
            }
        });

        extractedSkills = [...new Set(extractedSkills)];

        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ msg: 'User not found' });
        const goal = user.careerGoal || 'Software Engineer';
        
        // Use central algorithm for scoring and gap analysis
        const { finalScore, missing, metrics } = calculateCareerDNA(extractedSkills || [], goal, text || '');
        
        user.skills = extractedSkills;
        user.missingSkills = missing;
        user.careerScore = finalScore;
        user.experienceLevel = metrics.experienceLevel;
        user.projectStrength = metrics.projectStrength;
        user.marketDemand = metrics.marketDemand;

        await user.save();

        // Create a persistent Career Report
        const report = new CareerReport({
            userId: user._id,
            careerDNAScore: finalScore,
            skillGap: missing,
            recommendedSkills: missing, // Initial recommendation matches current gaps
            careerGoal: goal
        });
        await report.save();

        res.json({ 
            skills: extractedSkills, 
            missingSkills: missing,
            careerScore: finalScore,
            metrics,
            careerGoal: goal,
            extractedText: text,
            meta: { ...meta, length: text.length, filename: req.file.originalname },
            msg: 'Career DNA Analysis Complete' 
        });
    } catch (err) {
        console.error("ANALYSIS_ERROR:", err);
        return res.status(500).json({ 
            msg: 'Server error during resume analysis', 
            error: err.message,
            stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
        });
    }
};
