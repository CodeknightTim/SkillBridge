const db            = require('../config/db');
const { analyzeSkills } = require('../services/openai');

exports.submitAssessment = async (req, res) => {
  const { target_role, skills, experience, certifications, projects } = req.body;
  const userId = req.userId;

  if (!target_role || !skills || skills.length === 0) {
    return res.status(400).json({ error: 'Target role and skills are required.' });
  }

  try {
    const aiResult = await analyzeSkills({ target_role, skills, experience, certifications, projects });

    const [result] = await db.query(
      `INSERT INTO assessments
        (user_id, target_role, skills, experience, certifications, projects,
         readiness_score, skill_gaps, strengths, recommended_careers)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        target_role,
        JSON.stringify(skills),
        experience     || 'No Experience',
        certifications || null,
        JSON.stringify(projects || []),
        aiResult.readiness_score,
        JSON.stringify(aiResult.skill_gaps),
        JSON.stringify(aiResult.strengths),
        JSON.stringify(aiResult.recommended_careers),
      ]
    );

    await db.query(
      'INSERT INTO roadmaps (assessment_id, user_id, roadmap_data) VALUES (?, ?, ?)',
      [result.insertId, userId, JSON.stringify(aiResult.roadmap)]
    );

    res.status(201).json({
      assessment_id:       result.insertId,
      readiness_score:     aiResult.readiness_score,
      skill_gaps:          aiResult.skill_gaps,
      strengths:           aiResult.strengths,
      recommended_careers: aiResult.recommended_careers,
      roadmap:             aiResult.roadmap,
    });

  } catch (err) {
    console.error('[submitAssessment]', err.message);
    res.status(500).json({ error: 'Assessment failed.', details: err.message });
  }
};

exports.getLatestAssessment = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT a.*, r.roadmap_data FROM assessments a
       LEFT JOIN roadmaps r ON r.assessment_id = a.id
       WHERE a.user_id = ?
       ORDER BY a.created_at DESC LIMIT 1`,
      [req.userId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'No assessment found.' });
    }

    const a = rows[0];
    res.json({
      assessment_id:       a.id,
      target_role:         a.target_role,
      readiness_score:     a.readiness_score,
      skill_gaps:          JSON.parse(a.skill_gaps   || '[]'),
      strengths:           JSON.parse(a.strengths    || '[]'),
      recommended_careers: JSON.parse(a.recommended_careers || '[]'),
      roadmap:             JSON.parse(a.roadmap_data || '[]'),
      created_at:          a.created_at,
    });

  } catch (err) {
    console.error('[getLatestAssessment]', err.message);
    res.status(500).json({ error: 'Failed to fetch assessment.', details: err.message });
  }
};