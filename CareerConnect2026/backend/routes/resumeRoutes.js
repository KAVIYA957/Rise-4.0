const express = require('express');
const router = express.Router();
const { analyzeResume, upload } = require('../controllers/resumeController');
const auth = require('../middleware/auth');

router.post('/analyze', auth, (req, res, next) => {
    upload.single('resume')(req, res, (err) => {
        if (!err) return next();

        if (err.code === 'LIMIT_FILE_SIZE') {
            return res.status(413).json({ msg: 'File too large. Max 5MB.' });
        }

        return res.status(400).json({ msg: err.message || 'Upload failed' });
    });
}, analyzeResume);

module.exports = router;
