import { useState, useRef, useEffect } from 'react'
import {
  Search, SlidersHorizontal, Columns, Eye, Pencil,
  MoreVertical, ChevronLeft, ChevronRight, X, Check,
} from 'lucide-react'
import './DataTable.css'

export const ALL_ROWS = [
  { id:'S-001', name:'Alpha Industrial Complex',    region:'North America', type:'Manufacturing',  status:'operational', incidents:2,  workOrders:14, compliance:96, lastSync:'2m ago',  manager:'Sarah Chen',     assets:248, uptime:99.2 },
  { id:'S-002', name:'Beta Processing Facility',    region:'Europe',        type:'Processing',     status:'warning',     incidents:7,  workOrders:32, compliance:81, lastSync:'5m ago',  manager:'James Miller',   assets:186, uptime:94.7 },
  { id:'S-003', name:'Gamma Distribution Hub',      region:'Asia Pacific',  type:'Distribution',   status:'operational', incidents:0,  workOrders:8,  compliance:99, lastSync:'1m ago',  manager:'Priya Sharma',   assets:312, uptime:99.8 },
  { id:'S-004', name:'Delta Research Campus',       region:'North America', type:'Research',       status:'critical',    incidents:15, workOrders:61, compliance:72, lastSync:'12m ago', manager:'Tom Nguyen',     assets:94,  uptime:88.3 },
  { id:'S-005', name:'Epsilon Energy Station',      region:'Middle East',   type:'Energy',         status:'operational', incidents:1,  workOrders:5,  compliance:94, lastSync:'3m ago',  manager:'Fatima Al-Zahra',assets:423, uptime:98.6 },
  { id:'S-006', name:'Zeta Logistics Center',       region:'Europe',        type:'Logistics',      status:'maintenance', incidents:3,  workOrders:22, compliance:88, lastSync:'8m ago',  manager:'Erik Larsson',   assets:167, uptime:96.1 },
  { id:'S-007', name:'Eta Chemical Plant',          region:'Asia Pacific',  type:'Chemical',       status:'warning',     incidents:5,  workOrders:18, compliance:79, lastSync:'6m ago',  manager:'Li Wei',         assets:201, uptime:92.4 },
  { id:'S-008', name:'Theta Mining Complex',        region:'North America', type:'Manufacturing',  status:'operational', incidents:0,  workOrders:11, compliance:97, lastSync:'4m ago',  manager:'Carlos Rivera',  assets:389, uptime:99.5 },
  { id:'S-009', name:'Iota Data Center',            region:'Europe',        type:'Research',       status:'operational', incidents:1,  workOrders:7,  compliance:98, lastSync:'2m ago',  manager:'Astrid Hansen',  assets:142, uptime:99.9 },
  { id:'S-010', name:'Kappa Refinery',              region:'Middle East',   type:'Processing',     status:'warning',     incidents:9,  workOrders:41, compliance:76, lastSync:'15m ago', manager:'Omar Hassan',    assets:278, uptime:91.2 },
]

const REGIONS  = ['North America','Europe','Asia Pacific','Middle East']
const TYPES    = ['Manufacturing','Processing','Distribution','Research','Energy','Logistics','Chemical']
const STATUSES = ['operational','warning','critical','maintenance']

const STATUS_MAP = {
  operational: { label:'Operational', type:'success' },
  warning:     { label:'Warning',     type:'warning' },
  critical:    { label:'Critical',    type:'error'   },
  maintenance: { label:'Maintenance', type:'gray'    },
}

