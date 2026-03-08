import { useState, useEffect, useMemo } from 'react'
import toast         from 'react-hot-toast'
import { useTheme }  from '../context/ThemeContext'
import UserForm      from '../components/UserForm'
import UserList      from '../components/UserList'
import ConfirmModal  from '../components/ConfirmModal'
import ExportButton  from '../components/ExportButton'
import TableSkeleton from '../components/Skeletons/TableSkeleton'

const ROLES    = ['All', 'Admin', 'Editor', 'Viewer']
const PER_PAGE = 5

function Users() {
  const { isDark } = useTheme()

  const [users,       setUsers]       = useState(() => { const s = localStorage.getItem("users"); return s ? JSON.parse(s) : [] })
  const [editingUser, setEditingUser] = useState(null)
  const [showForm,    setShowForm]    = useState(false)
  const [search,      setSearch]      = useState('')
  const [roleFilter,  setRoleFilter]  = useState('All')
  const [currentPage, setCurrentPage] = useState(1)
  const [loading,     setLoading]     = useState(true)
  const [deleteModal, setDeleteModal] = useState({ open: false, userId: null, userName: '' })

  useEffect(() => { const t = setTimeout(() => setLoading(false), 1200); return () => clearTimeout(t) }, [])
  useEffect(() => { localStorage.setItem("users", JSON.stringify(users)) }, [users])
  useEffect(() => { setCurrentPage(1) }, [search, roleFilter])

  const addUser = (user) => {
    setUsers(prev => [...prev, { ...user, id: Date.now(), role: 'Viewer', status: 'Active' }])
    setShowForm(false)
    toast.success('User added successfully! 🎉')
  }

  const updateUser = (updated) => {
    setUsers(prev => prev.map(u => u.id === updated.id ? updated : u))
    setEditingUser(null)
    setShowForm(false)
    toast.success('User updated successfully!')
  }

  const confirmDelete = (id) => {
    const user = users.find(u => u.id === id)
    setDeleteModal({ open: true, userId: id, userName: user?.name || 'this user' })
  }

  const handleDeleteConfirmed = () => {
    setUsers(prev => prev.filter(u => u.id !== deleteModal.userId))
    toast.success(`${deleteModal.userName} has been deleted.`)
    setDeleteModal({ open: false, userId: null, userName: '' })
  }

  const handleEdit = (user) => { setEditingUser(user); setShowForm(true) }

  const filtered = useMemo(() =>
    users.filter(u => {
      const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
      const matchRole   = roleFilter === 'All' || u.role === roleFilter
      return matchSearch && matchRole
    }),
    [users, search, roleFilter]
  )

  const totalPages = Math.ceil(filtered.length / PER_PAGE)
  const paginated  = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE)

  const card  = isDark ? 'bg-slate-900 border-white/10' : 'bg-white border-black/10'
  const input = isDark
    ? 'bg-slate-900 border-white/10 text-white placeholder-slate-600 focus:border-violet-500/40'
    : 'bg-white border-black/10 text-slate-900 placeholder-slate-400 focus:border-violet-500/40'
  const filterBtn = (active) => active
    ? 'bg-violet-500/15 text-violet-400 border-violet-500/30'
    : isDark
      ? 'bg-slate-900 text-slate-500 border-white/5 hover:text-slate-300 hover:border-white/10'
      : 'bg-white text-slate-500 border-black/10 hover:text-slate-800 hover:border-black/20'

  return (
    <>
      <div className="space-y-6">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>User Management</h1>
            <p className="text-slate-500 text-sm mt-0.5">Manage and organize your team members.</p>
          </div>
          <div className="flex items-center gap-2">
            <ExportButton
              data={users.map(({ id, ...rest }) => rest)}
              filename="users_export.csv"
            />
            <button
              onClick={() => { setShowForm(!showForm); setEditingUser(null) }}
              className="flex items-center gap-2 bg-linear-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500
                text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-lg shadow-violet-500/20 transition-all duration-200 active:scale-95"
            >
              <span>{showForm ? '✕' : '+'}</span>
              {showForm ? 'Close' : 'Add User'}
            </button>
          </div>
        </div>

        {/* Mini Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Total Users', value: users.length,                            icon: '👥', c: 'bg-violet-500/10  border-violet-500/20  text-violet-400'  },
            { label: 'Active',      value: users.length,                            icon: '🟢', c: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' },
            { label: 'Admins',      value: users.filter(u => u.role==='Admin').length, icon: '🛡️', c: 'bg-amber-500/10   border-amber-500/20   text-amber-400'   },
          ].map(s => (
            <div key={s.label} className={`border rounded-2xl p-4 flex items-center gap-4 transition ${card}`}>
              <div className={`w-11 h-11 ${s.c} border rounded-xl flex items-center justify-center text-xl`}>{s.icon}</div>
              <div>
                <p className={`text-xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>{s.value}</p>
                <p className="text-slate-500 text-xs">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        {showForm && (
          <UserForm
            onAdd={addUser}
            onUpdate={updateUser}
            editingUser={editingUser}
            onCancelEdit={() => { setEditingUser(null); setShowForm(false) }}
          />
        )}

        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-sm">🔍</span>
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className={`w-full border text-sm rounded-xl pl-10 pr-10 py-3 focus:outline-none focus:ring-2 focus:ring-violet-500/30 transition ${input}`}
            />
            {search && (
              <button onClick={() => setSearch('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 text-xs">✕</button>
            )}
          </div>
          <div className="flex gap-2">
            {ROLES.map(role => (
              <button key={role} onClick={() => setRoleFilter(role)}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all duration-200 ${filterBtn(roleFilter === role)}`}>
                {role}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        {(search || roleFilter !== 'All') && (
          <div className="flex items-center gap-2">
            <p className="text-slate-500 text-xs">
              Showing <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>{filtered.length}</span> result{filtered.length !== 1 ? 's' : ''}
              {search && <> for <span className="text-violet-400 font-semibold">"{search}"</span></>}
              {roleFilter !== 'All' && <> in <span className="text-violet-400 font-semibold">{roleFilter}</span></>}
            </p>
            <button onClick={() => { setSearch(''); setRoleFilter('All') }}
              className="text-xs text-slate-500 hover:text-slate-300 underline transition">Clear filters</button>
          </div>
        )}

        {/* Table or Skeleton */}
        {loading
          ? <TableSkeleton rows={5} />
          : <UserList users={paginated} onEdit={handleEdit} onDelete={confirmDelete} startIndex={(currentPage - 1) * PER_PAGE} />
        }

        {/* Pagination */}
        {!loading && totalPages > 1 && (
          <div className="flex items-center justify-between">
            <p className="text-slate-500 text-xs">
              Page <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>{currentPage}</span> of <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>{totalPages}</span>
              {' '}· <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>{filtered.length}</span> total
            </p>
            <div className="flex items-center gap-1">
              <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}
                className={`w-9 h-9 flex items-center justify-center rounded-xl border text-sm transition disabled:opacity-30 disabled:cursor-not-allowed ${filterBtn(false)}`}>←</button>
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter(p => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1)
                .reduce((acc, p, idx, arr) => { if (idx > 0 && p - arr[idx - 1] > 1) acc.push('...'); acc.push(p); return acc }, [])
                .map((p, i) =>
                  p === '...'
                    ? <span key={`d${i}`} className="w-9 h-9 flex items-center justify-center text-slate-600 text-xs">…</span>
                    : <button key={p} onClick={() => setCurrentPage(p)}
                        className={`w-9 h-9 flex items-center justify-center rounded-xl text-xs font-semibold border transition-all duration-200 ${filterBtn(currentPage === p)}`}>
                        {p}
                      </button>
                )}
              <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}
                className={`w-9 h-9 flex items-center justify-center rounded-xl border text-sm transition disabled:opacity-30 disabled:cursor-not-allowed ${filterBtn(false)}`}>→</button>
            </div>
          </div>
        )}
      </div>

      {/* ── Confirm Delete Modal ── */}
      <ConfirmModal
        isOpen={deleteModal.open}
        title="Delete User"
        message={`Are you sure you want to delete "${deleteModal.userName}"? This action cannot be undone.`}
        confirmLabel="Yes, Delete"
        type="danger"
        onConfirm={handleDeleteConfirmed}
        onCancel={() => setDeleteModal({ open: false, userId: null, userName: '' })}
      />
    </>
  )
}

export default Users