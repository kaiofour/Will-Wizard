"use client"

import { createContext, useContext, useState } from "react"

type AuthContextType = {
  user: null
  loading: boolean
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: false,
})

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [loading] = useState(false)

  return (
    <AuthContext.Provider value={{ user: null, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
