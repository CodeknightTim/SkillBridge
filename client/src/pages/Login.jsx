import React, {useState} from 'react'
import { login } from '../api/auth'
export default function Login(){
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  async function submit(e){ e.preventDefault(); const res = await login({email,password}); if(res.token) localStorage.setItem('sb_token', res.token) }
  return (
    <div className="max-w-md mx-auto glass p-6">
      <h2 className="text-xl font-semibold mb-4">Login</h2>
      <form onSubmit={submit} className="space-y-3">
        <input value={email} onChange={e=>setEmail(e.target.value)} className="w-full p-3 rounded border" placeholder="Email"/>
        <input value={password} onChange={e=>setPassword(e.target.value)} type="password" className="w-full p-3 rounded border" placeholder="Password"/>
        <button className="px-4 py-2 bg-indigo-600 text-white rounded">Sign in</button>
      </form>
    </div>
  )
}
