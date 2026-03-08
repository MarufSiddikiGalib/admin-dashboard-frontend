function ConfirmModal({ isOpen, onConfirm, onCancel, title, message, confirmLabel = 'Delete', type = 'danger' }) {
  if (!isOpen) return null

  const colors = {
    danger:  { btn: 'bg-rose-600 hover:bg-rose-500 shadow-rose-500/25',   icon: '🗑️', iconBg: 'bg-rose-500/10 border-rose-500/20'   },
    warning: { btn: 'bg-amber-600 hover:bg-amber-500 shadow-amber-500/25', icon: '⚠️', iconBg: 'bg-amber-500/10 border-amber-500/20' },
  }
  const c = colors[type] || colors.danger

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onCancel}
    >
      {/* Blur overlay */}
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative bg-slate-900 border border-white/10 rounded-3xl p-6 w-full max-w-sm shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Icon */}
        <div className={`w-14 h-14 ${c.iconBg} border rounded-2xl flex items-center justify-center text-2xl mx-auto mb-5`}>
          {c.icon}
        </div>

        {/* Text */}
        <div className="text-center mb-6">
          <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
          <p className="text-slate-400 text-sm leading-relaxed">{message}</p>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-3 rounded-xl text-sm font-semibold text-slate-400
              bg-slate-800 border border-white/10 hover:bg-slate-700 hover:text-white
              transition-all duration-200 active:scale-95"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className={`flex-1 py-3 rounded-xl text-sm font-semibold text-white
              ${c.btn} shadow-lg transition-all duration-200 active:scale-95`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmModal