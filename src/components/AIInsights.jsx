import { AlertTriangle, Shield, Zap, Users } from 'lucide-react'
import './AIInsights.css'

const INSIGHTS = [
  {
    title: 'Predicted Asset Failure', subtitle: '3 high-risk assets identified',
    value: '87%', valueLabel: 'Risk Score', delta: '+12%', type: 'error',
    accentColor: '#bf1f2d', Icon: AlertTriangle,
  },
  {
    title: 'Compliance Risk Score', subtitle: '5 regulations need review',
    value: 'Medium', valueLabel: 'Risk Level', delta: '→ 0%', type: 'warning',
    accentColor: '#a86b04', Icon: Shield,
  },
  {
    title: 'Energy Optimization', subtitle: 'Potential savings identified',
    value: '$12,400', valueLabel: 'Monthly Savings', delta: '↓ 8%', type: 'success',
    accentColor: '#0a7340', Icon: Zap,
  },
  {
    title: 'Workforce Reallocation', subtitle: 'AI-suggested optimization',
    value: '14 Staff', valueLabel: 'Reallocation', delta: '+5%', type: 'purple',
    accentColor: '#6c3fc4', Icon: Users,
  },
]

export default function AIInsights() {
  return (
    <div className="ai-row">
      <div className="ai-row__header">
        <span className="section-title">AI Insights</span>
        <span className="ai-live-badge">
          <span className="ai-pulse" />
          Live Analysis
        </span>
      </div>
      <div className="ai-grid">
        {INSIGHTS.map(ins => <InsightCard key={ins.title} {...ins} />)}
      </div>
    </div>
  )
}

function InsightCard({ title, subtitle, value, valueLabel, delta, type, accentColor, Icon }) {
  return (
    <div className="insight-card">
      <div className="insight-card__accent" style={{ background: accentColor }} />
      <div className="insight-card__body">
        <div className="insight-card__icon-row">
          <div className="insight-icon" style={{ background:`color-mix(in srgb, ${accentColor} 12%, transparent)`, color:accentColor }}>
            <Icon size={18} strokeWidth={2} />
          </div>
          <span className={`badge badge--${type}`}>{delta}</span>
        </div>
        <div className="insight-card__value">{value}</div>
        <div className="insight-card__value-label">{valueLabel}</div>
        <div className="insight-card__title">{title}</div>
        <div className="insight-card__sub">{subtitle}</div>
      </div>
    </div>
  )
}
