const express  = require('express');
const router   = express.Router();
const auth     = require('../middleware/authMiddleware');
const { submitAssessment, getLatestAssessment } = require('../controllers/assessmentController');

router.post('/',       auth, submitAssessment);
router.get('/latest',  auth, getLatestAssessment);

module.exports = router;