import { forwardRef, type KeyboardEvent } from 'react'
import type { LucideIcon } from 'lucide-react'
import { NavLink } from 'react-router-dom'

import './SidebarItem.css'

type SidebarItemProps = {
  label: string
  icon: LucideIcon
  to: string
  end?: boolean
  onKeyDown?: (event: KeyboardEvent<HTMLAnchorElement>) => void
}

const SidebarItem = forwardRef<HTMLAnchorElement, SidebarItemProps>(function SidebarItem(
  { label, icon: Icon, to, end = false, onKeyDown },
  ref,
) {
  const content = (
    <>
      <Icon className="sidebar-icon" size={22} strokeWidth={1.5} />
      <span className="sidebar-label">{label}</span>
    </>
  )

  return (
    <NavLink
      to={to}
      end={end}
      ref={ref}
      onKeyDown={onKeyDown}
      className={({ isActive }) => `sidebar-item${isActive ? ' active' : ''}`}
      title={label}
    >
      {content}
    </NavLink>
  )
})

export default SidebarItem
