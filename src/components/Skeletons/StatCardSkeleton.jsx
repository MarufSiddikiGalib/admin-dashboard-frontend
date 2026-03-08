function StatCardSkeleton() {
  return (
    <div className="bg-slate-900 border border-white/5 rounded-2xl p-5 animate-pulse">
      <div className="flex items-start justify-between mb-4">
        <div className="w-11 h-11 bg-slate-800 rounded-xl" />
        <div className="w-16 h-6 bg-slate-800 rounded-lg" />
      </div>
      <div className="w-24 h-7 bg-slate-800 rounded-lg mb-2" />
      <div className="w-16 h-3 bg-slate-800 rounded-md" />
    </div>
  )
}

export default StatCardSkeleton