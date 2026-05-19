import { useState } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import Header       from './components/Header'
import Sidebar      from './components/Sidebar'
import KPICards     from './components/KPICards'
import DataTable    from './components/DataTable'
import AnalyticsRow from './components/AnalyticsRow'
import AIInsights   from './components/AIInsights'
import FooterBar    from './components/FooterBar'
import SiteDetailPanel from './components/SiteDetailPanel'
import './components/MainContent.css'

function Dashboard() {
  const [collapsed,    setCollapsed]    = useState(false)
  const [selectedSite, setSelectedSite] = useState(null)

  return (
    <div className="app-shell">
      <Header
        onToggleSidebar={() => setCollapsed(p => !p)}
        collapsed={collapsed}
      />

      <div className="app-body">
        <Sidebar collapsed={collapsed} />

        <main
          className="main-content"
          style={{
            marginLeft: collapsed
              ? 'var(--sidebar-collapsed)'
              : 'var(--sidebar-expanded)',
          }}
        >
          {/* ── Page title bar ── */}
          <div className="page-title-bar">
            <div className="page-title-left">
              <h1 className="page-title">Site Management Dashboard</h1>
              <p className="page-subtitle">Real-time visibility across all operational sites</p>
            </div>
            <div className="page-title-right">
              <select className="ds-select">
                <option>All Sites</option>
                <option>Region A — North America</option>
                <option>Region B — Europe</option>
                <option>Region C — Asia Pacific</option>
                <option>Region D — Middle East</option>
              </select>
              <select className="ds-select">
                <option>Last 30 days</option>
                <option>Last 7 days</option>
                <option>Last 90 days</option>
                <option>Custom range…</option>
              </select>
              <button className="ds-btn ds-btn--secondary">
                <RefreshIcon />
                Refresh
              </button>
              <button className="ds-btn ds-btn--primary">
                <DownloadIcon />
                Export
              </button>
            </div>
          </div>

          <KPICards />
          <DataTable onViewSite={setSelectedSite} />
          <AnalyticsRow />
          <AIInsights />
          <FooterBar />
        </main>
      </div>

      {selectedSite && (
        <SiteDetailPanel
          site={selectedSite}
          onClose={() => setSelectedSite(null)}
        />
      )}
    </div>
  )
}

/* tiny inline icon helpers to avoid importing lucide in App.jsx */
function RefreshIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
      <path d="M21 3v5h-5"/>
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>
      <path d="M8 16H3v5"/>
    </svg>
  )
}
function DownloadIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="7 10 12 15 17 10"/>
      <line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <Dashboard />
    </ThemeProvider>
  )
}
