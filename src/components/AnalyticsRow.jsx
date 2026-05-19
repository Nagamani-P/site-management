import './AnalyticsRow.css'

const BAR_DATA = [
  { month:'Jan', healthy:110, warning:20, critical:12 },
  { month:'Feb', healthy:108, warning:22, critical:12 },
  { month:'Mar', healthy:105, warning:25, critical:12 },
  { month:'Apr', healthy:112, warning:18, critical:12 },
  { month:'May', healthy:115, warning:15, critical:12 },
  { month:'Jun', healthy:108, warning:21, critical:13 },
  { month:'Jul', healthy:100, warning:28, critical:14 },
  { month:'Aug', healthy:106, warning:24, critical:12 },
  { month:'Sep', healthy:111, warning:19, critical:12 },
  { month:'Oct', healthy:109, warning:22, critical:11 },
  { month:'Nov', healthy:107, warning:23, critical:12 },
  { month:'Dec', healthy:110, warning:20, critical:12 },
]

const DAYS = ['S','M','T','W','T','F','S']
const WEEKS = 5

// deterministic heatmap
function makeHeatmap() {
  const seed = [3,8,2,12,5,1,0, 7,14,4,9,2,6,1, 0,3,11,6,8,2,4, 5,9,1,3,10,7,2, 2,4,6,1,8,3,0]
  return seed.slice(0, WEEKS * 7)
}
const HEATMAP = makeHeatmap()

function Ring({ pct, color, label, sublabel }) {
  const r = 28, circ = 2 * Math.PI * r
  const dash = (pct / 100) * circ
  return (
    <div className="ring-item">
      <svg width="72" height="72" viewBox="0 0 72 72">
        <circle cx="36" cy="36" r={r} stroke="var(--border)" strokeWidth="7" fill="none"/>
        <circle
          cx="36" cy="36" r={r} stroke={color} strokeWidth="7" fill="none"
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
          transform="rotate(-90 36 36)"
          style={{ transition: 'stroke-dasharray .8s cubic-bezier(.34,1.56,.64,1)' }}
        />
        <text x="36" y="40" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text-primary)">{pct}%</text>
      </svg>
      <div>
        <div className="ring-label">{label}</div>
        <div className="ring-sub">{sublabel}</div>
      </div>
    </div>
  )
}

export default function AnalyticsRow() {
  const maxTotal = Math.max(...BAR_DATA.map(d => d.healthy + d.warning + d.critical))

  return (
    <div className="analytics-row">
      {/* ── 1. Site Health ── */}
      <div className="section-card analytics-card">
        <div className="section-header">
          <div>
            <div className="section-title">Site Health Distribution</div>
            <div className="section-meta">Last 12 months</div>
          </div>
        </div>
        <div className="chart-body">
          <div className="bar-chart">
            {BAR_DATA.map(d => {
              const total = d.healthy + d.warning + d.critical
              const barH = (total / maxTotal) * 100
              return (
                <div key={d.month} className="bar-col">
                  <div className="bar-stack" style={{ height: `${barH}%` }}>
                    <div className="bar-seg bar-seg--critical" style={{ flex: d.critical }} />
                    <div className="bar-seg bar-seg--warning"  style={{ flex: d.warning  }} />
                    <div className="bar-seg bar-seg--healthy"  style={{ flex: d.healthy  }} />
                  </div>
                  <div className="bar-label">{d.month}</div>
                </div>
              )
            })}
          </div>
          <div className="chart-legend">
            {[['var(--success)','Healthy'],['var(--warning)','Warning'],['var(--error)','Critical']].map(([c,l]) => (
              <span key={l} className="legend-item">
                <span className="legend-dot" style={{ background:c }} />{l}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── 2. Incident Heatmap ── */}
      <div className="section-card analytics-card">
        <div className="section-header">
          <div>
            <div className="section-title">Incident Heatmap</div>
            <div className="section-meta">Past 5 weeks</div>
          </div>
        </div>
        <div className="heatmap-body">
          <div className="heatmap-labels">
            {DAYS.map((d,i) => <span key={i} className="heatmap-day">{d}</span>)}
          </div>
          <div className="heatmap-grid">
            {Array.from({ length: WEEKS }).map((_,w) =>
              Array.from({ length: 7 }).map((__,d) => {
                const val = HEATMAP[w * 7 + d]
                const alpha = val === 0 ? 0.05 : (val / 14) * 0.8 + 0.1
                return (
                  <div
                    key={`${w}-${d}`}
                    className="heatmap-cell"
                    style={{ background: `rgba(191,31,45,${alpha})` }}
                    title={`${val} incidents`}
                  />
                )
              })
            )}
          </div>
          <div className="heatmap-scale">
            <span className="scale-label">Low</span>
            {[0.08,0.25,0.45,0.65,0.85].map((a,i) => (
              <div key={i} className="heatmap-swatch" style={{ background:`rgba(191,31,45,${a})` }} />
            ))}
            <span className="scale-label">High</span>
          </div>
        </div>
      </div>

      {/* ── 3. Operations Overview ── */}
      <div className="section-card analytics-card">
        <div className="section-header">
          <div>
            <div className="section-title">Operations Overview</div>
            <div className="section-meta">Current period</div>
          </div>
        </div>
        <div className="rings-body">
          <Ring pct={68} color="var(--brand)"   label="Work Orders"  sublabel="268 / 384 closed" />
          <Ring pct={94} color="var(--success)" label="Uptime"       sublabel="Site availability" />
          <Ring pct={87} color="var(--warning)" label="SLA Met"      sublabel="Response targets"  />
        </div>
      </div>
    </div>
  )
}
