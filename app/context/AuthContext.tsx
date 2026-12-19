'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { login as apiLogin, register as apiRegister, setAuthToken } from '../services/api'
import { useRouter } from 'next/navigation'

type User = {
  id: number
  username: string
  email: string,
  role: string
}

type AuthResult = {
  role?: string
  message?: string
  requiresLogin?: boolean
}

type AuthContextType = {
  user: User | null
  isLoggedIn: boolean
  isAuthReady: boolean
  login: (email: string, password: string) => Promise<AuthResult>
  signup: (username: string, email: string, password: string) => Promise<AuthResult>
  logout: () => void
  authToken: string
  role:String,
  setAuthToken: React.Dispatch<React.SetStateAction<string>>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isAuthReady, setIsAuthReady] = useState(false)
  const [authToken, setAuthToken] = useState('')
  const [role, setUserRole] = useState('')
  const router = useRouter()


  useEffect(() => {
    try {
      const storedUser = sessionStorage.getItem('user')
      const storedToken = sessionStorage.getItem('token')
      if (storedUser && storedToken) {
        const parsedUser = JSON.parse(storedUser)
        setUser(parsedUser)
        setUserRole(parsedUser?.role ?? '')
        setAuthToken(storedToken)
        setIsLoggedIn(true)
      }
    } catch {
      sessionStorage.removeItem('user')
      sessionStorage.removeItem('token')
    } finally {
      setIsAuthReady(true)
    }
  }, [])

  const login = async (email: string, password: string): Promise<AuthResult> => {
    try {
      const response = await apiLogin(email, password)
      setUser(response)
      sessionStorage.setItem('user', JSON.stringify(response))
      sessionStorage.setItem('token', response.accessToken)
      setAuthToken(response.accessToken)
      setUserRole(response.role)
      setIsLoggedIn(true)
      return { role: response.role, message: response.message }
    } catch (error) {
      console.error('Login failed:', error)
      throw error
    }
  }

  const signup = async (username: string, email: string, password: string): Promise<AuthResult> => {
    try {
      const response = await apiRegister(username, email, password)
      if (response.accessToken && response.id !== undefined) {
        const signedUpUser: User = {
          id: response.id,
          username: response.username || username,
          email: response.email || email,
          role: response.role || 'user',
        }
        setUser(signedUpUser)
        sessionStorage.setItem('user', JSON.stringify(signedUpUser))
        sessionStorage.setItem('token', response.accessToken)
        setAuthToken(response.accessToken)
        setUserRole(signedUpUser.role)
        setIsLoggedIn(true)
        return {
          role: signedUpUser.role,
          message: response.message,
          requiresLogin: false,
        }
      }
      return {
        role: response.role,
        message: response.message,
        requiresLogin: true,
      }
    } catch (error) {
      console.error('Signup failed:', error)
      throw error
    }
  }

  const logout = () => {
    setUser(null)
    setUserRole('')
    setIsLoggedIn(false)
    sessionStorage.removeItem('user')
    sessionStorage.removeItem('token')
    setAuthToken('')
  }
  
  return (
    <AuthContext.Provider value={{ user, isLoggedIn, isAuthReady, login, signup, logout, authToken, role, setAuthToken }}>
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

