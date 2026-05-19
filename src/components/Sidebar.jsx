import { useState } from 'react'
import {
  LayoutDashboard, BarChart2, Activity,
  Building2, ClipboardList, AlertTriangle,
  FileText, Scale, Database, Wrench, Settings,
} from 'lucide-react'
import './Sidebar.css'

const NAV = [
  {
    section: 'MAIN',
    items: [
      { id: 'overview',    label: 'Overview',        Icon: LayoutDashboard, active: true },
      { id: 'analytics',   label: 'Analytics',       Icon: BarChart2 },
      { id: 'live-ops',    label: 'Live Operations', Icon: Activity },
    ],
  },
  {
    section: 'OPERATIONS',
    items: [
      { id: 'sites',       label: 'Sites',           Icon: Building2 },
      { id: 'workorders',  label: 'Work Orders',     Icon: ClipboardList },
      { id: 'incidents',   label: 'Incidents',       Icon: AlertTriangle },
    ],
  },
  {
    section: 'COMPLIANCE',
    items: [
      { id: 'audit',       label: 'Audit Reports',   Icon: FileText },
      { id: 'regulations', label: 'Regulations',     Icon: Scale },
    ],
  },
  {
    section: 'ASSETS',
    items: [
      { id: 'registry',    label: 'Asset Registry',  Icon: Database },
      { id: 'maintenance', label: 'Maintenance',     Icon: Wrench },
    ],
  },
]

export default function Sidebar({ collapsed }) {
  const [activeId, setActiveId] = useState('overview')

  return (
    <aside className={`ds-sidebar${collapsed ? ' ds-sidebar--collapsed' : ''}`}>
      <nav className="ds-sidebar__nav">
        {NAV.map(group => (
          <div className="nav-group" key={group.section}>
            <div className="nav-section-label">{group.section}</div>
            {group.items.map(item => (
              <NavItem
                key={item.id}
                item={item}
                active={activeId === item.id}
                collapsed={collapsed}
                onClick={() => setActiveId(item.id)}
              />
            ))}
          </div>
        ))}

        <div className="nav-spacer" />

        <NavItem
          item={{ id: 'settings', label: 'Settings', Icon: Settings }}
          active={activeId === 'settings'}
          collapsed={collapsed}
          onClick={() => setActiveId('settings')}
        />
      </nav>
    </aside>
  )
}

function NavItem({ item, active, collapsed, onClick }) {
  const { Icon } = item
  return (
    <button
      className={`nav-item${active ? ' nav-item--active' : ''}`}
      onClick={onClick}
      title={collapsed ? item.label : undefined}
      aria-current={active ? 'page' : undefined}
    >
      <span className="nav-item__icon">
        <Icon size={17} strokeWidth={active ? 2.2 : 1.8} />
      </span>
      {!collapsed && (
        <span className="nav-item__label">{item.label}</span>
      )}
    </button>
  )
}
