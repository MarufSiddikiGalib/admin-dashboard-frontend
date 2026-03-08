import toast from 'react-hot-toast'

function exportToCSV(data, filename = 'export.csv') {
  if (!data || data.length === 0) {
    toast.error('No data to export!')
    return
  }

  const headers = Object.keys(data[0])
  const rows    = data.map(row =>
    headers.map(h => `"${String(row[h] ?? '').replace(/"/g, '""')}"`).join(',')
  )
  const csv  = [headers.join(','), ...rows].join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url  = URL.createObjectURL(blob)
  const a    = document.createElement('a')

  a.href     = url
  a.download = filename
  a.click()

  URL.revokeObjectURL(url)
  toast.success(`Exported ${data.length} records as ${filename}`)
}

function ExportButton({ data, filename, label = 'Export CSV', className = '' }) {
  return (
    <button
      onClick={() => exportToCSV(data, filename)}
      className={`flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl
        bg-emerald-500/10 text-emerald-400 border border-emerald-500/20
        hover:bg-emerald-500/20 hover:border-emerald-500/40
        transition-all duration-200 active:scale-95 ${className}`}
    >
      <span>📤</span>
      {label}
    </button>
  )
}

export { exportToCSV }
export default ExportButton