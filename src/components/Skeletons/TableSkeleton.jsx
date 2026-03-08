function TableSkeleton({ rows = 5 }) {
  return (
    <div className="bg-slate-900 border border-white/5 rounded-2xl overflow-hidden animate-pulse">
      {/* Header */}
      <div className="px-6 py-5 border-b border-white/5 flex items-center justify-between">
        <div className="space-y-2">
          <div className="w-28 h-4 bg-slate-800 rounded-md" />
          <div className="w-40 h-3 bg-slate-800 rounded-md" />
        </div>
        <div className="w-20 h-6 bg-slate-800 rounded-full" />
      </div>

      {/* Table Head */}
      <div className="grid grid-cols-5 gap-4 px-6 py-3.5 border-b border-white/5">
        {Array(5).fill(0).map((_, i) => (
          <div key={i} className="h-3 bg-slate-800 rounded-md" />
        ))}
      </div>

      {/* Rows */}
      {Array(rows).fill(0).map((_, i) => (
        <div key={i} className="grid grid-cols-5 gap-4 px-6 py-4 border-b border-white/5 last:border-0">
          <div className="h-3 w-6 bg-slate-800 rounded-md" />
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-slate-800 rounded-xl shrink-0" />
            <div className="space-y-1.5">
              <div className="w-20 h-3 bg-slate-800 rounded-md" />
              <div className="w-14 h-2 bg-slate-800 rounded-md" />
            </div>
          </div>
          <div className="h-3 bg-slate-800 rounded-md" />
          <div className="w-14 h-5 bg-slate-800 rounded-full" />
          <div className="w-12 h-5 bg-slate-800 rounded-full" />
        </div>
      ))}
    </div>
  )
}

export default TableSkeleton