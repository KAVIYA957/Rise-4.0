const express = require('express');
const router = express.Router();
const { generateRoadmap } = require('../controllers/roadmapController');
const auth = require('../middleware/auth');

router.get('/generate', auth, generateRoadmap);

module.exports = router;
