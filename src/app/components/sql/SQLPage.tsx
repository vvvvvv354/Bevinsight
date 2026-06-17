import { useState } from 'react';
import { Copy, Play, Eye, CheckCircle, AlertCircle, Clock, Code2, Table, ChevronRight } from 'lucide-react';

interface SQLRecord {
  id: string;
  question: string;
  sql: string;
  explanation: string;
  executionMs: number;
  rowsReturned: number;
  status: 'valid' | 'blocked' | 'warning';
  timestamp: string;
  data: Record<string, string>[];
}

const records: SQLRecord[] = [
  {
    id: 'q1',
    question: 'Which promotion generated the highest revenue uplift this quarter?',
    sql: `SELECT\n  p.promotion_name,\n  p.promotion_type,\n  SUM(s.revenue) AS total_revenue,\n  COUNT(DISTINCT s.store_id) AS stores,\n  ROUND(\n    (SUM(s.revenue) / base.avg_rev - 1) * 100, 2\n  ) AS uplift_pct\nFROM sales s\nJOIN promotions p ON s.promotion_id = p.id\nCROSS JOIN (\n  SELECT AVG(daily_revenue) AS avg_rev\n  FROM baseline_revenue\n  WHERE date >= '2025-07-01'\n) base\nWHERE s.date BETWEEN '2025-10-01' AND '2025-12-31'\n  AND s.promotion_id IS NOT NULL\nGROUP BY p.promotion_name, p.promotion_type, base.avg_rev\nORDER BY uplift_pct DESC\nLIMIT 10;`,
    explanation: 'Joins sales to promotions table, calculates uplift vs. a pre-computed daily revenue baseline. Window over Q4 2025 (Oct–Dec). Groups by promotion name and type, orders by uplift percentage descending.',
    executionMs: 387, rowsReturned: 10, status: 'valid', timestamp: '2025-12-06 12:44:03',
    data: [
      { promotion: 'BOGO Beer', type: 'Volume', revenue: '$2.14M', stores: '847', uplift: '+24.3%' },
      { promotion: 'Summer Sale', type: 'Price', revenue: '$1.67M', stores: '623', uplift: '+18.7%' },
      { promotion: 'Loyalty Disc', type: 'Loyalty', revenue: '$1.24M', stores: '1,204', uplift: '+14.2%' },
    ],
  },
  {
    id: 'q2',
    question: 'Compare North vs South region sales performance.',
    sql: `SELECT\n  st.region,\n  SUM(s.revenue) AS total_revenue,\n  SUM(s.units_sold) AS total_units,\n  AVG(s.revenue / NULLIF(s.units_sold, 0)) AS avg_unit_value,\n  COUNT(DISTINCT s.store_id) AS active_stores\nFROM sales s\nJOIN stores st ON s.store_id = st.id\nWHERE st.region IN ('North', 'South')\n  AND s.date >= '2025-10-01'\nGROUP BY st.region\nORDER BY total_revenue DESC;`,
    explanation: 'Filters to North and South regions only using WHERE clause. Aggregates revenue, units, avg unit value, and store count. NULLIF prevents division-by-zero errors.',
    executionMs: 214, rowsReturned: 2, status: 'valid', timestamp: '2025-12-06 11:38:22',
    data: [
      { region: 'North', revenue: '$7.8M', units: '312K', avg_unit: '$24.99', stores: '423' },
      { region: 'South', revenue: '$6.4M', units: '248K', avg_unit: '$25.81', stores: '387' },
    ],
  },
  {
    id: 'q3',
    question: 'Show all inventory records without date filter',
    sql: `SELECT * FROM inventory\nJOIN products p ON inventory.product_id = p.id;`,
    explanation: 'Query blocked: Full table scan detected on inventory table (892K rows). No WHERE clause or date range provided. This would scan 892,341 rows and exceed the 10,000 row limit.',
    executionMs: 0, rowsReturned: 0, status: 'blocked', timestamp: '2025-12-06 10:22:14',
    data: [],
  },
  {
    id: 'q4',
    question: 'Which products are at risk of stockout this week?',
    sql: `SELECT\n  p.product_name,\n  p.category,\n  p.brand,\n  i.closing_stock,\n  i.avg_daily_sales,\n  ROUND(i.closing_stock / NULLIF(i.avg_daily_sales, 0), 1) AS days_of_stock,\n  i.stockout_flag\nFROM inventory i\nJOIN products p ON i.product_id = p.id\nWHERE i.date = CURRENT_DATE - INTERVAL '1 day'\n  AND (\n    i.stockout_flag = TRUE\n    OR i.closing_stock / NULLIF(i.avg_daily_sales, 0) < 7\n  )\nORDER BY days_of_stock ASC\nLIMIT 50;`,
    explanation: 'Identifies stockout risk by comparing closing stock against average daily sales. Flag products with less than 7 days of remaining inventory. Uses yesterday\'s inventory snapshot.',
    executionMs: 156, rowsReturned: 23, status: 'valid', timestamp: '2025-12-06 09:11:07',
    data: [
      { product: 'Johnnie Walker Red 750ml', category: 'Spirits', stock: '127', days_left: '1.8', flag: 'HIGH RISK' },
      { product: 'Hennessy VS 750ml', category: 'Spirits', stock: '89', days_left: '2.1', flag: 'HIGH RISK' },
      { product: 'Castle Lager 6-Pack', category: 'Beer', stock: '341', days_left: '4.9', flag: 'MEDIUM RISK' },
    ],
  },
];

