import { useState } from 'react';
import { Upload, Search, Filter, ChevronUp, ChevronDown, AlertCircle, CheckCircle, Clock, Database, FileSpreadsheet, Eye } from 'lucide-react';

interface Dataset {
  id: string;
  name: string;
  type: 'Product Master' | 'Store Master' | 'Sales & Promotions' | 'Inventory';
  rows: number;
  cols: number;
  size: string;
  status: 'active' | 'processing' | 'error';
  completeness: number;
  uploaded: string;
  missing: number;
  duplicates: number;
}

const datasets: Dataset[] = [
  { id: '1', name: 'products_master_dec2025.csv', type: 'Product Master', rows: 2847, cols: 12, size: '1.2 MB', status: 'active', completeness: 98.3, uploaded: '2025-12-01', missing: 48, duplicates: 0 },
  { id: '2', name: 'stores_master_v4.xlsx', type: 'Store Master', rows: 1204, cols: 9, size: '0.8 MB', status: 'active', completeness: 100, uploaded: '2025-11-28', missing: 0, duplicates: 0 },
  { id: '3', name: 'sales_promotions_q4.csv', type: 'Sales & Promotions', rows: 4823109, cols: 18, size: '487 MB', status: 'active', completeness: 96.7, uploaded: '2025-12-05', missing: 159562, duplicates: 2341 },
  { id: '4', name: 'inventory_dec2025.csv', type: 'Inventory', rows: 892341, cols: 14, size: '94 MB', status: 'processing', completeness: 94.1, uploaded: '2025-12-06', missing: 52651, duplicates: 1024 },
  { id: '5', name: 'sales_promotions_q3.csv', type: 'Sales & Promotions', rows: 4521088, cols: 18, size: '461 MB', status: 'active', completeness: 99.1, uploaded: '2025-10-01', missing: 40690, duplicates: 887 },
];

const previewData = [
  { product_id: 'BEV-001', product_name: 'Castle Lager 6-Pack', brand: 'Castle', category: 'Beer', price: '$12.99', sku: 'CL-6PK-330' },
  { product_id: 'BEV-002', product_name: 'Johnnie Walker Red', brand: 'Diageo', category: 'Spirits', price: '$28.50', sku: 'JW-RED-750' },
  { product_id: 'BEV-003', product_name: 'Nederburg Cab Sauv', brand: 'Nederburg', category: 'Wine', price: '$18.75', sku: 'ND-CS-750' },
  { product_id: 'BEV-004', product_name: 'Savanna Dry 6-Pack', brand: 'Savanna', category: 'RTD', price: '$14.20', sku: 'SV-DRY-6PK' },
  { product_id: 'BEV-005', product_name: 'Aquelle Still 1.5L', brand: 'Aquelle', category: 'Water', price: '$1.99', sku: 'AQ-ST-1500' },
];

const sortIcon = (col: string, sort: {col:string,dir:'asc'|'desc'}) =>
  sort.col === col ? (sort.dir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />) : null;

