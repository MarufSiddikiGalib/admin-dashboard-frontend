import { useState, useEffect } from 'react'
import { useTheme } from '../context/ThemeContext'
import StatCardSkeleton from '../components/Skeletons/StatCardSkeleton'
import ChartSkeleton    from '../components/Skeletons/ChartSkeleton'
import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts'

const revenueData = [
  { month: 'Jan', revenue: 4200,  users: 240 },
  { month: 'Feb', revenue: 5800,  users: 310 },
  { month: 'Mar', revenue: 4900,  users: 280 },
  { month: 'Apr', revenue: 7200,  users: 420 },
  { month: 'May', revenue: 6100,  users: 380 },
  { month: 'Jun', revenue: 8900,  users: 510 },
  { month: 'Jul', revenue: 7500,  users: 460 },
  { month: 'Aug', revenue: 9200,  users: 540 },
  { month: 'Sep', revenue: 8100,  users: 490 },
  { month: 'Oct', revenue: 10500, users: 620 },
  { month: 'Nov', revenue: 9800,  users: 580 },
  { month: 'Dec', revenue: 12000, users: 710 },
]

const weeklyData = [
  { day: 'Mon', orders: 32, returns: 4  },
  { day: 'Tue', orders: 48, returns: 6  },
  { day: 'Wed', orders: 41, returns: 3  },
  { day: 'Thu', orders: 65, returns: 8  },
  { day: 'Fri', orders: 59, returns: 5  },
  { day: 'Sat', orders: 80, returns: 10 },
  { day: 'Sun', orders: 55, returns: 7  },
]

const stats = [
  { label: 'Total Users',  value: '2,543',  change: '+12.5%', up: true,  icon: '👥', color: 'violet'  },
  { label: 'Revenue',      value: '$84.2k', change: '+8.2%',  up: true,  icon: '💰', color: 'emerald' },
  { label: 'Orders',       value: '1,429',  change: '-3.1%',  up: false, icon: '📦', color: 'amber'   },
  { label: 'Conversion',   value: '3.24%',  change: '+1.8%',  up: true,  icon: '🎯', color: 'cyan'    },
]

const colorMap = {
  violet:  { bg: 'bg-violet-500/10',  border: 'border-violet-500/20'  },
  emerald: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
  amber:   { bg: 'bg-amber-500/10',   border: 'border-amber-500/20'   },
  cyan:    { bg: 'bg-cyan-500/10',    border: 'border-cyan-500/20'    },
}

const activities = [
  { icon: '👤', color: 'bg-violet-500/10 text-violet-400',   text: 'New user John Doe registered',  time: 'Just now' },
  { icon: '💰', color: 'bg-emerald-500/10 text-emerald-400', text: 'Payment of $240 received',      time: '2m ago'   },
  { icon: '📦', color: 'bg-amber-500/10 text-amber-400',     text: 'Order #1023 has been shipped',  time: '15m ago'  },
  { icon: '⚙️', color: 'bg-slate-500/10 text-slate-400',     text: 'System settings were updated',  time: '1h ago'   },
  { icon: '🗑️', color: 'bg-rose-500/10 text-rose-400',       text: 'User account was deleted',      time: '3h ago'   },
  { icon: '📊', color: 'bg-cyan-500/10 text-cyan-400',       text: 'Monthly report generated',      time: '5h ago'   },
]

const systemStatus = [
  { label: 'API Server', status: 'Operational', up: true  },
  { label: 'Database',   status: 'Operational', up: true  },
  { label: 'Storage',    status: 'Degraded',    up: false },
  { label: 'CDN',        status: 'Operational', up: true  },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-slate-800 border border-white/10 rounded-xl p-3 shadow-2xl">
      <p className="text-slate-400 text-xs mb-2 font-medium">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-xs font-semibold" style={{ color: p.color }}>
          {p.name}: <span className="text-white">{p.value}</span>
        </p>
      ))}
    </div>
  )
}

