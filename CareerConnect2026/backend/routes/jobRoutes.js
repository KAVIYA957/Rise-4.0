const express = require('express');
const router = express.Router();
const { getJobs, getJobById } = require('../controllers/jobController');
const auth = require('../middleware/auth');

// Optional auth to get personalized match scores
const authOptional = require('../middleware/authOptional'); 

router.get('/', authOptional, getJobs);
router.get('/:id', authOptional, getJobById);

module.exports = router;
