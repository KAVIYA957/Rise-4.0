const express = require('express');
const router = express.Router();
const { getSkills, addSkill } = require('../controllers/skillController');
const auth = require('../middleware/auth');

router.get('/', getSkills);
router.post('/', auth, addSkill);

module.exports = router;
