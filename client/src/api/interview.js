export async function sendInterviewMessage(message, context = {}){
  const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:4000'
  const res = await fetch(`${baseUrl}/api/interview/message`, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({message, context})})
  return res.json()
}
