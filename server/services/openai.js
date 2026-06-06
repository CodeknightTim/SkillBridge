const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' }, { apiVersion: 'v1' });

exports.analyzeSkills = async ({ target_role, skills, experience, certifications, projects }) => {
  try {
    const prompt = `
You are a career intelligence AI for SkillBridge AI platform.

A student wants to become a: ${target_role}
Their current skills: ${skills.join(', ')}
Experience level: ${experience || 'No Experience'}
Certifications: ${certifications || 'None'}
Projects: ${projects?.length > 0 ? projects.map(p => p.name).join(', ') : 'None'}

Analyze their profile and return ONLY a valid JSON object with this exact structure:
{
  "readiness_score": <number 0-100>,
  "strengths": [<array of skills they already have that are relevant>],
  "skill_gaps": [<array of missing skills needed for ${target_role}>],
  "recommended_careers": [<array of 3 suitable job titles based on current skills>],
  "roadmap": [
    { "month": 1, "title": "<focus area>", "skills": [<array of skills to learn>] },
    { "month": 2, "title": "<focus area>", "skills": [<array of skills to learn>] },
    { "month": 3, "title": "<focus area>", "skills": [<array of skills to learn>] },
    { "month": 4, "title": "<focus area>", "skills": [<array of skills to learn>] }
  ]
}

Be realistic with the readiness score. No explanation, no markdown, JSON only.
    `.trim();

    const result = await model.generateContent(prompt);
    const raw    = result.response.text().trim();
    const clean  = raw.replace(/```json|```/g, '').trim();
    return JSON.parse(clean);

  } catch (err) {
    console.warn('[analyzeSkills] AI unavailable, using demo data:', err.message);
    // DEMO FALLBACK
    return {
      readiness_score: 72,
      strengths: skills.slice(0, 3),
      skill_gaps: ['React', 'Git', 'REST APIs', 'Testing', 'Docker'],
      recommended_careers: ['Frontend Developer', 'Web Developer', 'Junior Software Engineer'],
      roadmap: [
        { month: 1, title: 'Version Control & Collaboration', skills: ['Git', 'GitHub'] },
        { month: 2, title: 'API Development',                 skills: ['REST APIs', 'Postman'] },
        { month: 3, title: 'Modern Frontend',                 skills: ['React', 'TypeScript'] },
        { month: 4, title: 'Portfolio Project',               skills: ['Deploy', 'Documentation'] },
      ],
    };
  }
};

exports.conductInterview = async ({ role, difficulty, messages, action }) => {
  try {
    const systemPrompt = `
You are a professional technical interviewer conducting a mock interview for a ${role} position.
Difficulty level: ${difficulty}.
Rules:
- Ask ONE question at a time
- After the candidate answers, give brief feedback (1-2 sentences), then ask the next question
- Keep responses concise and professional
- If starting, introduce yourself briefly and ask the first question
    `.trim();

    const history = messages.map(m => ({
      role:  m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }));

    const chat = model.startChat({
      history,
      systemInstruction: systemPrompt,
    });

    const userMessage = action === 'start'
      ? `Start the interview for a ${role} position at ${difficulty} level.`
      : messages[messages.length - 1]?.content || '';

    const result = await chat.sendMessage(userMessage);
    return result.response.text().trim();

  } catch (err) {
    console.warn('[conductInterview] AI unavailable, using demo response:', err.message);
    // DEMO FALLBACK
    const demoQuestions = [
      `Hi! I'm your AI interviewer today. Let's start with a simple one — can you explain what ${role} means to you and why you're interested in this role?`,
      `Great answer! Here's my next question — what's the difference between HTML, CSS, and JavaScript?`,
      `Good! Can you walk me through how you would build a simple web page from scratch?`,
      `Excellent! Last question — where do you see yourself in 2 years as a ${role}?`,
    ];
    const index = Math.min(messages.length, demoQuestions.length - 1);
    return demoQuestions[index];
  }
};