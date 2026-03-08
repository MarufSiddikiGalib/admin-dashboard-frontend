function ChartSkeleton({ height = 'h-64' }) {
  return (
    <div className={`bg-slate-900 border border-white/5 rounded-2xl p-6 animate-pulse ${height}`}>
      <div className="flex items-start justify-between mb-6">
        <div className="space-y-2">
          <div className="w-32 h-4 bg-slate-800 rounded-md" />
          <div className="w-48 h-3 bg-slate-800 rounded-md" />
        </div>
        <div className="flex gap-2">
          <div className="w-10 h-7 bg-slate-800 rounded-lg" />
          <div className="w-10 h-7 bg-slate-800 rounded-lg" />
          <div className="w-10 h-7 bg-slate-800 rounded-lg" />
        </div>
      </div>
      {/* Fake bars */}
      <div className="flex items-end gap-2 h-32 mt-4">
        {[60,80,45,90,55,75,85,65,70,88,50,78].map((h, i) => (
          <div
            key={i}
            className="flex-1 bg-slate-800 rounded-t-lg"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
      {/* X axis */}
      <div className="flex gap-2 mt-3">
        {Array(12).fill(0).map((_, i) => (
          <div key={i} className="flex-1 h-2 bg-slate-800 rounded-md" />
        ))}
      </div>
    </div>
  )
}

export default ChartSkeleton