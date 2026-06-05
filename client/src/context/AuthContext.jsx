import React, {createContext, useState, useEffect} from 'react'
export const AuthContext = createContext(null)
export function AuthProvider({children}){
  const [user,setUser] = useState(()=> JSON.parse(localStorage.getItem('sb_user')||'null'))
  useEffect(()=>{ localStorage.setItem('sb_user', JSON.stringify(user)) },[user])
  return <AuthContext.Provider value={{user,setUser}}>{children}</AuthContext.Provider>
}
