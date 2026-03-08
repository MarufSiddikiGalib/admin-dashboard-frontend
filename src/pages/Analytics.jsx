import {
  LineChart, Line,
  BarChart, Bar,
  PieChart, Pie, Cell,
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts'

const trafficData = [
  { name: 'Mon', organic: 400, direct: 240, referral: 180 },
  { name: 'Tue', organic: 520, direct: 300, referral: 220 },
  { name: 'Wed', organic: 480, direct: 280, referral: 200 },
  { name: 'Thu', organic: 650, direct: 420, referral: 290 },
  { name: 'Fri', organic: 590, direct: 380, referral: 260 },
  { name: 'Sat', organic: 720, direct: 480, referral: 340 },
  { name: 'Sun', organic: 610, direct: 400, referral: 290 },
]

const deviceData = [
  { name: 'Desktop', value: 54, color: '#8b5cf6' },
  { name: 'Mobile',  value: 33, color: '#06b6d4' },
  { name: 'Tablet',  value: 13, color: '#10b981' },
]

const conversionData = [
  { month: 'Jan', rate: 2.1 },
  { month: 'Feb', rate: 2.8 },
  { month: 'Mar', rate: 2.4 },
  { month: 'Apr', rate: 3.5 },
  { month: 'May', rate: 3.1 },
  { month: 'Jun', rate: 4.2 },
  { month: 'Jul', rate: 3.8 },
  { month: 'Aug', rate: 4.6 },
  { month: 'Sep', rate: 4.1 },
  { month: 'Oct', rate: 5.2 },
  { month: 'Nov', rate: 4.9 },
  { month: 'Dec', rate: 5.8 },
]

const radarData = [
  { subject: 'Performance', A: 85 },
  { subject: 'SEO',         A: 72 },
  { subject: 'Security',    A: 90 },
  { subject: 'UX',          A: 78 },
  { subject: 'Speed',       A: 88 },
  { subject: 'Uptime',      A: 95 },
]

const topPages = [
  { page: '/dashboard',  views: 12400, bounce: '22%', time: '4m 32s' },
  { page: '/users',      views: 8200,  bounce: '31%', time: '3m 15s' },
  { page: '/analytics',  views: 6100,  bounce: '18%', time: '5m 48s' },
  { page: '/settings',   views: 3900,  bounce: '42%', time: '2m 10s' },
  { page: '/login',      views: 2800,  bounce: '65%', time: '1m 05s' },
]

const analyticsStats = [
  { label: 'Page Views',   value: '48.2k', change: '+14.2%', up: true,  icon: '👁️'  },
  { label: 'Sessions',     value: '18.5k', change: '+9.1%',  up: true,  icon: '🖥️'  },
  { label: 'Bounce Rate',  value: '28.4%', change: '-3.2%',  up: true,  icon: '📉'  },
  { label: 'Avg. Time',    value: '4m 12s',change: '+0.8%',  up: true,  icon: '⏱️'  },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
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
  return null
}

const RADIAN = Math.PI / 180
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5
  const x = cx + radius * Math.cos(-midAngle * RADIAN)
  const y = cy + radius * Math.sin(-midAngle * RADIAN)
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight="bold">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  )
}

