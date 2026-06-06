const express  = require('express');
const router   = express.Router();
const auth     = require('../middleware/authMiddleware');
const { startSession, sendMessage } = require('../controllers/interviewController');

router.post('/start',   auth, startSession);
router.post('/message', auth, sendMessage);

module.exports = router;