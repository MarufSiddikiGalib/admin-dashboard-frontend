import { createContext, useContext, useState } from 'react'
import toast from 'react-hot-toast'

const AuthContext = createContext(null)

// ── Fake admin credentials ──
const ADMIN = { email: 'admin@example.com', password: 'admin123', name: 'Admin User', role: 'Super Admin' }

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('auth_user')
    return saved ? JSON.parse(saved) : null
  })
  const [loading, setLoading] = useState(false)

  const login = async (email, password) => {
    setLoading(true)
    // Simulate API call delay
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)

    if (email === ADMIN.email && password === ADMIN.password) {
      const userData = { email: ADMIN.email, name: ADMIN.name, role: ADMIN.role }
      setUser(userData)
      localStorage.setItem('auth_user', JSON.stringify(userData))
      toast.success(`Welcome back, ${ADMIN.name}! 👋`)
      return true
    } else {
      toast.error('Invalid email or password!')
      return false
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('auth_user')
    toast.success('Logged out successfully!')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)