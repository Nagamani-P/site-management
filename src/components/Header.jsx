import { useState, useRef, useEffect } from 'react'
import {
  Menu, PanelLeftClose, Search, Bell, Sun, Moon,
  ChevronDown, ChevronRight, X, User, Settings, LogOut,
  CheckCircle2, AlertTriangle, AlertCircle, Info, Clock,
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import './Header.css'

/* ── Sample notifications ── */
const NOTIFICATIONS = [
  { id: 1, type: 'error',   title: 'Critical Incidents Spike',     body: 'Delta Research Campus has 15 active incidents — immediate attention required.', time: '2m ago',  read: false },
  { id: 2, type: 'warning', title: 'Compliance Score Dropped',     body: 'Beta Processing Facility fell to 81% — review regulations tab.', time: '18m ago', read: false },
  { id: 3, type: 'info',    title: 'Scheduled Maintenance',        body: 'Zeta Logistics Center maintenance window starts at 02:00 UTC tonight.', time: '1h ago',  read: false },
  { id: 4, type: 'success', title: 'Maintenance Completed',        body: 'Gamma Distribution Hub preventive maintenance completed successfully.', time: '3h ago',  read: true  },
  { id: 5, type: 'info',    title: 'Platform Update Available',    body: 'SiteOps v4.3.0 is ready — includes improved AI forecasting engine.', time: '5h ago',  read: true  },
]

const NOTIF_ICON = { error: AlertCircle, warning: AlertTriangle, success: CheckCircle2, info: Info }
const NOTIF_CLR  = { error: 'var(--error)', warning: 'var(--warning)', success: 'var(--success)', info: 'var(--brand)' }

export default function Header({ onToggleSidebar, collapsed }) {
  const { dark, toggleTheme } = useTheme()

  const [showNotif,   setShowNotif]   = useState(false)
  const [showUser,    setShowUser]    = useState(false)
  const [notifications, setNotifications] = useState(NOTIFICATIONS)
  const [searchVal,   setSearchVal]   = useState('')

  const notifRef = useRef(null)
  const userRef  = useRef(null)

  /* close dropdowns on outside click */
  useEffect(() => {
    function handler(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotif(false)
      if (userRef.current  && !userRef.current.contains(e.target))  setShowUser(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const unread = notifications.filter(n => !n.read).length

  function markAllRead() {
    setNotifications(ns => ns.map(n => ({ ...n, read: true })))
  }

  function dismissNotif(id, e) {
    e.stopPropagation()
    setNotifications(ns => ns.filter(n => n.id !== id))
  }

  return (
    <header className="ds-header">
      {/* ── Left ── */}
      <div className="ds-header__left">
        <button
          className="sidebar-toggle"
          onClick={onToggleSidebar}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <Menu size={18} /> : <PanelLeftClose size={18} />}
        </button>

        <div className="logomark">
          <div className="logomark__icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect width="20" height="20" rx="6" fill="var(--brand)"/>
              <path d="M5 10h4m0 0V6m0 4v4m4-8v4m0 0h-2m2 0h2" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="logomark__name">SiteOps</span>
        </div>

        <div className="header-divider" />

        <nav className="breadcrumb">
          <span className="breadcrumb__item breadcrumb__item--muted">Operations</span>
          <ChevronRight size={13} color="var(--text-tertiary)" />
          <span className="breadcrumb__item breadcrumb__item--active">Site Management</span>
        </nav>
      </div>

      {/* ── Right ── */}
      <div className="ds-header__right">
        {/* Search */}
        <div className="header-search">
          <Search size={14} className="header-search__icon" color="var(--text-tertiary)" />
          <input
            type="text"
            placeholder="Search sites, incidents…"
            className="header-search__input"
            value={searchVal}
            onChange={e => setSearchVal(e.target.value)}
          />
          {searchVal && (
            <button className="header-search__clear" onClick={() => setSearchVal('')}>
              <X size={12} />
            </button>
          )}
          {!searchVal && <kbd className="header-search__kbd">⌘K</kbd>}
        </div>

        {/* Theme toggle */}
        <button
          className="header-icon-btn theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {dark
            ? <Sun size={17} strokeWidth={1.8} />
            : <Moon size={17} strokeWidth={1.8} />
          }
        </button>

        {/* Bell */}
        <div className="dropdown-anchor" ref={notifRef}>
          <button
            className={`header-icon-btn${showNotif ? ' header-icon-btn--active' : ''}`}
            onClick={() => { setShowNotif(p => !p); setShowUser(false) }}
            aria-label="Notifications"
          >
            {unread > 0 && <span className="notif-badge">{unread}</span>}
            <Bell size={17} strokeWidth={1.8} />
          </button>

          {showNotif && (
            <div className="dropdown-panel notif-panel">
              <div className="dropdown-panel__header">
                <span className="dropdown-panel__title">Notifications</span>
                {unread > 0 && (
                  <button className="dropdown-link" onClick={markAllRead}>Mark all read</button>
                )}
              </div>

              <div className="notif-list">
                {notifications.length === 0 && (
                  <div className="notif-empty">
                    <CheckCircle2 size={32} color="var(--text-tertiary)" />
                    <p>All caught up!</p>
                  </div>
                )}
                {notifications.map(n => {
                  const Icon = NOTIF_ICON[n.type]
                  return (
                    <div key={n.id} className={`notif-item${n.read ? '' : ' notif-item--unread'}`}>
                      <div className="notif-item__icon" style={{ color: NOTIF_CLR[n.type] }}>
                        <Icon size={16} />
                      </div>
                      <div className="notif-item__body">
                        <div className="notif-item__title">{n.title}</div>
                        <div className="notif-item__desc">{n.body}</div>
                        <div className="notif-item__time">
                          <Clock size={11} /> {n.time}
                        </div>
                      </div>
                      <button
                        className="notif-item__dismiss"
                        onClick={e => dismissNotif(n.id, e)}
                        title="Dismiss"
                      >
                        <X size={13} />
                      </button>
                    </div>
                  )
                })}
              </div>

              <div className="dropdown-panel__footer">
                <button className="dropdown-link dropdown-link--center">View all notifications</button>
              </div>
            </div>
          )}
        </div>

        {/* User */}
        <div className="dropdown-anchor" ref={userRef}>
          <button
            className={`header-user${showUser ? ' header-user--active' : ''}`}
            onClick={() => { setShowUser(p => !p); setShowNotif(false) }}
          >
            <div className="avatar">AJ</div>
            <div className="header-user__info">
              <span className="header-user__name">Alex Johnson</span>
              <span className="header-user__role">Site Administrator</span>
            </div>
            <ChevronDown
              size={14}
              color="var(--text-tertiary)"
              style={{ transition: 'transform .2s', transform: showUser ? 'rotate(180deg)' : 'rotate(0)' }}
            />
          </button>

          {showUser && (
            <div className="dropdown-panel user-panel">
              {/* profile header */}
              <div className="user-panel__head">
                <div className="avatar avatar--lg">AJ</div>
                <div>
                  <div className="user-panel__name">Alex Johnson</div>
                  <div className="user-panel__email">alex.johnson@siteops.com</div>
                </div>
              </div>

              <div className="dropdown-divider" />

              <button className="user-menu-item">
                <User size={15} /> Profile Settings
              </button>
              <button className="user-menu-item">
                <Settings size={15} /> Account Settings
              </button>

              <div className="dropdown-divider" />

              <button className="user-menu-item user-menu-item--danger">
                <LogOut size={15} /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
