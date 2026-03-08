import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'

function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const { isDark } = useTheme()

  return (
    <div className={`flex h-screen overflow-hidden transition-colors duration-300
      ${isDark ? 'bg-slate-950' : 'bg-slate-100'}`}>
      <Sidebar isOpen={sidebarOpen} />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Navbar
          onMenuClick={() => setSidebarOpen(o => !o)}
          sidebarOpen={sidebarOpen}
        />
        <main className={`flex-1 overflow-y-auto p-6 transition-colors duration-300
          ${isDark ? 'bg-slate-950' : 'bg-slate-100'}`}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default MainLayout