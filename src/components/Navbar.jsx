import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth }  from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

const pageMeta = {
  '/'          : { title: 'Dashboard', crumb: 'Overview'   },
  '/users'     : { title: 'Users',     crumb: 'Management' },
  '/analytics' : { title: 'Analytics', crumb: 'Reports'    },
  '/settings'  : { title: 'Settings',  crumb: 'Config'     },
}

function Navbar({ onMenuClick, sidebarOpen }) {
  const location          = useLocation()
  const navigate          = useNavigate()
  const { user, logout }  = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const meta = pageMeta[location.pathname] || { title: 'Dashboard', crumb: 'Overview' }

  const handleLogout = () => { logout(); navigate('/login', { replace: true }) }

  const base    = isDark ? 'bg-slate-900/80 border-white/5'    : 'bg-white/80 border-black/5'
  const text    = isDark ? 'text-slate-400'                    : 'text-slate-500'
  const textHi  = isDark ? 'text-white'                        : 'text-slate-900'
  const btn     = isDark ? 'bg-white/5 border-white/10 hover:bg-white/10'  : 'bg-black/5 border-black/10 hover:bg-black/10'
  const input   = isDark ? 'bg-white/5 border-white/10 text-white placeholder-slate-600' : 'bg-black/5 border-black/10 text-slate-900 placeholder-slate-400'
  const divider = isDark ? 'bg-white/10' : 'bg-black/10'

  return (
    <header className={`h-16 shrink-0 backdrop-blur-xl border-b flex items-center justify-between px-5 gap-4 transition-colors duration-300 ${base}`}>

      {/* ── Left ── */}
      <div className="flex items-center gap-4">
        <button onClick={onMenuClick}
          className={`flex flex-col gap-1.25 w-9 h-9 items-center justify-center rounded-xl border transition ${btn}`}>
          <span className={`w-4 h-0.5 rounded-full block ${text}`} style={{backgroundColor:'currentColor'}} />
          <span className={`h-0.5 rounded-full block transition-all duration-300 ${sidebarOpen ? 'w-4' : 'w-3'} ${text}`} style={{backgroundColor:'currentColor'}} />
          <span className={`w-4 h-0.5 rounded-full block ${text}`} style={{backgroundColor:'currentColor'}} />
        </button>
        <div className={`flex items-center gap-2 text-sm ${text}`}>
          <span>AdminPro</span>
          <span className="opacity-40">/</span>
          <span>{meta.title}</span>
          <span className="opacity-40">/</span>
          <span className={`font-medium ${textHi}`}>{meta.crumb}</span>
        </div>
      </div>

      {/* ── Right ── */}
      <div className="flex items-center gap-2">

        {/* Search */}
        <div className={`hidden lg:flex items-center gap-2 border rounded-xl px-3 py-2 w-56 transition ${input} focus-within:ring-2 focus-within:ring-violet-500/30`}>
          <span className={`text-xs shrink-0 ${text}`}>🔍</span>
          <input type="text" placeholder="Search anything..."
            className="bg-transparent text-xs outline-none w-full" />
        </div>

        <div className={`w-px h-6 mx-1 ${divider}`} />

        {/* 🌙 / ☀️ Theme Toggle */}
        <button onClick={toggleTheme}
          className={`w-9 h-9 flex items-center justify-center rounded-xl border transition ${btn}`}
          title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}>
          <span className="text-sm">{isDark ? '☀️' : '🌙'}</span>
        </button>

        {/* Notification */}
        <button className={`relative w-9 h-9 flex items-center justify-center rounded-xl border transition ${btn}`}>
          <span className="text-sm">🔔</span>
          <span className="absolute top-1.5 right-1.5 w-1.75 h-1.75 bg-rose-500 rounded-full border-[1.5px] border-slate-900" />
        </button>

        <div className={`w-px h-6 mx-1 ${divider}`} />

        {/* User + Logout */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2.5 cursor-pointer">
            <div className="w-8 h-8 rounded-xl bg-linear-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-violet-500/20">
              {user?.name?.charAt(0) || 'A'}
            </div>
            <div className="hidden xl:block">
              <p className={`text-xs font-semibold leading-none ${textHi}`}>{user?.name}</p>
              <p className={`text-[10px] mt-0.5 ${text}`}>{user?.role}</p>
            </div>
          </div>
          <button onClick={handleLogout}
            className={`ml-1 text-xs border px-3 py-2 rounded-xl transition-all duration-200 ${text}
              ${isDark
                ? 'bg-white/5 border-white/10 hover:bg-rose-500/10 hover:text-rose-400 hover:border-rose-500/20'
                : 'bg-black/5 border-black/10 hover:bg-rose-500/10 hover:text-rose-400 hover:border-rose-500/20'
              }`}>
            🚪 Logout
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar