import { useState } from 'react'
import { DEMO_STUDENT } from '../data/mockData.js'
import { AuthContext } from './useAuth.js'

const AUTH_STORAGE_KEY = 'ssn_student_portal_auth'

function readStoredUser() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (parsed && typeof parsed.email === 'string' && parsed.email.trim()) {
      return parsed
    }
    return null
  } catch {
    return null
  }
}

function buildStudentFromEmail(email) {
  const normalized = email.trim().toLowerCase()
  if (normalized === DEMO_STUDENT.email.toLowerCase()) {
    return DEMO_STUDENT
  }

  const localPart = normalized.split('@')[0] || 'student'
  const formattedName = localPart
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')

  const initials = formattedName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('')

  return {
    ...DEMO_STUDENT,
    name: formattedName || 'University Student',
    email: normalized,
    initials: initials || 'ST',
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStoredUser())

  const login = (email) => {
    const studentProfile = buildStudentFromEmail(email)
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(studentProfile))
    setUser(studentProfile)
    return studentProfile
  }

  const demoLogin = () => {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(DEMO_STUDENT))
    setUser(DEMO_STUDENT)
    return DEMO_STUDENT
  }

  const logout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        demoLogin,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
