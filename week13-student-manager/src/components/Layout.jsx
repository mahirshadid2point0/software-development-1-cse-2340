import { NavLink, Outlet } from 'react-router-dom'
import { GraduationCap, LayoutDashboard, UserPlus, Bug } from 'lucide-react'

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/add', label: 'Add student', icon: UserPlus },
  { to: '/debug-lab', label: 'Debugging lab', icon: Bug },
]

export default function Layout() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <NavLink to="/" className="flex items-center gap-3">
            <span className="rounded-xl bg-indigo-600 p-2 text-white"><GraduationCap size={22} /></span>
            <span><span className="block text-sm font-bold text-slate-900">Student Manager</span><span className="block text-xs text-slate-500">Week 13 React practical</span></span>
          </NavLink>
          <nav className="flex gap-1">
            {links.map(({ to, label, icon: Icon, end }) => (
              <NavLink key={to} to={to} end={end} className={({ isActive }) => `flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-100'}`}>
                <Icon size={16} /><span className="hidden sm:inline">{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-8"><Outlet /></main>
      <footer className="mx-auto max-w-6xl px-5 pb-8 text-xs text-slate-400">React Vite Tailwind CSS v4 React Router</footer>
    </div>
  )
}