export default function DatasetsPage() {
  const [activeDataset, setActiveDataset] = useState<Dataset | null>(null);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<{col:string,dir:'asc'|'desc'}>({ col: 'name', dir: 'asc' });
  const [dragOver, setDragOver] = useState(false);
  const [tab, setTab] = useState<'datasets' | 'quality'>('datasets');

  const handleSort = (col: string) => {
    setSort(prev => ({ col, dir: prev.col === col && prev.dir === 'asc' ? 'desc' : 'asc' }));
  };

  const filtered = datasets.filter(d => d.name.toLowerCase().includes(search.toLowerCase()) || d.type.toLowerCase().includes(search.toLowerCase()));

  const statusBadge = (status: Dataset['status']) => {
    const config = {
      active: { color: '#0a0a0a', bg: '#e8e8e8', icon: <CheckCircle size={10} /> },
      processing: { color: '#555', bg: '#f0f0f0', icon: <Clock size={10} /> },
      error: { color: '#fff', bg: '#333', icon: <AlertCircle size={10} /> },
    }[status];
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '5px', background: config.bg, color: config.color, padding: '3px 9px', borderRadius: '2px', fontSize: '10px', fontFamily: 'JetBrains Mono, monospace', fontWeight: 600, letterSpacing: '0.06em' }}>
        {config.icon} {status.toUpperCase()}
      </div>
    );
  };

  return (
    <div style={{ padding: '28px 32px', fontFamily: 'Inter, sans-serif', background: '#ffffff', minHeight: '100%' }}>
      {/* Header — archival style with ruled lines */}
      <div style={{ borderBottom: '2px solid #0a0a0a', paddingBottom: '16px', marginBottom: '28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div style={{ fontSize: '10px', color: '#888', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '6px' }}>Module 04 — Dataset Management</div>
            <h1 style={{ fontSize: '26px', fontWeight: 700, color: '#0a0a0a', letterSpacing: '-0.02em', fontFamily: 'Inter, sans-serif' }}>FMCG Datasets</h1>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            {['datasets', 'quality'].map(t => (
              <button key={t} onClick={() => setTab(t as typeof tab)} style={{
                padding: '7px 16px', background: tab === t ? '#0a0a0a' : 'transparent',
                color: tab === t ? '#fff' : '#666', border: '1px solid rgba(0,0,0,0.12)',
                borderRadius: '2px', fontSize: '12px', fontFamily: 'JetBrains Mono, monospace',
                cursor: 'pointer', letterSpacing: '0.04em', textTransform: 'uppercase',
              }}>
                {t === 'datasets' ? 'Datasets' : 'Data Quality'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {tab === 'datasets' ? (
        <div style={{ display: 'grid', gridTemplateColumns: activeDataset ? '1fr 400px' : '1fr', gap: '24px' }}>
          <div>
            {/* Upload zone */}
            <div
              onDragOver={e => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={e => { e.preventDefault(); setDragOver(false); }}
              style={{
                border: `2px dashed ${dragOver ? '#0a0a0a' : 'rgba(0,0,0,0.12)'}`,
                borderRadius: '3px',
                padding: '28px',
                textAlign: 'center',
                marginBottom: '20px',
                background: dragOver ? '#f5f5f5' : 'transparent',
                transition: 'all 0.2s',
                cursor: 'pointer',
              }}
            >
              <Upload size={24} color="#bbb" strokeWidth={1.5} style={{ marginBottom: '10px' }} />
              <div style={{ color: '#333', fontSize: '13px', fontWeight: 500, marginBottom: '4px' }}>Drag & drop your dataset here</div>
              <div style={{ color: '#888', fontSize: '12px', marginBottom: '14px' }}>Supports CSV, XLSX — Product Master, Store Master, Sales & Promotions, Inventory</div>
              <button style={{ padding: '8px 20px', background: '#0a0a0a', color: '#fff', border: 'none', borderRadius: '3px', fontSize: '12px', fontWeight: 500, cursor: 'pointer' }}>
                Browse Files
              </button>
            </div>

            {/* Search & filter bar */}
            <div style={{ display: 'flex', gap: '10px', marginBottom: '14px', alignItems: 'center' }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <Search size={13} color="#bbb" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="Search datasets..."
                  style={{ width: '100%', padding: '8px 12px 8px 34px', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '3px', fontSize: '13px', fontFamily: 'Inter, sans-serif', outline: 'none', boxSizing: 'border-box', background: '#fafafa' }}
                />
              </div>
              <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 14px', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '3px', background: '#fff', fontSize: '12px', cursor: 'pointer', color: '#555' }}>
                <Filter size={12} /> Filter
              </button>
            </div>

            {/* Table — archival numbered style */}
            <div style={{ border: '1px solid rgba(0,0,0,0.08)', borderRadius: '3px', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', fontFamily: 'Inter, sans-serif' }}>
                <thead>
                  <tr style={{ background: '#0a0a0a' }}>
                    {[['#', '32px'], ['Dataset', ''], ['Type', '160px'], ['Rows', '90px'], ['Size', '80px'], ['Completeness', '120px'], ['Status', '100px'], ['', '60px']].map(([col, w]) => (
                      <th key={col} onClick={() => col && col !== '#' && col !== '' ? handleSort(col.toLowerCase()) : undefined}
                        style={{ padding: '10px 14px', textAlign: 'left', color: '#666', fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600, cursor: 'pointer', width: w || 'auto', whiteSpace: 'nowrap' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>{col}{sortIcon(col.toLowerCase(), sort)}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((d, i) => (
                    <tr key={d.id} style={{ borderBottom: '1px solid rgba(0,0,0,0.05)', background: activeDataset?.id === d.id ? '#f8f8f8' : 'transparent', cursor: 'pointer' }} onClick={() => setActiveDataset(activeDataset?.id === d.id ? null : d)}>
                      <td style={{ padding: '12px 14px', color: '#bbb', fontFamily: 'JetBrains Mono, monospace', fontSize: '11px' }}>{String(i + 1).padStart(2, '0')}</td>
                      <td style={{ padding: '12px 14px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <FileSpreadsheet size={13} color="#888" strokeWidth={1.5} />
                          <span style={{ color: '#0a0a0a', fontWeight: 500 }}>{d.name}</span>
                        </div>
                        <div style={{ color: '#bbb', fontSize: '10px', paddingLeft: '21px', fontFamily: 'JetBrains Mono, monospace', marginTop: '2px' }}>{d.uploaded}</div>
                      </td>
                      <td style={{ padding: '12px 14px', color: '#555', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace' }}>{d.type}</td>
                      <td style={{ padding: '12px 14px', color: '#333', fontFamily: 'JetBrains Mono, monospace', fontSize: '11px' }}>{d.rows.toLocaleString()}</td>
                      <td style={{ padding: '12px 14px', color: '#888', fontFamily: 'JetBrains Mono, monospace', fontSize: '11px' }}>{d.size}</td>
                      <td style={{ padding: '12px 14px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div style={{ flex: 1, height: '4px', background: '#f0f0f0', borderRadius: '2px', overflow: 'hidden' }}>
                            <div style={{ height: '100%', width: `${d.completeness}%`, background: d.completeness >= 98 ? '#0a0a0a' : d.completeness >= 95 ? '#555' : '#9e9e9e' }} />
                          </div>
                          <span style={{ fontSize: '11px', color: '#555', fontFamily: 'JetBrains Mono, monospace', width: '38px', textAlign: 'right' }}>{d.completeness}%</span>
                        </div>
                      </td>
                      <td style={{ padding: '12px 14px' }}>{statusBadge(d.status)}</td>
                      <td style={{ padding: '12px 14px' }}>
                        <button onClick={e => { e.stopPropagation(); setActiveDataset(d); }} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}>
                          <Eye size={13} color="#888" strokeWidth={1.8} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Preview panel */}
          {activeDataset && (
            <div style={{ border: '1px solid rgba(0,0,0,0.08)', borderRadius: '3px', overflow: 'hidden', alignSelf: 'start' }}>
              <div style={{ background: '#0a0a0a', padding: '14px 18px' }}>
                <div style={{ color: '#666', fontSize: '10px', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.1em', marginBottom: '4px' }}>DATASET PREVIEW</div>
                <div style={{ color: '#fff', fontSize: '13px', fontWeight: 600 }}>{activeDataset.name}</div>
              </div>
              <div style={{ padding: '16px 18px', background: '#fafafa', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  {[['Rows', activeDataset.rows.toLocaleString()], ['Columns', activeDataset.cols], ['Size', activeDataset.size], ['Missing', activeDataset.missing.toLocaleString()], ['Duplicates', activeDataset.duplicates.toLocaleString()], ['Completeness', `${activeDataset.completeness}%`]].map(([k, v]) => (
                    <div key={k}>
                      <div style={{ fontSize: '10px', color: '#bbb', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '3px' }}>{k}</div>
                      <div style={{ fontSize: '14px', fontWeight: 700, color: '#0a0a0a', fontFamily: 'JetBrains Mono, monospace' }}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace' }}>
                  <thead>
                    <tr style={{ background: '#f5f5f5' }}>
                      {Object.keys(previewData[0]).map(k => (
                        <th key={k} style={{ padding: '8px 12px', textAlign: 'left', color: '#888', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: '1px solid rgba(0,0,0,0.06)', whiteSpace: 'nowrap' }}>{k}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {previewData.map((row, i) => (
                      <tr key={i} style={{ borderBottom: '1px solid rgba(0,0,0,0.04)' }}>
                        {Object.values(row).map((v, j) => (
                          <td key={j} style={{ padding: '8px 12px', color: '#555', whiteSpace: 'nowrap' }}>{v}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Data Quality Dashboard */
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', background: 'rgba(0,0,0,0.08)', border: '1px solid rgba(0,0,0,0.08)', marginBottom: '24px' }}>
            {[
              { label: 'Missing Values', value: '212,951', sub: 'across all datasets', icon: AlertCircle },
              { label: 'Duplicate Rows', value: '4,252', sub: 'flagged for review', icon: Database },
              { label: 'Invalid Records', value: '891', sub: 'schema violations', icon: AlertCircle },
              { label: 'Data Completeness', value: '97.2%', sub: 'overall score', icon: CheckCircle },
            ].map(({ label, value, sub, icon: Icon }) => (
              <div key={label} style={{ background: '#fff', padding: '24px 20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <span style={{ fontSize: '10px', color: '#888', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{label}</span>
                  <Icon size={14} color="#bbb" strokeWidth={1.5} />
                </div>
                <div style={{ fontSize: '26px', fontWeight: 700, color: '#0a0a0a', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '-0.02em', marginBottom: '4px' }}>{value}</div>
                <div style={{ fontSize: '11px', color: '#bbb' }}>{sub}</div>
              </div>
            ))}
          </div>

          {/* Per-dataset quality */}
          <div style={{ border: '1px solid rgba(0,0,0,0.08)', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ padding: '14px 18px', borderBottom: '1px solid rgba(0,0,0,0.08)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Database size={14} color="#888" strokeWidth={1.5} />
              <span style={{ fontSize: '12px', fontWeight: 600, color: '#0a0a0a', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.04em' }}>DATASET QUALITY BREAKDOWN</span>
            </div>
            {datasets.map((d, i) => (
              <div key={d.id} style={{ padding: '16px 18px', borderBottom: i < datasets.length - 1 ? '1px solid rgba(0,0,0,0.05)' : 'none' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 500, color: '#0a0a0a', marginBottom: '2px' }}>{d.name}</div>
                    <div style={{ fontSize: '11px', color: '#888', fontFamily: 'JetBrains Mono, monospace' }}>{d.type} · {d.rows.toLocaleString()} rows</div>
                  </div>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: '#0a0a0a', fontFamily: 'JetBrains Mono, monospace' }}>{d.completeness}%</div>
                </div>
                <div style={{ display: 'flex', gap: '16px', fontSize: '11px', color: '#888', fontFamily: 'JetBrains Mono, monospace' }}>
                  <span>Missing: <strong style={{ color: '#0a0a0a' }}>{d.missing.toLocaleString()}</strong></span>
                  <span>Duplicates: <strong style={{ color: '#0a0a0a' }}>{d.duplicates.toLocaleString()}</strong></span>
                </div>
                <div style={{ marginTop: '10px', height: '3px', background: '#f0f0f0', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${d.completeness}%`, background: '#0a0a0a', borderRadius: '2px' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
