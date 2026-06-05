export async function login(credentials){
  const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/login`, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(credentials)})
  return res.json()
}
export async function register(data){
  const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/register`, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(data)})
  return res.json()
}