export default function SQLPage() {
  const [selected, setSelected] = useState<SQLRecord>(records[0]);
  const [copied, setCopied] = useState(false);
  const [showData, setShowData] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(selected.sql);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const statusConfig = {
    valid: { icon: <CheckCircle size={12} />, color: '#4ade80', label: 'VALIDATED', bg: 'rgba(74,222,128,0.08)' },
    blocked: { icon: <AlertCircle size={12} />, color: '#f87171', label: 'BLOCKED', bg: 'rgba(248,113,113,0.08)' },
    warning: { icon: <Clock size={12} />, color: '#fbbf24', label: 'WARNING', bg: 'rgba(251,191,36,0.08)' },
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', height: '100%', fontFamily: 'Inter, sans-serif', background: '#0d0d0d' }}>
      {/* Left — query list */}
      <div style={{ borderRight: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
        <div style={{ padding: '16px 16px 12px', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
          <div style={{ color: '#555', fontSize: '10px', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Query History</div>
          <div style={{ color: '#333', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace', marginTop: '2px' }}>{records.length} queries</div>
        </div>

        <div style={{ flex: 1 }}>
          {records.map(r => {
            const sc = statusConfig[r.status];
            const isSelected = selected.id === r.id;
            return (
              <button key={r.id} onClick={() => { setSelected(r); setShowData(false); }} style={{
                width: '100%', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left',
                padding: '14px 16px', borderBottom: '1px solid rgba(255,255,255,0.03)',
                borderLeft: `2px solid ${isSelected ? sc.color : 'transparent'}`,
                background: isSelected ? '#1a1a1a' : 'transparent',
                transition: 'all 0.15s',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <span style={{ color: sc.color }}>{sc.icon}</span>
                  </div>
                  <span style={{ fontSize: '10px', color: '#333', fontFamily: 'JetBrains Mono, monospace' }}>{r.executionMs > 0 ? `${r.executionMs}ms` : '—'}</span>
                </div>
                <p style={{ color: isSelected ? '#ddd' : '#555', fontSize: '12px', lineHeight: 1.5, margin: '0 0 6px' }}>
                  {r.question.length > 60 ? r.question.slice(0, 60) + '…' : r.question}
                </p>
                <div style={{ fontSize: '10px', color: '#333', fontFamily: 'JetBrains Mono, monospace' }}>{r.timestamp.split(' ')[1]}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right — detail view */}
      <div style={{ display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
        {/* Query header */}
        <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px', marginBottom: '12px' }}>
            <p style={{ color: '#e0e0e0', fontSize: '15px', lineHeight: 1.5, fontWeight: 500, flex: 1 }}>
              {selected.question}
            </p>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              background: statusConfig[selected.status].bg,
              border: `1px solid ${statusConfig[selected.status].color}22`,
              padding: '5px 12px', borderRadius: '2px', flexShrink: 0,
            }}>
              <span style={{ color: statusConfig[selected.status].color }}>{statusConfig[selected.status].icon}</span>
              <span style={{ color: statusConfig[selected.status].color, fontSize: '10px', fontFamily: 'JetBrains Mono, monospace', fontWeight: 600, letterSpacing: '0.08em' }}>{statusConfig[selected.status].label}</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '20px' }}>
            {[
              ['Execution Time', selected.executionMs > 0 ? `${selected.executionMs}ms` : '—'],
              ['Rows Returned', selected.rowsReturned > 0 ? selected.rowsReturned.toString() : '—'],
              ['Timestamp', selected.timestamp],
            ].map(([label, val]) => (
              <div key={label}>
                <div style={{ fontSize: '10px', color: '#333', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '2px' }}>{label}</div>
                <div style={{ fontSize: '13px', color: '#888', fontFamily: 'JetBrains Mono, monospace' }}>{val}</div>
              </div>
            ))}
          </div>
        </div>

        {/* SQL Block */}
        <div style={{ margin: '20px 24px 0', background: '#080808', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '3px', overflow: 'hidden' }}>
          <div style={{ padding: '10px 16px', background: '#111', borderBottom: '1px solid rgba(255,255,255,0.04)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Code2 size={12} color="#444" />
              <span style={{ color: '#444', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Generated SQL</span>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={handleCopy} style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '5px 12px', background: copied ? '#1a2e1a' : '#1a1a1a', border: `1px solid ${copied ? '#4ade8044' : 'rgba(255,255,255,0.06)'}`, borderRadius: '2px', color: copied ? '#4ade80' : '#555', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace', cursor: 'pointer' }}>
                <Copy size={10} /> {copied ? 'Copied!' : 'Copy'}
              </button>
              <button style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '5px 12px', background: '#1a1a1a', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '2px', color: '#555', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace', cursor: 'pointer' }}>
                <Play size={10} /> Run Again
              </button>
            </div>
          </div>
          <pre style={{ margin: 0, padding: '20px', color: '#7dd3fc', fontSize: '12px', fontFamily: 'JetBrains Mono, monospace', lineHeight: 1.8, overflowX: 'auto' }}>
            {selected.sql}
          </pre>
        </div>

        {/* Explanation */}
        <div style={{ margin: '16px 24px 0', background: '#111', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '3px', padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
            <Eye size={12} color="#444" />
            <span style={{ color: '#444', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.06em', textTransform: 'uppercase' }}>SQL Explanation</span>
          </div>
          <p style={{ color: '#666', fontSize: '12px', lineHeight: 1.8, margin: 0, fontFamily: 'JetBrains Mono, monospace' }}>{selected.explanation}</p>
        </div>

        {/* Data table */}
        {selected.data.length > 0 && (
          <div style={{ margin: '16px 24px 24px', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
            <button onClick={() => setShowData(!showData)} style={{ width: '100%', padding: '12px 16px', background: '#111', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', textAlign: 'left' }}>
              <Table size={12} color="#444" />
              <span style={{ color: '#444', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Result Data — {selected.rowsReturned} rows</span>
              <div style={{ flex: 1 }} />
              <ChevronRight size={12} color="#333" style={{ transform: showData ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s' }} />
            </button>
            {showData && (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace' }}>
                  <thead>
                    <tr>
                      {Object.keys(selected.data[0]).map(col => (
                        <th key={col} style={{ padding: '10px 16px', textAlign: 'left', color: '#333', borderBottom: '1px solid rgba(255,255,255,0.04)', textTransform: 'uppercase', letterSpacing: '0.06em', fontSize: '10px', background: '#111' }}>{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {selected.data.map((row, i) => (
                      <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                        {Object.values(row).map((val, j) => (
                          <td key={j} style={{ padding: '10px 16px', color: '#666' }}>{val}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