function Dashboard() {
  const [loading, setLoading] = useState(true)
  const { isDark } = useTheme()

  const card    = isDark ? 'bg-slate-900 border-white/5 hover:border-white/10' : 'bg-white border-black/5 hover:border-black/10'
  const cardHdr = isDark ? 'border-white/5'  : 'border-black/5'
  const title   = isDark ? 'text-white'      : 'text-slate-900'
  const sub     = isDark ? 'text-slate-500'  : 'text-slate-500'
  const actText = isDark ? 'text-slate-300'  : 'text-slate-600'
  const actTime = isDark ? 'text-slate-600'  : 'text-slate-400'
  const sysRow  = isDark ? 'bg-white/3 border-white/5'  : 'bg-black/3 border-black/5'
  const tickColor = isDark ? '#475569' : '#94a3b8'

  // Simulate data loading
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1500)
    return () => clearTimeout(t)
  }, [])

  if (loading) return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {Array(4).fill(0).map((_, i) => <StatCardSkeleton key={i} />)}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2"><ChartSkeleton height="h-80" /></div>
        <ChartSkeleton height="h-80" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2"><ChartSkeleton height="h-72" /></div>
        <ChartSkeleton height="h-72" />
      </div>
    </div>
  )

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-2xl font-bold ${title}`}>Good morning, Admin 👋</h1>
          <p className={`text-sm mt-0.5 ${sub}`}>Here's what's happening with your platform today.</p>
        </div>
        <div className={`flex items-center gap-1.5 text-xs px-3 py-2 rounded-xl border transition
          ${isDark ? 'text-slate-500 bg-white/5 border-white/10' : 'text-slate-500 bg-black/5 border-black/10'}`}>
          <span>📅</span>
          <span>March 7, 2026</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map(stat => {
          const c = colorMap[stat.color]
          return (
            <div key={stat.label} className={`border rounded-2xl p-5 transition-all duration-200 cursor-default ${card}`}>
              <div className="flex items-start justify-between mb-4">
                <div className={`w-11 h-11 ${c.bg} border ${c.border} rounded-xl flex items-center justify-center text-xl`}>
                  {stat.icon}
                </div>
                <span className={`text-xs font-semibold px-2 py-1 rounded-lg flex items-center gap-1
                  ${stat.up ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                  {stat.up ? '↑' : '↓'} {stat.change}
                </span>
              </div>
              <p className={`text-2xl font-black mb-1 tracking-tight ${title}`}>{stat.value}</p>
              <p className={`text-xs font-medium ${sub}`}>{stat.label}</p>
            </div>
          )
        })}
      </div>

      {/* Area Chart + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className={`lg:col-span-2 border rounded-2xl p-6 ${card}`}>
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className={`font-bold text-base ${title}`}>Revenue & Users</h3>
              <p className={`text-xs mt-0.5 ${sub}`}>Monthly overview for 2026</p>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-violet-500 inline-block" /> Revenue</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-cyan-500 inline-block" /> Users</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="gradRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}   />
                </linearGradient>
                <linearGradient id="gradUsr" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#06b6d4" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}   />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.06)'} />
              <XAxis dataKey="month" tick={{ fill: tickColor, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: tickColor, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" name="revenue" stroke="#8b5cf6" strokeWidth={2} fill="url(#gradRev)" dot={false} activeDot={{ r: 5, fill: '#8b5cf6' }} />
              <Area type="monotone" dataKey="users"   name="users"   stroke="#06b6d4" strokeWidth={2} fill="url(#gradUsr)" dot={false} activeDot={{ r: 5, fill: '#06b6d4' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Activity */}
        <div className={`border rounded-2xl p-6 flex flex-col ${card}`}>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className={`font-bold text-base ${title}`}>Recent Activity</h3>
              <p className={`text-xs mt-0.5 ${sub}`}>Latest system events</p>
            </div>
            <button className="text-xs text-violet-400 hover:text-violet-300 transition">View all →</button>
          </div>
          <div className="space-y-4 flex-1 overflow-y-auto">
            {activities.map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-xl ${a.color} flex items-center justify-center text-sm shrink-0`}>{a.icon}</div>
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-medium leading-snug ${actText}`}>{a.text}</p>
                  <p className={`text-[10px] mt-0.5 ${actTime}`}>{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bar Chart + System Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className={`lg:col-span-2 border rounded-2xl p-6 ${card}`}>
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className={`font-bold text-base ${title}`}>Weekly Orders</h3>
              <p className={`text-xs mt-0.5 ${sub}`}>Orders vs Returns this week</p>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-violet-500 inline-block" /> Orders</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-rose-500 inline-block" /> Returns</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.06)'} vertical={false} />
              <XAxis dataKey="day" tick={{ fill: tickColor, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: tickColor, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)' }} />
              <Bar dataKey="orders"  name="orders"  fill="#8b5cf6" radius={[6,6,0,0]} />
              <Bar dataKey="returns" name="returns" fill="#f87171" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* System Status */}
        <div className={`border rounded-2xl p-6 flex flex-col gap-4 ${card}`}>
          <div className="flex items-center justify-between">
            <h3 className={`font-bold text-base ${title}`}>System Status</h3>
            <span className="text-[10px] text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2 py-1 rounded-full font-medium">Live</span>
          </div>
          <div className="space-y-3">
            {systemStatus.map(s => (
              <div key={s.label} className={`flex items-center justify-between p-3 rounded-xl border ${sysRow}`}>
                <div className="flex items-center gap-3">
                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${s.up ? 'bg-emerald-400 shadow-md shadow-emerald-400/50' : 'bg-amber-400 shadow-md shadow-amber-400/50'}`} />
                  <span className={`text-xs font-medium ${actText}`}>{s.label}</span>
                </div>
                <span className={`text-[10px] font-semibold ${s.up ? 'text-emerald-400' : 'text-amber-400'}`}>{s.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  )
}

export default Dashboard