require('dotenv').config();
const express = require('express');
const cors    = require('cors');

const authRoutes       = require('./routes/auth');
const assessmentRoutes = require('./routes/assessment');
const roadmapRoutes    = require('./routes/roadmap');
const interviewRoutes  = require('./routes/interview');

const app = express();

app.use(cors({ origin: '*' }));
app.use(express.json());

app.use('/api/auth',       authRoutes);
app.use('/api/assessment', assessmentRoutes);
app.use('/api/roadmap',    roadmapRoutes);
app.use('/api/interview',  interviewRoutes);

app.get('/health', (req, res) => res.json({ status: 'ok', project: 'SkillBridge AI' }));

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error', details: err.message });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`SkillBridge backend running on port ${PORT}`));