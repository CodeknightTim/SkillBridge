import React from 'react'
export default function ProtectedRoute({children}){
  const token = localStorage.getItem('sb_token')
  if(!token) return <div className="p-6 glass">Please login to access this page.</div>
  return <>{children}</>
}
