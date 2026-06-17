import { useState } from 'react';
import { FileText, Download, Calendar, Clock, CheckCircle, Play, Plus, RefreshCw } from 'lucide-react';

interface Report {
  id: string;
  name: string;
  type: 'Sales' | 'Promotion' | 'Inventory' | 'Regional';
  period: string;
  generated: string;
  size: string;
  status: 'ready' | 'generating' | 'scheduled';
  pages: number;
}

const reports: Report[] = [
  { id: '1', name: 'Q4 2025 Sales Performance Report', type: 'Sales', period: 'Oct–Dec 2025', generated: '2025-12-06 09:14', size: '4.2 MB', status: 'ready', pages: 28 },
  { id: '2', name: 'November Promotion Analysis', type: 'Promotion', period: 'Nov 2025', generated: '2025-12-01 14:32', size: '2.8 MB', status: 'ready', pages: 18 },
  { id: '3', name: 'Inventory Risk Report — Week 49', type: 'Inventory', period: 'Week 49', generated: '2025-12-06 07:00', size: '1.9 MB', status: 'ready', pages: 12 },
  { id: '4', name: 'Regional Performance Q4', type: 'Regional', period: 'Oct–Dec 2025', generated: '2025-12-06 10:00', size: '—', status: 'generating', pages: 0 },
  { id: '5', name: 'Annual FMCG Summary 2025', type: 'Sales', period: 'FY 2025', generated: '2025-12-31 00:00', size: '—', status: 'scheduled', pages: 0 },
  { id: '6', name: 'Campaign Effectiveness H2', type: 'Promotion', period: 'Jul–Dec 2025', generated: '2025-12-03 11:22', size: '3.6 MB', status: 'ready', pages: 24 },
];

const typeColors: Record<Report['type'], string> = {
  Sales: '#0a0a0a',
  Promotion: '#3d3d3d',
  Inventory: '#6b6b6b',
  Regional: '#9e9e9e',
};