function Analytics() {
  return (
    <div className="space-y-6">

      {/* ── Header ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Analytics</h1>
          <p className="text-slate-500 text-sm mt-0.5">Track performance and gain deep insights.</p>
        </div>
        <div className="flex items-center gap-2">
          {['7D','30D','90D','1Y'].map((t, i) => (
            <button key={t} className={`text-xs px-3 py-2 rounded-xl font-medium transition ${i === 1 ? 'bg-violet-500/15 text-violet-400 border border-violet-500/20' : 'text-slate-500 hover:text-slate-300 bg-white/5 border border-white/5'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* ── KPI Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {analyticsStats.map((stat) => (
          <div key={stat.label} className="bg-slate-900 border border-white/5 rounded-2xl p-5 hover:border-white/10 transition">
            <div className="flex items-start justify-between mb-4">
              <div className="w-11 h-11 bg-violet-500/10 border border-violet-500/20 rounded-xl flex items-center justify-center text-xl">
                {stat.icon}
              </div>
              <span className={`text-xs font-semibold px-2 py-1 rounded-lg ${stat.up ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                {stat.up ? '↑' : '↓'} {stat.change}
              </span>
            </div>
            <p className="text-2xl font-black text-white mb-1">{stat.value}</p>
            <p className="text-slate-500 text-xs font-medium">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* ── Traffic Sources Line Chart + Pie Chart ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Line Chart */}
        <div className="lg:col-span-2 bg-slate-900 border border-white/5 rounded-2xl p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="text-white font-bold text-base">Traffic Sources</h3>
              <p className="text-slate-500 text-xs mt-0.5">Organic vs Direct vs Referral</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={trafficData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="name" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '11px', color: '#64748b', paddingTop: '16px' }} />
              <Line type="monotone" dataKey="organic"  stroke="#8b5cf6" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />
              <Line type="monotone" dataKey="direct"   stroke="#06b6d4" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />
              <Line type="monotone" dataKey="referral" stroke="#10b981" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart — Device */}
        <div className="bg-slate-900 border border-white/5 rounded-2xl p-6 flex flex-col">
          <div className="mb-4">
            <h3 className="text-white font-bold text-base">Device Breakdown</h3>
            <p className="text-slate-500 text-xs mt-0.5">Sessions by device type</p>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={deviceData}
                cx="50%" cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
                labelLine={false}
                label={renderCustomLabel}
              >
                {deviceData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {deviceData.map((d) => (
              <div key={d.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                  <span className="text-slate-400 text-xs">{d.name}</span>
                </div>
                <span className="text-white text-xs font-bold">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Conversion Line Chart + Radar ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Conversion Rate */}
        <div className="lg:col-span-2 bg-slate-900 border border-white/5 rounded-2xl p-6">
          <div className="mb-6">
            <h3 className="text-white font-bold text-base">Conversion Rate</h3>
            <p className="text-slate-500 text-xs mt-0.5">Monthly conversion % for 2026</p>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={conversionData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="gradConv" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#10b981" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}   />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} unit="%" />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="rate" name="Conversion" stroke="#10b981" strokeWidth={2.5} dot={{ fill: '#10b981', r: 4 }} activeDot={{ r: 6 }} fill="url(#gradConv)" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Radar Chart */}
        <div className="bg-slate-900 border border-white/5 rounded-2xl p-6 flex flex-col">
          <div className="mb-4">
            <h3 className="text-white font-bold text-base">Site Health</h3>
            <p className="text-slate-500 text-xs mt-0.5">Performance metrics overview</p>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData} margin={{ top: 10, right: 20, left: 20, bottom: 10 }}>
              <PolarGrid stroke="rgba(255,255,255,0.06)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 10 }} />
              <Radar name="Score" dataKey="A" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.15} strokeWidth={2} />
              <Tooltip content={<CustomTooltip />} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── Top Pages Table ── */}
      <div className="bg-slate-900 border border-white/5 rounded-2xl overflow-hidden">
        <div className="px-6 py-5 border-b border-white/5 flex items-center justify-between">
          <div>
            <h3 className="text-white font-bold text-base">Top Pages</h3>
            <p className="text-slate-500 text-xs mt-0.5">Most visited pages this month</p>
          </div>
          <button className="text-xs text-violet-400 bg-violet-500/10 border border-violet-500/20 px-3 py-1.5 rounded-xl hover:bg-violet-500/20 transition">
            Export CSV
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                {['Page', 'Views', 'Bounce Rate', 'Avg. Time'].map(h => (
                  <th key={h} className="text-left px-6 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-widest">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {topPages.map((row, i) => (
                <tr key={i} className="hover:bg-white/3 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 bg-violet-500/10 border border-violet-500/20 rounded-lg flex items-center justify-center text-xs text-violet-400 font-bold">
                        {i + 1}
                      </div>
                      <span className="text-white text-xs font-medium font-mono">{row.page}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-300 text-xs font-semibold">{row.views.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs font-semibold px-2 py-1 rounded-lg ${parseFloat(row.bounce) < 35 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
                      {row.bounce}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-400 text-xs">{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  )
}

export default Analytics