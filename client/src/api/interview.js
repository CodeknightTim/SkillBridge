export async function sendInterviewMessage(message){
  const res = await fetch(`${import.meta.env.VITE_API_URL}/api/interview/message`, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({message})})
  return res.json()
}
