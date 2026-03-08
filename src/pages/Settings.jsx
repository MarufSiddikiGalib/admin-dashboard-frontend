import { useState } from 'react'
import toast from 'react-hot-toast'

function Toggle({ enabled, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className={`w-11 h-6 rounded-full relative transition-all duration-300 shrink-0
        ${enabled ? 'bg-violet-600' : 'bg-slate-700'}`}
    >
      <span className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all duration-300 shadow-md
        ${enabled ? 'left-6' : 'left-1'}`}
      />
    </button>
  )
}

function Settings() {
  const [profile, setProfile] = useState({ name: 'Admin User', email: 'admin@example.com' })
  const [password, setPassword] = useState({ current: '', new: '', confirm: '' })

  const [toggles, setToggles] = useState({
    darkMode:      true,
    compactView:   false,
    emailAlerts:   true,
    pushNotifs:    false,
    weeklyReports: true,
    twoFactor:     false,
  })

  const toggle = (key) => setToggles(prev => ({ ...prev, [key]: !prev[key] }))

  const saveProfile = (e) => {
    e.preventDefault()
    toast.success('Profile updated successfully!')
  }

  const savePassword = (e) => {
    e.preventDefault()
    if (!password.current || !password.new || !password.confirm) {
      toast.error('Please fill in all password fields.')
      return
    }
    if (password.new !== password.confirm) {
      toast.error('New passwords do not match!')
      return
    }
    if (password.new.length < 8) {
      toast.error('Password must be at least 8 characters.')
      return
    }
    toast.success('Password changed successfully!')
    setPassword({ current: '', new: '', confirm: '' })
  }

  const handleDeleteAccount = () => {
    toast.error('Account deletion is disabled in demo mode.')
  }

  return (
    <div className="space-y-6 max-w-2xl">

      {/* ── Header ── */}
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-slate-500 text-sm mt-0.5">Manage your account and preferences.</p>
      </div>

      {/* ── Profile ── */}
      <div className="bg-slate-900 border border-white/5 rounded-2xl p-6">
        <h2 className="text-white font-bold text-sm uppercase tracking-widest mb-5">Profile Settings</h2>

        {/* Avatar */}
        <div className="flex items-center gap-4 mb-6 p-4 bg-white/3 rounded-2xl border border-white/5">
          <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-violet-500/20 shrink-0">
            {profile.name.charAt(0)}
          </div>
          <div className="flex-1">
            <p className="text-white text-sm font-semibold">{profile.name}</p>
            <p className="text-slate-500 text-xs mt-0.5">{profile.email}</p>
            <p className="text-violet-400 text-xs mt-1">Super Admin</p>
          </div>
          <button className="text-xs text-violet-400 bg-violet-500/10 border border-violet-500/20 px-3 py-2 rounded-xl hover:bg-violet-500/20 transition">
            Change Photo
          </button>
        </div>

        {/* Form */}
        <form onSubmit={saveProfile} className="space-y-4">
          {[
            { label: 'Full Name',      key: 'name',  type: 'text',  icon: '👤' },
            { label: 'Email Address',  key: 'email', type: 'email', icon: '✉️' },
          ].map((f) => (
            <div key={f.key}>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">{f.label}</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm">{f.icon}</span>
                <input
                  type={f.type}
                  value={profile[f.key]}
                  onChange={e => setProfile({ ...profile, [f.key]: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 text-white text-sm rounded-xl pl-9 pr-4 py-3 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500/40 transition"
                />
              </div>
            </div>
          ))}
          <button type="submit" className="bg-linear-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold px-6 py-2.5 rounded-xl hover:opacity-90 transition active:scale-95 shadow-lg shadow-violet-500/20">
            Save Profile
          </button>
        </form>
      </div>

      {/* ── Password ── */}
      <div className="bg-slate-900 border border-white/5 rounded-2xl p-6">
        <h2 className="text-white font-bold text-sm uppercase tracking-widest mb-5">Change Password</h2>
        <form onSubmit={savePassword} className="space-y-4">
          {[
            { label: 'Current Password', key: 'current', placeholder: '••••••••' },
            { label: 'New Password',     key: 'new',     placeholder: 'Min. 8 characters' },
            { label: 'Confirm Password', key: 'confirm', placeholder: 'Repeat new password' },
          ].map((f) => (
            <div key={f.key}>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">{f.label}</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm">🔒</span>
                <input
                  type="password"
                  placeholder={f.placeholder}
                  value={password[f.key]}
                  onChange={e => setPassword({ ...password, [f.key]: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 text-white text-sm rounded-xl pl-9 pr-4 py-3 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500/40 transition"
                />
              </div>
            </div>
          ))}
          <button type="submit" className="bg-linear-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold px-6 py-2.5 rounded-xl hover:opacity-90 transition active:scale-95 shadow-lg shadow-violet-500/20">
            Update Password
          </button>
        </form>
      </div>

      {/* ── Appearance ── */}
      <div className="bg-slate-900 border border-white/5 rounded-2xl p-6">
        <h2 className="text-white font-bold text-sm uppercase tracking-widest mb-5">Appearance</h2>
        <div className="space-y-3">
          {[
            { key: 'darkMode',    label: 'Dark Mode',    sub: 'Use dark theme across the dashboard'    },
            { key: 'compactView', label: 'Compact View', sub: 'Reduce spacing for a denser layout'     },
          ].map((t) => (
            <div key={t.key} className="flex items-center justify-between p-4 bg-white/3 rounded-xl border border-white/5">
              <div>
                <p className="text-white text-sm font-medium">{t.label}</p>
                <p className="text-slate-500 text-xs mt-0.5">{t.sub}</p>
              </div>
              <Toggle enabled={toggles[t.key]} onToggle={() => toggle(t.key)} />
            </div>
          ))}
        </div>
      </div>

      {/* ── Notifications ── */}
      <div className="bg-slate-900 border border-white/5 rounded-2xl p-6">
        <h2 className="text-white font-bold text-sm uppercase tracking-widest mb-5">Notifications</h2>
        <div className="space-y-3">
          {[
            { key: 'emailAlerts',   label: 'Email Alerts',        sub: 'Receive important updates via email'    },
            { key: 'pushNotifs',    label: 'Push Notifications',  sub: 'Browser push notifications'             },
            { key: 'weeklyReports', label: 'Weekly Reports',      sub: 'Get a weekly summary every Monday'      },
            { key: 'twoFactor',     label: 'Two-Factor Auth',     sub: 'Require OTP on every login'             },
          ].map((t) => (
            <div key={t.key} className="flex items-center justify-between p-4 bg-white/3 rounded-xl border border-white/5">
              <div>
                <p className="text-white text-sm font-medium">{t.label}</p>
                <p className="text-slate-500 text-xs mt-0.5">{t.sub}</p>
              </div>
              <Toggle enabled={toggles[t.key]} onToggle={() => toggle(t.key)} />
            </div>
          ))}
        </div>
      </div>

      {/* ── Danger Zone ── */}
      <div className="bg-slate-900 border border-rose-500/20 rounded-2xl p-6">
        <h2 className="text-rose-400 font-bold text-sm uppercase tracking-widest mb-2">Danger Zone</h2>
        <p className="text-slate-500 text-xs mb-5">These actions are permanent and cannot be undone.</p>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => toast('Data export started...', { icon: '📤' })}
            className="text-sm text-amber-400 bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/20 px-5 py-2.5 rounded-xl font-semibold transition active:scale-95"
          >
            📤 Export My Data
          </button>
          <button
            onClick={handleDeleteAccount}
            className="text-sm text-rose-400 bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 px-5 py-2.5 rounded-xl font-semibold transition active:scale-95"
          >
            🗑️ Delete Account
          </button>
        </div>
      </div>

    </div>
  )
}

export default Settings