import React, {useState} from 'react'
import { register } from '../api/auth'
export default function Register(){
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  async function submit(e){ e.preventDefault(); await register({name,email,password}) }
  return (
    <div className="max-w-md mx-auto glass p-6">
      <h2 className="text-xl font-semibold mb-4">Register</h2>
      <form onSubmit={submit} className="space-y-3">
        <input value={name} onChange={e=>setName(e.target.value)} className="w-full p-3 rounded border" placeholder="Full name"/>
        <input value={email} onChange={e=>setEmail(e.target.value)} className="w-full p-3 rounded border" placeholder="Email"/>
        <input value={password} onChange={e=>setPassword(e.target.value)} type="password" className="w-full p-3 rounded border" placeholder="Password"/>
        <button className="px-4 py-2 bg-indigo-600 text-white rounded">Create account</button>
      </form>
    </div>
  )
}
