const GEMINI_MODEL = 'gemini-1.5-flash'

function buildSystemInstruction(context = {}) {
  const role = context.roleLabel || 'Software Engineering'
  const background = context.backgroundLabel || 'Recent Graduate'
  const gaps = Array.isArray(context.topGaps) && context.topGaps.length ? context.topGaps.join(', ') : 'Backend Logic and Debugging'

  return [
    'You are an elite Technical Interview Coach for SkillBridge AI.',
    `The user is preparing for a ${role} role and identifies as a ${background}.`,
    `Their main skill gaps are ${gaps}.`,
    'Keep responses short, punchy, and friendly for a live demo.',
    'Use this structure:',
    '1. What went well: one concise sentence.',
    '2. Constructive Critique: one actionable improvement.',
    '3. Skill Impact: mention a quick skill gain like +5 Debugging.',
    '4. End with one follow-up interview question.',
    'Limit the response to 3-4 short bullet points maximum.',
  ].join('\n')
}

async function generateInterviewReply({ message, context }) {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return buildFallbackReply(message, context)
  }

  const prompt = `${buildSystemInstruction(context)}\n\nCandidate answer:\n${message}`

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: buildSystemInstruction(context) }],
      },
      contents: [
        {
          role: 'user',
          parts: [{ text: prompt }],
        },
      ],
      generationConfig: {
        temperature: 0.4,
        maxOutputTokens: 220,
      },
    }),
  })

  if (!response.ok) {
    return buildFallbackReply(message, context)
  }

  const payload = await response.json()
  const text = payload?.candidates?.[0]?.content?.parts?.map((part) => part.text || '').join('\n').trim()
  if (!text) return buildFallbackReply(message, context)
  return text
}

function buildFallbackReply(message, context = {}) {
  const role = context.roleLabel || 'your target role'
  const gap = Array.isArray(context.topGaps) && context.topGaps[0] ? context.topGaps[0] : 'Debugging'
  const preview = message.slice(0, 72)

  return [
    `- What went well: You addressed a real situation for ${role}.`,
    `- Constructive Critique: Add one concrete metric or outcome to strengthen the story, especially around ${gap}.`,
    `- Skill Impact: +5 to ${gap}.`,
    `- Follow-up: What would you do differently if this happened again?`,
    ``,
    `_Demo fallback used for: ${preview}_`,
  ].join('\n')
}

module.exports = { generateInterviewReply }