const db = require('../config/db');
const { conductInterview } = require('../services/openai');

exports.startSession = async (req, res) => {
  const { role, difficulty } = req.body;
  const userId = req.userId;

  try {
    const firstQuestion = await conductInterview({
      role:       role       || 'Software Engineer',
      difficulty: difficulty || 'beginner',
      messages:   [],
      action:     'start',
    });

    const messages = [{ role: 'assistant', content: firstQuestion }];

    const [result] = await db.query(
      'INSERT INTO interview_sessions (user_id, role, difficulty, messages) VALUES (?, ?, ?, ?)',
      [userId, role, difficulty, JSON.stringify(messages)]
    );

    res.status(201).json({
      session_id: result.insertId,
      message:    firstQuestion,
    });

  } catch (err) {
    console.error('[startSession]', err.message);
    res.status(500).json({ error: 'Failed to start interview.', details: err.message });
  }
};

exports.sendMessage = async (req, res) => {
  const { session_id, user_message } = req.body;
  const userId = req.userId;

  try {
    const [rows] = await db.query(
      'SELECT * FROM interview_sessions WHERE id = ? AND user_id = ?',
      [session_id, userId]
    );

    if (rows.length === 0) return res.status(404).json({ error: 'Session not found.' });

    const session  = rows[0];
    const messages = JSON.parse(session.messages || '[]');

    messages.push({ role: 'user', content: user_message });

    const aiReply = await conductInterview({
      role:       session.role,
      difficulty: session.difficulty,
      messages,
      action:     'continue',
    });

    messages.push({ role: 'assistant', content: aiReply });

    await db.query(
      'UPDATE interview_sessions SET messages = ? WHERE id = ?',
      [JSON.stringify(messages), session_id]
    );

    res.json({ message: aiReply, messages });

  } catch (err) {
    console.error('[sendMessage]', err.message);
    res.status(500).json({ error: 'Failed to send message.', details: err.message });
  }
};