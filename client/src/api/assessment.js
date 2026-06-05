export async function submitAssessment(payload){
  const res = await fetch(`${import.meta.env.VITE_API_URL}/api/assessment`, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload)})
  return res.json()
}
export async function getResults(id){
  const res = await fetch(`${import.meta.env.VITE_API_URL}/api/assessment/${id}/results`)
  return res.json()
}
