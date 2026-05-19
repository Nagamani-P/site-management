import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import './KPICards.css'

const KPIS = [
  { title:'Total Sites',       value:'142',    delta:'+3',    dir:'up',      trendColor:'success', badge:'Normal',   badgeType:'success', bars:[40,55,48,60,52,65,70,68,75,80,72,85], accentColor:'#3264fa' },
  { title:'Active Incidents',  value:'27',     delta:'+8',    dir:'up',      trendColor:'error',   badge:'Elevated', badgeType:'error',   bars:[20,18,25,22,28,24,30,27,32,29,27,27], accentColor:'#bf1f2d' },
  { title:'Open Work Orders',  value:'384',    delta:'-12',   dir:'down',    trendColor:'success', badge:'Normal',   badgeType:'success', bars:[400,395,410,405,398,392,388,390,385,382,386,384], accentColor:'#0a7340' },
  { title:'Compliance Score',  value:'87.4%',  delta:'-1.2%', dir:'down',    trendColor:'warning', badge:'At Risk',  badgeType:'warning', bars:[90,89,91,88,89,88,87,88,87,88,87,87], accentColor:'#a86b04' },
  { title:'Asset Utilization', value:'73.8%',  delta:'+2.1%', dir:'up',      trendColor:'success', badge:'Optimal',  badgeType:'success', bars:[65,68,70,69,71,72,70,73,72,74,73,74], accentColor:'#0a7340' },
  { title:'Energy Index',      value:'4,821',  delta:'+156',  dir:'up',      trendColor:'warning', badge:'Above Avg',badgeType:'warning', bars:[4500,4600,4650,4700,4680,4750,4780,4800,4790,4810,4820,4821], accentColor:'#a86b04' },
]

export default function KPICards() {
  return (
    <div className="kpi-grid">
      {KPIS.map(kpi => <KPICard key={kpi.title} {...kpi} />)}
    </div>
  )
}

function KPICard({ title, value, delta, dir, trendColor, badge, badgeType, bars, accentColor }) {
  const max = Math.max(...bars)
  const min = Math.min(...bars)
  const range = max - min || 1

  const TrendIcon = dir === 'up' ? TrendingUp : dir === 'down' ? TrendingDown : Minus

  return (
    <div className="kpi-card">
      <div className="kpi-card__accent" style={{ background: accentColor }} />
      <div className="kpi-card__body">
        <div className="kpi-card__top">
          <span className="kpi-card__title">{title}</span>
          <span className={`badge badge--${badgeType}`}>{badge}</span>
        </div>

        <div className="kpi-card__value">{value}</div>

        <div className="kpi-card__bottom">
          <span className={`kpi-delta kpi-delta--${trendColor}`}>
            <TrendIcon size={12} strokeWidth={2.5} />
            {delta}
          </span>
          <span className="kpi-delta__label">vs last period</span>
        </div>

        <div className="kpi-sparkline">
          {bars.map((v, i) => (
            <div
              key={i}
              className="kpi-sparkline__bar"
              style={{
                height: `${((v - min) / range) * 24 + 4}px`,
                background: i === bars.length - 1 ? accentColor : `${accentColor}55`,
                animationDelay: `${i * 30}ms`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
