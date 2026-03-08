const avatarColors = [
  'from-violet-500 to-indigo-500',
  'from-pink-500 to-rose-500',
  'from-emerald-500 to-teal-500',
  'from-amber-500 to-orange-500',
  'from-cyan-500 to-blue-500',
]

const roleBadge = {
  Admin:  'bg-violet-500/10 text-violet-400 border-violet-500/20',
  Editor: 'bg-amber-500/10  text-amber-400  border-amber-500/20',
  Viewer: 'bg-slate-500/10  text-slate-400  border-slate-500/20',
}

function UserItem({ user, index, onEdit, onDelete }) {
  const color = avatarColors[(index - 1) % avatarColors.length]
  const badge = roleBadge[user.role] || roleBadge.Viewer

  return (
    <tr className="group hover:bg-white/3 transition-all duration-150">

      {/* Index */}
      <td className="px-6 py-4 text-slate-600 font-mono text-xs">
        {String(index).padStart(2, '0')}
      </td>

      {/* Avatar + Name */}
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-xl bg-linear-to-br ${color} flex items-center justify-center text-white font-bold text-sm shadow-lg shrink-0`}>
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="text-white font-semibold text-sm">{user.name}</div>
            <div className="text-slate-600 text-xs">Member</div>
          </div>
        </div>
      </td>

      {/* Email */}
      <td className="px-6 py-4">
        <span className="text-slate-400 text-sm">{user.email}</span>
      </td>

      {/* Role */}
      <td className="px-6 py-4">
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${badge}`}>
          {user.role || 'Viewer'}
        </span>
      </td>

      {/* Status */}
      <td className="px-6 py-4">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow shadow-emerald-400/50" />
          <span className="text-emerald-400 text-xs font-medium">Active</span>
        </div>
      </td>

      {/* Actions */}
      <td className="px-6 py-4">
        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={() => onEdit(user)}
            className="text-xs bg-violet-500/10 hover:bg-violet-500/20 text-violet-400
              border border-violet-500/20 hover:border-violet-500/40
              px-3 py-1.5 rounded-lg transition-all duration-200 font-medium"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(user.id)}
            className="text-xs bg-rose-500/10 hover:bg-rose-500/20 text-rose-400
              border border-rose-500/20 hover:border-rose-500/40
              px-3 py-1.5 rounded-lg transition-all duration-200 font-medium"
          >
            Delete
          </button>
        </div>
      </td>

    </tr>
  )
}

export default UserItem