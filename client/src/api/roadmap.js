export async function fetchRoadmap(assessmentId){
  const res = await fetch(`${import.meta.env.VITE_API_URL}/api/roadmap/${assessmentId}`)
  return res.json()
}