export default function ReportsPage() {
  const [filter, setFilter] = useState<'All' | Report['type']>('All');
  const [generating, setGenerating] = useState(false);
  const [scheduleModal, setScheduleModal] = useState(false);

  const filtered = reports.filter(r => filter === 'All' || r.type === filter);

  const handleGenerate = async () => {
    setGenerating(true);
    await new Promise(r => setTimeout(r, 1600));
    setGenerating(false);
  };

  const statusConfig = {
    ready: { label: 'Ready', icon: <CheckCircle size={11} />, color: '#0a0a0a', bg: '#ebebeb' },
    generating: { label: 'Generating', icon: <RefreshCw size={11} className="animate-spin" />, color: '#555', bg: '#f0f0f0' },
    scheduled: { label: 'Scheduled', icon: <Clock size={11} />, color: '#888', bg: '#f5f5f5' },
  };

  return (
    <div style={{ padding: '28px 32px', fontFamily: 'Inter, sans-serif', background: '#fafafa', minHeight: '100%' }}>
      {/* Editorial header */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <div style={{ height: '1px', flex: 1, background: 'rgba(0,0,0,0.1)' }} />
          <span style={{ fontSize: '10px', color: '#bbb', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.14em', textTransform: 'uppercase' }}>Reports Center</span>
          <div style={{ height: '1px', flex: 1, background: 'rgba(0,0,0,0.1)' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <h1 style={{ fontSize: '32px', fontWeight: 700, color: '#0a0a0a', letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: '8px' }}>Report Library</h1>
            <p style={{ color: '#888', fontSize: '13px' }}>Generate, schedule, and download FMCG business reports</p>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={() => setScheduleModal(true)} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '9px 16px', border: '1px solid rgba(0,0,0,0.12)', borderRadius: '3px', background: '#fff', fontSize: '12px', fontWeight: 500, cursor: 'pointer', color: '#333' }}>
              <Calendar size={13} /> Schedule
            </button>
            <button onClick={handleGenerate} disabled={generating} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '9px 16px', background: generating ? '#555' : '#0a0a0a', color: '#fff', border: 'none', borderRadius: '3px', fontSize: '12px', fontWeight: 500, cursor: 'pointer' }}>
              {generating ? <><RefreshCw size={13} /> Generating...</> : <><Plus size={13} /> New Report</>}
            </button>
          </div>
        </div>
      </div>

      {/* Type filters */}
      <div style={{ display: 'flex', gap: '4px', marginBottom: '24px', borderBottom: '2px solid rgba(0,0,0,0.06)', paddingBottom: '0' }}>
        {(['All', 'Sales', 'Promotion', 'Inventory', 'Regional'] as const).map(t => (
          <button key={t} onClick={() => setFilter(t)} style={{
            padding: '8px 20px', background: 'none', border: 'none',
            fontSize: '13px', fontFamily: 'Inter, sans-serif', fontWeight: 500,
            color: filter === t ? '#0a0a0a' : '#aaa', cursor: 'pointer',
            borderBottom: `2px solid ${filter === t ? '#0a0a0a' : 'transparent'}`,
            marginBottom: '-2px', transition: 'all 0.15s',
          }}>
            {t} {t !== 'All' && <span style={{ color: '#ccc', fontSize: '11px', fontWeight: 400, fontFamily: 'JetBrains Mono, monospace' }}>({reports.filter(r => r.type === t).length})</span>}
          </button>
        ))}
      </div>

      {/* Report cards — document/print aesthetic */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
        {filtered.map(r => (
          <div key={r.id} style={{
            background: '#fff',
            border: '1px solid rgba(0,0,0,0.08)',
            borderRadius: '3px',
            overflow: 'hidden',
            transition: 'box-shadow 0.15s',
          }}>
            {/* Document top stripe */}
            <div style={{ height: '3px', background: typeColors[r.type] }} />

            {/* Header */}
            <div style={{ padding: '18px 20px 14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#f5f5f5', padding: '3px 10px', borderRadius: '2px' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: typeColors[r.type] }} />
                  <span style={{ fontSize: '10px', fontFamily: 'JetBrains Mono, monospace', color: '#555', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{r.type}</span>
                </div>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '4px',
                  background: statusConfig[r.status].bg,
                  color: statusConfig[r.status].color,
                  padding: '3px 9px', borderRadius: '2px',
                  fontSize: '10px', fontFamily: 'JetBrains Mono, monospace',
                }}>
                  {statusConfig[r.status].icon}
                  <span style={{ marginLeft: '3px' }}>{statusConfig[r.status].label}</span>
                </div>
              </div>

              <h3 style={{ fontSize: '14px', fontWeight: 600, color: '#0a0a0a', lineHeight: 1.4, marginBottom: '8px' }}>{r.name}</h3>

              <div style={{ display: 'flex', gap: '14px', fontSize: '11px', color: '#888', fontFamily: 'JetBrains Mono, monospace' }}>
                <span>Period: {r.period}</span>
                {r.pages > 0 && <span>{r.pages} pages</span>}
              </div>
            </div>

            {/* Footer */}
            <div style={{ padding: '12px 20px', borderTop: '1px solid rgba(0,0,0,0.05)', background: '#fafafa', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '10px', color: '#bbb', fontFamily: 'JetBrains Mono, monospace' }}>{r.status === 'ready' ? `Generated ${r.generated}` : r.status === 'scheduled' ? `Scheduled ${r.generated}` : 'Processing...'}</div>
                {r.size !== '—' && <div style={{ fontSize: '11px', color: '#888', fontFamily: 'JetBrains Mono, monospace', marginTop: '2px' }}>{r.size}</div>}
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                {r.status === 'ready' && (
                  <>
                    <button style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '6px 12px', background: '#f0f0f0', border: 'none', borderRadius: '2px', fontSize: '11px', cursor: 'pointer', color: '#333', fontFamily: 'JetBrains Mono, monospace' }}>
                      <Download size={11} /> PDF
                    </button>
                    <button style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '6px 12px', background: '#0a0a0a', border: 'none', borderRadius: '2px', fontSize: '11px', cursor: 'pointer', color: '#fff', fontFamily: 'JetBrains Mono, monospace' }}>
                      <Download size={11} /> XLSX
                    </button>
                  </>
                )}
                {r.status === 'generating' && (
                  <div style={{ fontSize: '11px', color: '#888', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '60px', height: '3px', background: '#f0f0f0', borderRadius: '2px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: '60%', background: '#555', borderRadius: '2px', animation: 'progress 2s ease-in-out infinite' }} />
                    </div>
                  </div>
                )}
                {r.status === 'scheduled' && (
                  <button style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '6px 12px', background: '#f0f0f0', border: 'none', borderRadius: '2px', fontSize: '11px', cursor: 'pointer', color: '#333' }}>
                    <Play size={11} /> Run Now
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* New report card */}
        <button onClick={handleGenerate} style={{
          background: 'transparent', border: '2px dashed rgba(0,0,0,0.1)',
          borderRadius: '3px', padding: '40px 20px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', gap: '10px', transition: 'border-color 0.15s',
        }}>
          <div style={{ width: '36px', height: '36px', background: '#f0f0f0', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Plus size={16} color="#888" strokeWidth={1.8} />
          </div>
          <div>
            <div style={{ fontSize: '13px', fontWeight: 500, color: '#555', marginBottom: '4px' }}>Generate New Report</div>
            <div style={{ fontSize: '11px', color: '#bbb', textAlign: 'center' }}>Sales, Promotion, Inventory, or Regional</div>
          </div>
        </button>
      </div>

      {/* Schedule modal */}
      {scheduleModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }} onClick={() => setScheduleModal(false)}>
          <div style={{ background: '#fff', borderRadius: '4px', padding: '32px', width: '400px', maxWidth: '90vw' }} onClick={e => e.stopPropagation()}>
            <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#0a0a0a', marginBottom: '20px' }}>Schedule Report</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[['Report Type', 'select'], ['Period', 'select'], ['Frequency', 'select'], ['Recipients', 'email']].map(([label, type]) => (
                <div key={label}>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#333', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px', fontFamily: 'JetBrains Mono, monospace' }}>{label}</label>
                  <input type={type === 'select' ? 'text' : type} placeholder={type === 'select' ? 'Select...' : 'email@company.com'} style={{ width: '100%', padding: '9px 12px', border: '1px solid rgba(0,0,0,0.12)', borderRadius: '3px', fontSize: '13px', fontFamily: 'Inter, sans-serif', outline: 'none', boxSizing: 'border-box' }} />
                </div>
              ))}
              <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                <button onClick={() => setScheduleModal(false)} style={{ flex: 1, padding: '10px', border: '1px solid rgba(0,0,0,0.12)', borderRadius: '3px', background: '#fff', fontSize: '13px', cursor: 'pointer', color: '#555' }}>Cancel</button>
                <button onClick={() => setScheduleModal(false)} style={{ flex: 1, padding: '10px', background: '#0a0a0a', color: '#fff', border: 'none', borderRadius: '3px', fontSize: '13px', fontWeight: 500, cursor: 'pointer' }}>Schedule</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`@keyframes progress { 0%{width:0} 50%{width:80%} 100%{width:0} }`}</style>
    </div>
  );
}
