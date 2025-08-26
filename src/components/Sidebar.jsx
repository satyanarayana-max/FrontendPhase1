import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../store/slices/authSlice'

export default function Sidebar({ items, role }) {
  const [open, setOpen] = useState(true)
  const { pathname } = useLocation()
  const dispatch = useDispatch()
  const user = useSelector(s => s.auth.user)

  return (
    <div className="flex">
      <aside className={`${open ? 'w-[var(--sidebar-width)]' : 'w-16'} bg-white border-r transition-all duration-200 h-screen sticky top-0`}>
        <div className="flex items-center justify-between p-3 border-b">
          <span className={`font-semibold ${open ? '' : 'hidden'}`}>CLP {role}</span>
          <button onClick={() => setOpen(!open)} className="text-sm px-2 py-1 rounded border">{open ? '⟨⟨' : '⟩⟩'}</button>
        </div>
        <nav className="p-2">
          {items.map((it) => (
            <Link key={it.to} to={it.to} className={`block px-3 py-2 rounded hover:bg-gray-100 text-sm ${pathname === it.to ? 'bg-gray-200 font-medium' : ''}`}>
              {it.label}
            </Link>
          ))}
          <button onClick={() => dispatch(logout())} className="mt-4 w-full px-3 py-2 text-left text-red-600 hover:bg-red-50 rounded">Logout</button>
        </nav>
        {open && user && (
          <div className="p-3 mt-auto text-xs text-gray-500">
            <div className="truncate">Signed in: {user?.email || user?.username || 'User'}</div>
          </div>
        )}
      </aside>
    </div>
  )
}
