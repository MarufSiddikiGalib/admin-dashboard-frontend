import { NavLink }  from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

const navGroups = [
  {
    label: 'MAIN',
    items: [
      { path: '/',          icon: '⊞', label: 'Dashboard' },
      { path: '/users',     icon: '👥', label: 'Users'     },
    ],
  },
  {
    label: 'MANAGE',
    items: [
      { path: '/analytics', icon: '📈', label: 'Analytics' },
      { path: '/settings',  icon: '⚙️', label: 'Settings'  },
    ],
  },
]

function Sidebar({ isOpen }) {
  const { isDark } = useTheme()

  const bg      = isDark ? 'bg-slate-900 border-white/5'   : 'bg-white border-black/5'
  const logo    = isDark ? 'text-white'                    : 'text-slate-900'
  const muted   = isDark ? 'text-slate-600'                : 'text-slate-400'
  const userBg  = isDark ? 'hover:bg-white/5'              : 'hover:bg-black/5'
  const upgBg   = isDark ? 'from-violet-600/20 to-indigo-600/20 border-violet-500/20' : 'from-violet-100 to-indigo-100 border-violet-200'
  const upgText = isDark ? 'text-white'                    : 'text-slate-900'
  const upgSub  = isDark ? 'text-slate-400'                : 'text-slate-500'

  return (
    <aside className={`
      ${isOpen ? 'w-64' : 'w-18'}
      flex flex-col h-full border-r transition-all duration-300 ease-in-out shrink-0 overflow-hidden ${bg}
    `}>

      {/* Logo */}
      <div className={`flex items-center gap-3 h-16 px-4 border-b transition-colors duration-300
        ${isDark ? 'border-white/5' : 'border-black/5'} ${!isOpen && 'justify-center px-0'}`}>
        <div className="w-9 h-9 bg-linear-to-br from-violet-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-violet-500/25 shrink-0">
          <span className="text-white font-black text-sm">A</span>
        </div>
        {isOpen && (
          <div className="flex items-center gap-2 min-w-0">
            <span className={`font-bold text-sm tracking-tight ${logo}`}>AdminPro</span>
            <span className="text-[10px] text-violet-400 bg-violet-500/10 border border-violet-500/20 px-1.5 py-0.5 rounded-md font-medium">v2.0</span>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-3 space-y-6 overflow-y-auto">
        {navGroups.map(group => (
          <div key={group.label}>
            {isOpen && (
              <p className={`text-[10px] font-bold uppercase tracking-widest px-3 mb-2 ${muted}`}>
                {group.label}
              </p>
            )}
            <div className="space-y-0.5">
              {group.items.map(item => (
                <NavLink key={item.path} to={item.path} end={item.path === '/'}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl text-sm font-medium transition-all duration-200
                    ${isOpen ? 'px-3 py-2.5' : 'px-0 py-2.5 justify-center'}
                    ${isActive
                      ? 'bg-violet-500/10 text-violet-400 border border-violet-500/20'
                      : `border border-transparent ${isDark ? 'text-slate-500 hover:text-slate-200 hover:bg-white/5' : 'text-slate-500 hover:text-slate-800 hover:bg-black/5'}`
                    }`
                  }>
                  <span className="text-base shrink-0 w-5 text-center">{item.icon}</span>
                  {isOpen && <span className="flex-1 truncate">{item.label}</span>}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Upgrade Card */}
      {isOpen && (
        <div className={`mx-3 mb-3 p-4 bg-linear-to-br border rounded-2xl transition-colors duration-300 ${upgBg}`}>
          <p className={`text-xs font-bold mb-1 ${upgText}`}>Upgrade to Pro</p>
          <p className={`text-[11px] mb-3 leading-relaxed ${upgSub}`}>Unlock analytics, reports & more.</p>
          <button className="w-full bg-linear-to-r from-violet-600 to-indigo-600 text-white text-xs font-semibold py-2 rounded-lg hover:opacity-90 transition active:scale-95">
            Upgrade Now
          </button>
        </div>
      )}

      {/* User Profile */}
      <div className={`p-3 border-t transition-colors duration-300 ${isDark ? 'border-white/5' : 'border-black/5'}`}>
        <div className={`flex items-center gap-3 p-2.5 rounded-xl transition cursor-pointer ${userBg} ${!isOpen && 'justify-center'}`}>
          <div className="w-8 h-8 rounded-lg bg-linear-to-br from-pink-500 to-rose-500 flex items-center justify-center text-white font-bold text-xs shrink-0">
            A
          </div>
          {isOpen && (
            <>
              <div className="flex-1 min-w-0">
                <p className={`text-xs font-semibold truncate ${logo}`}>Admin User</p>
                <p className={`text-[10px] truncate ${muted}`}>admin@example.com</p>
              </div>
              <span className={`text-sm ${muted}`}>⚙️</span>
            </>
          )}
        </div>
      </div>
    </aside>
  )
}

export default Sidebar