export default function DataTable({ onViewSite }) {
  const [search,   setSearch]   = useState('')
  const [page,     setPage]     = useState(1)
  const [showFilter, setShowFilter] = useState(false)
  const [filters,  setFilters]  = useState({ regions: [], types: [], statuses: [] })
  const [pendingFilters, setPendingFilters] = useState({ regions: [], types: [], statuses: [] })
  const [activeRowId, setActiveRowId] = useState(null)

  const filterRef = useRef(null)
  const PER_PAGE  = 7

  /* close filter on outside click */
  useEffect(() => {
    function h(e) {
      if (filterRef.current && !filterRef.current.contains(e.target)) setShowFilter(false)
    }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  /* open filter panel → sync pending state */
  function openFilter() {
    setPendingFilters(filters)
    setShowFilter(true)
  }

  function togglePending(category, value) {
    setPendingFilters(prev => {
      const arr = prev[category]
      return {
        ...prev,
        [category]: arr.includes(value) ? arr.filter(v => v !== value) : [...arr, value],
      }
    })
  }

  function applyFilters() {
    setFilters(pendingFilters)
    setPage(1)
    setShowFilter(false)
  }

  function clearFilters() {
    const empty = { regions: [], types: [], statuses: [] }
    setPendingFilters(empty)
    setFilters(empty)
    setPage(1)
    setShowFilter(false)
  }

  /* filtered rows */
  const filtered = ALL_ROWS.filter(r => {
    const q = search.toLowerCase()
    const matchSearch = !q || r.name.toLowerCase().includes(q) || r.id.toLowerCase().includes(q)
      || r.region.toLowerCase().includes(q) || r.type.toLowerCase().includes(q)
    const matchRegion = !filters.regions.length  || filters.regions.includes(r.region)
    const matchType   = !filters.types.length    || filters.types.includes(r.type)
    const matchStatus = !filters.statuses.length || filters.statuses.includes(r.status)
    return matchSearch && matchRegion && matchType && matchStatus
  })

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const pageRows   = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const activeFilterCount = filters.regions.length + filters.types.length + filters.statuses.length

  return (
    <div className="section-card table-section">
      {/* ── Toolbar ── */}
      <div className="section-header">
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <span className="section-title">Live Operations</span>
          <span className="sites-pill">{filtered.length} sites</span>
        </div>
        <div className="table-toolbar">
          {/* Search */}
          <div className="table-search">
            <Search size={14} color="var(--text-tertiary)" style={{ flexShrink:0 }} />
            <input
              type="text"
              placeholder="Search sites, ID, region…"
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1) }}
            />
            {search && (
              <button className="table-search__clear" onClick={() => { setSearch(''); setPage(1) }}>
                <X size={12} />
              </button>
            )}
          </div>

          {/* Filter */}
          <div className="filter-anchor" ref={filterRef}>
            <button
              className={`ds-btn ds-btn--secondary${showFilter ? ' btn--active' : ''}`}
              onClick={showFilter ? () => setShowFilter(false) : openFilter}
            >
              <SlidersHorizontal size={14} />
              Filters
              {activeFilterCount > 0 && (
                <span className="filter-count">{activeFilterCount}</span>
              )}
            </button>

            {showFilter && (
              <div className="filter-panel">
                <div className="filter-panel__head">
                  <span className="filter-panel__title">Filter Sites</span>
                  <button className="filter-panel__close" onClick={() => setShowFilter(false)}>
                    <X size={14} />
                  </button>
                </div>

                <FilterGroup
                  label="Region" options={REGIONS}
                  selected={pendingFilters.regions}
                  onToggle={v => togglePending('regions', v)}
                />
                <FilterGroup
                  label="Type" options={TYPES}
                  selected={pendingFilters.types}
                  onToggle={v => togglePending('types', v)}
                />
                <FilterGroup
                  label="Status"
                  options={STATUSES}
                  labels={{ operational:'Operational', warning:'Warning', critical:'Critical', maintenance:'Maintenance' }}
                  selected={pendingFilters.statuses}
                  onToggle={v => togglePending('statuses', v)}
                />

                <div className="filter-panel__footer">
                  <button className="ds-btn ds-btn--ghost" onClick={clearFilters}>Clear all</button>
                  <button className="ds-btn ds-btn--primary" onClick={applyFilters}>Apply filters</button>
                </div>
              </div>
            )}
          </div>

          <button className="ds-btn ds-btn--secondary">
            <Columns size={14} /> Columns
          </button>
        </div>
      </div>

      {/* ── Table ── */}
      <div className="table-wrap">
        <table className="ds-table">
          <thead>
            <tr>
              <th>Site ID</th>
              <th>Site Name</th>
              <th>Region</th>
              <th>Type</th>
              <th>Status</th>
              <th>Incidents</th>
              <th>Work Orders</th>
              <th>Compliance</th>
              <th>Last Sync</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pageRows.length === 0 && (
              <tr>
                <td colSpan={10} className="table-empty">
                  <Search size={28} color="var(--text-tertiary)" />
                  <p>No sites match your search or filters.</p>
                  <button className="ds-btn ds-btn--secondary" onClick={() => { setSearch(''); clearFilters() }}>
                    Clear all
                  </button>
                </td>
              </tr>
            )}
            {pageRows.map(row => {
              const s = STATUS_MAP[row.status]
              const isActive = activeRowId === row.id
              return (
                <tr
                  key={row.id}
                  className={isActive ? 'row--active' : ''}
                  onClick={() => setActiveRowId(isActive ? null : row.id)}
                >
                  <td><span className="site-id">{row.id}</span></td>
                  <td><span className="site-name">{row.name}</span></td>
                  <td><span className="text-sm">{row.region}</span></td>
                  <td><span className="type-chip">{row.type}</span></td>
                  <td><span className={`badge badge--${s.type}`}>{s.label}</span></td>
                  <td>
                    <span className={
                      row.incidents > 5 ? 'val-error' :
                      row.incidents > 0 ? 'val-warning' : 'val-success'
                    }>{row.incidents}</span>
                  </td>
                  <td><span className="text-sm">{row.workOrders}</span></td>
                  <td>
                    <div className="compliance-cell">
                      <div className="compliance-bar">
                        <div
                          className="compliance-bar__fill"
                          style={{
                            width: `${row.compliance}%`,
                            background: row.compliance >= 90 ? 'var(--success)'
                                       : row.compliance >= 80 ? 'var(--warning)' : 'var(--error)',
                          }}
                        />
                      </div>
                      <span className="compliance-val">{row.compliance}%</span>
                    </div>
                  </td>
                  <td><span className="sync-time">{row.lastSync}</span></td>
                  <td>
                    <div className="row-actions" onClick={e => e.stopPropagation()}>
                      <button
                        className="ds-btn ds-btn--icon action-btn"
                        title="View details"
                        onClick={() => onViewSite(row)}
                      >
                        <Eye size={14} />
                      </button>
                      <button className="ds-btn ds-btn--icon action-btn" title="Edit">
                        <Pencil size={14} />
                      </button>
                      <button className="ds-btn ds-btn--icon action-btn" title="More">
                        <MoreVertical size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* ── Pagination ── */}
      <div className="pagination">
        <span className="pagination__info">
          Showing {filtered.length === 0 ? 0 : (page - 1) * PER_PAGE + 1}–{Math.min(page * PER_PAGE, filtered.length)} of {filtered.length} sites
        </span>

        <div className="pagination__controls">
          <button className="page-btn" disabled={page === 1} onClick={() => setPage(p => p - 1)}>
            <ChevronLeft size={14} />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <button
              key={p}
              className={`page-btn${page === p ? ' page-btn--active' : ''}`}
              onClick={() => setPage(p)}
            >{p}</button>
          ))}
          <button className="page-btn" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>
            <ChevronRight size={14} />
          </button>
        </div>

        <div className="pagination__right">
          <span className="pagination__info">Rows per page:</span>
          <select className="ds-select" style={{ padding:'4px 24px 4px 8px' }}>
            <option>7</option><option>10</option><option>20</option>
          </select>
        </div>
      </div>
    </div>
  )
}

/* ── Filter group sub-component ── */
function FilterGroup({ label, options, labels = {}, selected, onToggle }) {
  return (
    <div className="filter-group">
      <div className="filter-group__label">{label}</div>
      <div className="filter-group__options">
        {options.map(opt => {
          const checked = selected.includes(opt)
          return (
            <button
              key={opt}
              className={`filter-chip${checked ? ' filter-chip--active' : ''}`}
              onClick={() => onToggle(opt)}
            >
              <span className="filter-chip__check">
                {checked && <Check size={10} strokeWidth={3} />}
              </span>
              {labels[opt] || opt}
            </button>
          )
        })}
      </div>
    </div>
  )
}
