const express = require('express');
const router  = express.Router();
const auth    = require('../middleware/authMiddleware');
const db      = require('../config/db');

router.get('/:assessmentId', auth, async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM roadmaps WHERE assessment_id = ? AND user_id = ?',
      [req.params.assessmentId, req.userId]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Roadmap not found.' });
    res.json({ roadmap: JSON.parse(rows[0].roadmap_data || '[]') });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch roadmap.', details: err.message });
  }
});

module.exports = router;