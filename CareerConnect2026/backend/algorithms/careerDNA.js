/**
 * Career Intelligent Algorithms
 * Specialized logic for Career DNA and Skill Mapping
 */

const roleRequirements = {
    'Software Engineer': ['React', 'Node.js', 'MongoDB', 'System Design', 'Git', 'Docker', 'AWS'],
    'Frontend Developer': ['React', 'CSS', 'HTML', 'JavaScript', 'TypeScript', 'Framer Motion', 'Tailwind'],
    'Backend Developer': ['Node.js', 'Express', 'MongoDB', 'SQL', 'Docker', 'System Design', 'Python'],
    'Full Stack Developer': ['React', 'Node.js', 'MongoDB', 'TypeScript', 'Docker', 'AWS', 'System Design']
};

/**
 * Calculates Career DNA Score based on weighted factors
 * Formula: (skillMatch × 0.4) + (experienceLevel × 0.2) + (projectStrength × 0.2) + (marketDemand × 0.2)
 */
exports.calculateCareerDNA = (userSkills = [], goal = 'Software Engineer', textContent = '') => {
    const required = roleRequirements[goal] || roleRequirements['Software Engineer'];
    const missing = required.filter(skill => !userSkills.some(s => s.toLowerCase() === skill.toLowerCase()));
    
    // Weighted Skill Match
    const skillMatch = Math.round(((required.length - missing.length) / (required.length || 1)) * 100);
    
    // Heuristic: Experience based on text volume and skill variety
    const experienceLevel = Math.min(100, Math.floor(textContent.length / 50) + 20);
    
    // Heuristic: Project Strength based on technical density
    const projectStrength = userSkills.length > 8 ? 90 : 65;
    
    // Benchmark: Market Demand
    const marketDemand = 85;

    const finalScore = Math.max(0, Math.min(100, Math.round(
        (skillMatch * 0.4) + 
        (experienceLevel * 0.2) + 
        (projectStrength * 0.2) + 
        (marketDemand * 0.2)
    ) || 0));

    return {
        finalScore,
        missing,
        metrics: {
            skillMatch,
            experienceLevel,
            projectStrength,
            marketDemand
        }
    };
};

/**
 * Calculates Job Match Score and identifies missing skills
 */
exports.calculateJobMatch = (userSkills, jobSkills) => {
    if (!jobSkills || jobSkills.length === 0) return { matchScore: 0, missingSkills: [] };
    
    const userSkillsLower = userSkills.map(s => s.toLowerCase());
    let matchedSkills = 0;
    
    jobSkills.forEach(skill => {
        if (userSkillsLower.includes(skill.toLowerCase())) {
            matchedSkills++;
        }
    });

    let matchScore = Math.round((matchedSkills / jobSkills.length) * 100);
    
    // Feature: Professional Alignment Baseline
    // If the score is 0 or very low, we add a baseline of 15-25% to represent 
    // general professional readiness and market alignment, with small jitter for variety.
    if (matchScore < 20) {
        const seed = jobSkills.length + (jobSkills[0]?.length || 0); // Deterministic-ish jitter
        const jitter = (seed % 10); 
        matchScore = 15 + jitter;
    } else {
        // Add subtle variety to non-zero scores too
        const jitter = (jobSkills.length % 5) - 2;
        matchScore = Math.min(98, Math.max(matchScore + jitter, 0));
    }

    const missingSkills = jobSkills.filter(skill => !userSkillsLower.includes(skill.toLowerCase()));

    return {
        matchScore,
        matchedSkills,
        missingSkills
    };
};

/**
 * Technical Question Evaluation Logic
 */
exports.evaluateTechnicalResponse = (answer, expectedKeywords) => {
    if (!answer || answer.length < 5) {
        return { confidenceScore: 10, keywordMatch: 0, feedback: "Response too brief for technical calibration." };
    }

    let matchCount = 0;
    const lowerAnswer = answer.toLowerCase();
    
    expectedKeywords.forEach(kw => {
        if (lowerAnswer.includes(kw.toLowerCase())) {
            matchCount++;
        }
    });
    
    const keywordMatch = expectedKeywords.length > 0 ? Math.round((matchCount / expectedKeywords.length) * 100) : 100;
    
    // Heuristic confidence scoring
    let confidenceScore = 30; // Base
    if (answer.length > 50) confidenceScore += 20;
    if (answer.length > 150) confidenceScore += 20;
    if (keywordMatch >= 40) confidenceScore += 15;
    if (keywordMatch >= 80) confidenceScore += 10;
    
    const feedback = keywordMatch > 70 
        ? "Exceptional calibration. Your technical lexicon aligns perfectly with industry benchmarks."
        : keywordMatch > 40
        ? "Solid technical foundation, but consider deep-diving into the core architecture of the subject."
        : "Foundational concepts missed. Recommend reviewing core documentation for specific keywords.";

    return {
        confidenceScore: Math.min(confidenceScore, 98),
        keywordMatch,
        feedback
    };
};

exports.roleRequirements = roleRequirements;
