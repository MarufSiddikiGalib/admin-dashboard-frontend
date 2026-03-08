import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Login() {
  const { login, loading, user } = useAuth()
  const navigate = useNavigate()

  const [email,      setEmail]      = useState('')
  const [password,   setPassword]   = useState('')
  const [showPass,   setShowPass]   = useState(false)
  const [errors,     setErrors]     = useState({})

  // Already logged in → redirect to dashboard
  if (user) return <Navigate to="/" replace />

  const validate = () => {
    const e = {}
    if (!email.trim())    e.email    = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Enter a valid email'
    if (!password.trim()) e.password = 'Password is required'
    else if (password.length < 6) e.password = 'Minimum 6 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    const success = await login(email, password)
    if (success) navigate('/', { replace: true })
  }

  return (
    <div className="min-h-screen bg-slate-950 flex overflow-hidden">

      {/* ── Left Panel — Branding ── */}
      <div className="hidden lg:flex lg:w-1/2 bg-linear-to-br from-violet-950 via-slate-900 to-indigo-950 relative flex-col items-center justify-center p-12 overflow-hidden">

        {/* Background orbs */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 text-center max-w-md">
          {/* Logo */}
          <div className="w-20 h-20 bg-linear-to-br from-violet-500 to-indigo-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-violet-500/30 mx-auto mb-8">
            <span className="text-white font-black text-4xl">A</span>
          </div>
          <h1 className="text-4xl font-black text-white mb-4 tracking-tight">
            Admin<span className="bg-linear-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">Pro</span>
          </h1>
          <p className="text-slate-400 text-base leading-relaxed mb-10">
            The most powerful admin dashboard for managing your platform with ease.
          </p>

          {/* Feature pills */}
          <div className="flex flex-wrap gap-2 justify-center">
            {['⚡ Fast', '🔒 Secure', '📊 Analytics', '👥 Team Management', '🌙 Dark Mode'].map(f => (
              <span key={f} className="text-xs text-slate-400 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
                {f}
              </span>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-12">
            {[
              { value: '2.5k+', label: 'Users'    },
              { value: '99.9%', label: 'Uptime'   },
              { value: '24/7',  label: 'Support'  },
            ].map(s => (
              <div key={s.label} className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <p className="text-white font-black text-xl">{s.value}</p>
                <p className="text-slate-500 text-xs mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right Panel — Login Form ── */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6">
        <div className="w-full max-w-md">

          {/* Mobile logo */}
          <div className="flex items-center gap-3 mb-10 lg:hidden">
            <div className="w-10 h-10 bg-linear-to-br from-violet-500 to-indigo-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-black text-lg">A</span>
            </div>
            <span className="text-white font-bold text-xl">AdminPro</span>
          </div>

          {/* Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-black text-white mb-2">Welcome back</h2>
            <p className="text-slate-500 text-sm">Sign in to your admin account to continue.</p>
          </div>

          {/* Demo credentials hint */}
          <div className="flex items-start gap-3 bg-violet-500/10 border border-violet-500/20 rounded-2xl p-4 mb-6">
            <span className="text-lg mt-0.5">💡</span>
            <div>
              <p className="text-violet-300 text-xs font-semibold mb-1">Demo Credentials</p>
              <p className="text-slate-400 text-xs">Email: <span className="text-white font-mono">admin@example.com</span></p>
              <p className="text-slate-400 text-xs mt-0.5">Password: <span className="text-white font-mono">admin123</span></p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-sm">✉️</span>
                <input
                  type="email"
                  placeholder="admin@example.com"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setErrors(p => ({ ...p, email: '' })) }}
                  className={`w-full bg-slate-900 border text-white text-sm rounded-xl pl-10 pr-4 py-3.5
                    placeholder-slate-600 focus:outline-none focus:ring-2 transition-all
                    ${errors.email
                      ? 'border-rose-500/50 focus:ring-rose-500/20'
                      : 'border-slate-800 focus:ring-violet-500/30 focus:border-violet-500/50 hover:border-slate-700'
                    }`}
                />
              </div>
              {errors.email && <p className="text-rose-400 text-xs mt-1.5 flex items-center gap-1"><span>⚠️</span>{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Password</label>
                <button type="button" className="text-xs text-violet-400 hover:text-violet-300 transition">
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-sm">🔒</span>
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={e => { setPassword(e.target.value); setErrors(p => ({ ...p, password: '' })) }}
                  className={`w-full bg-slate-900 border text-white text-sm rounded-xl pl-10 pr-12 py-3.5
                    placeholder-slate-600 focus:outline-none focus:ring-2 transition-all
                    ${errors.password
                      ? 'border-rose-500/50 focus:ring-rose-500/20'
                      : 'border-slate-800 focus:ring-violet-500/30 focus:border-violet-500/50 hover:border-slate-700'
                    }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition text-sm"
                >
                  {showPass ? '🙈' : '👁️'}
                </button>
              </div>
              {errors.password && <p className="text-rose-400 text-xs mt-1.5 flex items-center gap-1"><span>⚠️</span>{errors.password}</p>}
            </div>

            {/* Remember me */}
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded bg-violet-600 border border-violet-500 flex items-center justify-center shrink-0 cursor-pointer">
                <span className="text-white text-[10px]">✓</span>
              </div>
              <span className="text-slate-400 text-xs">Remember me for 30 days</span>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-linear-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500
                text-white font-bold py-3.5 rounded-xl transition-all duration-200
                shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40
                active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100
                flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <span>→</span>
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <p className="text-center text-slate-600 text-xs mt-8">
            © 2026 AdminPro · All rights reserved
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login