import { useEffect } from 'react'
import {
  X, MapPin, Building2, Activity, AlertTriangle,
  ClipboardList, CheckCircle2, Clock, Wrench,
  TrendingUp, TrendingDown, BarChart2, Users, ExternalLink,
} from 'lucide-react'
import './SiteDetailPanel.css'

const STATUS_MAP = {
  operational: { label:'Operational', type:'success', Icon: CheckCircle2 },
  warning:     { label:'Warning',     type:'warning', Icon: AlertTriangle },
  critical:    { label:'Critical',    type:'error',   Icon: AlertTriangle },
  maintenance: { label:'Maintenance', type:'gray',    Icon: Wrench },
}

/* synthetic activity feed per site */
function makeActivity(site) {
  return [
    { type:'info',    text:`Routine inspection completed for ${site.id}`, time:'10m ago' },
    { type: site.incidents > 5 ? 'error' : 'warning', text:`${site.incidents} active incident${site.incidents !== 1 ? 's' : ''} detected`, time:'25m ago' },
    { type:'success', text:`Asset utilisation report generated`, time:'1h ago' },
    { type:'info',    text:`${site.manager} acknowledged work order #${Math.floor(Math.random()*1000+100)}`, time:'2h ago' },
    { type:'success', text:`Compliance check passed — ${site.compliance}% score`, time:'4h ago' },
  ]
}

const ICON_CLR = { info:'var(--brand)', warning:'var(--warning)', error:'var(--error)', success:'var(--success)' }

export default function SiteDetailPanel({ site, onClose }) {
  const s = STATUS_MAP[site.status]
  const activity = makeActivity(site)

  /* Esc to close */
  useEffect(() => {
    function h(e) { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', h)
    return () => document.removeEventListener('keydown', h)
  }, [onClose])

  return (
    <>
      <div className="overlay-backdrop" onClick={onClose} />
      <aside className="site-panel">
        {/* ── Header ── */}
        <div className="site-panel__header">
          <div className="site-panel__title-group">
            <span className="site-panel__id">{site.id}</span>
            <h2 className="site-panel__name">{site.name}</h2>
          </div>
          <button className="site-panel__close" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="site-panel__body">
          {/* Status + meta */}
          <div className="site-panel__meta">
            <span className={`badge badge--${s.type}`} style={{ fontSize:12, padding:'4px 10px' }}>
              <s.Icon size={12} /> {s.label}
            </span>
            <span className="meta-chip"><MapPin size={12} /> {site.region}</span>
            <span className="meta-chip"><Building2 size={12} /> {site.type}</span>
            <span className="meta-chip"><Users size={12} /> {site.manager}</span>
          </div>

          {/* KPI mini-grid */}
          <div className="site-panel__kpis">
            <MiniKPI label="Incidents"    value={site.incidents}  delta={site.incidents > 5 ? 'high' : 'low'}   icon={<AlertTriangle size={16}/>}  color="var(--error)"   />
            <MiniKPI label="Work Orders"  value={site.workOrders} delta="open"                                   icon={<ClipboardList size={16}/>}  color="var(--brand)"   />
            <MiniKPI label="Compliance"   value={`${site.compliance}%`} delta={site.compliance >= 90 ? 'good' : site.compliance >= 80 ? 'avg' : 'low'} icon={<CheckCircle2 size={16}/>} color="var(--success)" />
            <MiniKPI label="Total Assets" value={site.assets}     delta="managed"                               icon={<BarChart2 size={16}/>}      color="var(--purple)"  />
            <MiniKPI label="Uptime"       value={`${site.uptime}%`} delta={site.uptime >= 99 ? 'excellent' : 'avg'} icon={<Activity size={16}/>}   color="var(--success)" />
            <MiniKPI label="Last Sync"    value={site.lastSync}   delta=""                                      icon={<Clock size={16}/>}          color="var(--text-secondary)" />
          </div>

          {/* Uptime bar */}
          <div className="site-panel__section">
            <div className="site-panel__section-title">Site Health</div>
            <div className="uptime-bar-wrap">
              <div className="uptime-label">Uptime {site.uptime}%</div>
              <div className="uptime-track">
                <div
                  className="uptime-fill"
                  style={{
                    width: `${site.uptime}%`,
                    background: site.uptime >= 99 ? 'var(--success)'
                                : site.uptime >= 95 ? 'var(--warning)' : 'var(--error)',
                  }}
                />
              </div>
              <div className="uptime-labels-row">
                <span>0%</span><span>50%</span><span>100%</span>
              </div>
            </div>

            <div className="compliance-row">
              <div className="compliance-label">Compliance Score</div>
              <div className="compliance-track">
                <div
                  className="compliance-fill"
                  style={{
                    width: `${site.compliance}%`,
                    background: site.compliance >= 90 ? 'var(--success)'
                                : site.compliance >= 80 ? 'var(--warning)' : 'var(--error)',
                  }}
                />
              </div>
              <span className="compliance-pct">{site.compliance}%</span>
            </div>
          </div>

          {/* Activity feed */}
          <div className="site-panel__section">
            <div className="site-panel__section-title">Recent Activity</div>
            <div className="activity-feed">
              {activity.map((a, i) => (
                <div key={i} className="activity-item">
                  <div className="activity-dot" style={{ background: ICON_CLR[a.type] }} />
                  <div className="activity-body">
                    <span className="activity-text">{a.text}</span>
                    <span className="activity-time"><Clock size={11} />{a.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Footer actions ── */}
        <div className="site-panel__footer">
          <button className="ds-btn ds-btn--secondary" style={{ flex:1 }}>
            <BarChart2 size={14} /> View Analytics
          </button>
          <button className="ds-btn ds-btn--primary" style={{ flex:1 }}>
            <ExternalLink size={14} /> Open Site
          </button>
        </div>
      </aside>
    </>
  )
}

function MiniKPI({ label, value, delta, icon, color }) {
  return (
    <div className="mini-kpi">
      <div className="mini-kpi__icon" style={{ color, background: `color-mix(in srgb, ${color} 12%, transparent)` }}>
        {icon}
      </div>
      <div className="mini-kpi__body">
        <div className="mini-kpi__value">{value}</div>
        <div className="mini-kpi__label">{label}</div>
        {delta && <div className="mini-kpi__delta">{delta}</div>}
      </div>
    </div>
  )
}
