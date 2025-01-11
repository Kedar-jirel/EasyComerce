'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { login as apiLogin, register as apiRegister, setAuthToken } from '../services/api'

type User = {
  id: number
  username: string
  email: string
}

type AuthContextType = {
  user: User | null
  isLoggedIn: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (username: string, email: string, password: string) => Promise<void>
  logout: () => void
  authToken: string
  setAuthToken: React.Dispatch<React.SetStateAction<string>>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [authToken, setAuthToken] = useState('')

  useEffect(() => {
    const storedUser = sessionStorage.getItem('user')
    const storedToken = sessionStorage.getItem('token')
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser))
      setAuthToken(storedToken)
      setIsLoggedIn(true)
    }
  }, [])

  const login = async (email: string, password: string) => {
    try {
      const response = await apiLogin(email, password)
      setUser(response)
      console.log("Response",response)
      sessionStorage.setItem('user', JSON.stringify(response))
      sessionStorage.setItem('token', response.accessToken)
      console.log(response.accessToken)
      console.log("SavedToken",sessionStorage.getItem('token'));

      setAuthToken(response.accessToken)
      setIsLoggedIn(true)
    } catch (error) {
      console.error('Login failed:', error)
      throw error
    }
  }

  const signup = async (username: string, email: string, password: string) => {
    try {
      const response = await apiRegister(username, email, password)
      setUser(response)
      sessionStorage.setItem('user', JSON.stringify(response))
      sessionStorage.setItem('token', response.accessToken)
      setAuthToken(response.accessToken)
      setIsLoggedIn(true)
    } catch (error) {
      console.error('Signup failed:', error)
      throw error
    }
  }

  const logout = () => {
    setUser(null)
    setIsLoggedIn(false)
    sessionStorage.removeItem('user')
    sessionStorage.removeItem('token')
    setAuthToken('')
  }

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, login, signup, logout, authToken, setAuthToken }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

