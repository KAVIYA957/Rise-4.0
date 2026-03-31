const { evaluateTechnicalResponse } = require('../algorithms/careerDNA');

exports.evaluateAnswer = async (req, res) => {
    try {
        const { answer, expectedKeywords } = req.body;
        
        const result = evaluateTechnicalResponse(answer, expectedKeywords);
        
        res.json(result);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};
