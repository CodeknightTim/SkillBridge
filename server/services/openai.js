// Mock OpenAI service for demo. Replace with real SDK integration.
exports.getInterviewFeedback = async function(prompt){
  return `Mock feedback for: ${prompt.slice(0,80)}`
}
