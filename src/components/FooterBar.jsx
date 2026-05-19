import { CheckCircle2, AlertTriangle, Wifi, Clock, Users } from 'lucide-react'
import './FooterBar.css'

const STATUS_ITEMS = [
  { label:'System Health', value:'Operational',      type:'success', Icon:CheckCircle2 },
  { label:'API Status',    value:'All Systems Go',   type:'success', Icon:CheckCircle2 },
  { label:'Sensors',       value:'1,284/1,296 Online',type:'warning',Icon:Wifi         },
  { label:'Last Sync',     value:'2 min ago',        type:'gray',   Icon:Clock        },
]

export default function FooterBar() {
  return (
    <footer className="footer-bar">
      <div className="footer-bar__left">
        {STATUS_ITEMS.map((item, i) => (
          <div key={item.label} className="footer-status-item">
            <item.Icon
              size={13}
              style={{ color: item.type === 'success' ? 'var(--success)' : item.type === 'warning' ? 'var(--warning)' : 'var(--text-tertiary)' }}
            />
            <span className="footer-label">{item.label}:</span>
            <span className={`footer-value footer-value--${item.type}`}>{item.value}</span>
            {i < STATUS_ITEMS.length - 1 && <span className="footer-sep" />}
          </div>
        ))}
      </div>

      <div className="footer-bar__right">
        <div className="active-users-pill">
          <Users size={12} />
          24 Active Users
        </div>
        <span className="badge badge--error" style={{ fontWeight:700, letterSpacing:'.08em', fontSize:11 }}>
          PRODUCTION
        </span>
        <span className="footer-version">v4.2.3</span>
      </div>
    </footer>
  )
}
