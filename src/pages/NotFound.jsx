import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-center px-4">
      <div className="text-8xl font-black bg-linear-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent mb-4">
        404
      </div>
      <h2 className="text-white text-2xl font-bold mb-2">Page Not Found</h2>
      <p className="text-slate-500 text-sm max-w-sm mb-8">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="bg-linear-to-r from-violet-600 to-indigo-600 text-white px-8 py-3 rounded-xl font-semibold text-sm hover:opacity-90 transition active:scale-95 shadow-lg shadow-violet-500/25"
      >
        ← Back to Dashboard
      </Link>
    </div>
  )
}

export default NotFound