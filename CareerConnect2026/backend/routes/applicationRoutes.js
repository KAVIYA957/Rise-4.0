const express = require('express');
const router = express.Router();
const { applyForJob, getApplications, updateApplicationStatus } = require('../controllers/applicationController');
const auth = require('../middleware/auth');

router.post('/', auth, applyForJob);
router.get('/', auth, getApplications);
router.put('/:id', auth, updateApplicationStatus);

module.exports = router;
