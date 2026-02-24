import { NavLink } from 'react-router-dom'

export default function Sidebar({ items, variant = 'blue' }) {
  const activeBorder =
    variant === 'blue'
      ? 'border-blue-600'
      : variant === 'green'
      ? 'border-green-600'
      : variant === 'purple'
      ? 'border-purple-600'
      : 'border-amber-500'
  return (
    <aside className="sidebar">
      <div className="p-4 text-lg font-semibold text-primary-700">Menu</div>
      <nav className="px-2 space-y-1">
        {items.map((it) => (
          <NavLink
            key={it.to}
            to={it.to}
            className={({ isActive }) =>
              isActive
                ? `nav-link nav-link-active border-l-4 ${activeBorder}`
                : 'nav-link'
            }
            end={it.end}
          >
            {it.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
