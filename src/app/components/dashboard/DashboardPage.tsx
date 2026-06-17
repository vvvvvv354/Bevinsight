import { useState } from 'react';
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { TrendingUp, TrendingDown, Package, MapPin, Tag, AlertTriangle, Filter, Download } from 'lucide-react';

const revenueTrend = [
  { month: 'Jan', revenue: 18.4, units: 892 },
  { month: 'Feb', revenue: 19.1, units: 934 },
  { month: 'Mar', revenue: 21.3, units: 1012 },
  { month: 'Apr', revenue: 20.8, units: 987 },
  { month: 'May', revenue: 22.6, units: 1104 },
  { month: 'Jun', revenue: 23.9, units: 1167 },
  { month: 'Jul', revenue: 22.1, units: 1043 },
  { month: 'Aug', revenue: 24.7, units: 1231 },
  { month: 'Sep', revenue: 23.4, units: 1189 },
  { month: 'Oct', revenue: 25.2, units: 1298 },
  { month: 'Nov', revenue: 26.8, units: 1354 },
  { month: 'Dec', revenue: 24.7, units: 1231 },
];

const categoryData = [
  { category: 'Beer', revenue: 8.4, units: 412 },
  { category: 'Spirits', revenue: 6.2, units: 198 },
  { category: 'Wine', revenue: 4.8, units: 231 },
  { category: 'RTD', revenue: 3.1, units: 287 },
  { category: 'Water', revenue: 2.2, units: 103 },
];

const regionalData = [
  { region: 'North', revenue: 7.8, growth: 18.2 },
  { region: 'South', revenue: 6.4, growth: 9.4 },
  { region: 'West', revenue: 5.9, growth: 12.1 },
  { region: 'Central', revenue: 2.8, growth: 4.3 },
  { region: 'East', revenue: 1.8, growth: -3.1 },
];

const promoData = [
  { name: 'BOGO Beer', uplift: 24.3, cost: 12.1 },
  { name: 'Summer Sale', uplift: 18.7, cost: 8.4 },
  { name: 'Loyalty Disc', uplift: 14.2, cost: 6.2 },
  { name: 'Bundle Pack', uplift: 9.8, cost: 4.8 },
  { name: 'Weekend Deal', uplift: 7.3, cost: 3.9 },
];

const kpis = [
  { label: 'Total Revenue', value: '$24.7M', change: '+12.4%', up: true, icon: TrendingUp, sub: 'vs. last quarter' },
  { label: 'Units Sold', value: '1.23M', change: '+8.2%', up: true, icon: Package, sub: 'across all SKUs' },
  { label: 'Active Promos', value: '14', change: '73% success', up: true, icon: Tag, sub: 'promotion rate' },
  { label: 'Stockout Risk', value: '23 SKUs', change: '↑ 4 this week', up: false, icon: AlertTriangle, sub: 'requires attention' },
  { label: 'Best Region', value: 'North', change: '+18.2%', up: true, icon: MapPin, sub: 'revenue growth' },
  { label: 'Avg Order Val', value: '$127.40', change: '+3.8%', up: true, icon: TrendingUp, sub: 'per transaction' },
];

const customTooltipStyle = {
  background: '#0a0a0a',
  border: 'none',
  borderRadius: '3px',
  padding: '8px 12px',
  fontSize: '12px',
  color: '#fff',
  fontFamily: 'JetBrains Mono, monospace',
};

export default function DashboardPage() {
  const [dateRange, setDateRange] = useState('Q4 2025');
  const [region, setRegion] = useState('All Regions');
  const [category, setCategory] = useState('All Categories');

  const selectStyle: React.CSSProperties = {
    padding: '7px 12px',
    background: '#fff',
    border: '1px solid rgba(0,0,0,0.1)',
    borderRadius: '3px',
    fontSize: '12px',
    fontFamily: 'Inter, sans-serif',
    color: '#333',
    cursor: 'pointer',
    outline: 'none',
  };

  return (
    <div style={{ padding: '28px 32px', fontFamily: 'Inter, sans-serif', background: '#f5f5f5', minHeight: '100%' }}>
      {/* Page header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '28px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
            <div style={{ width: '3px', height: '20px', background: '#0a0a0a' }} />
            <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#0a0a0a', letterSpacing: '-0.01em' }}>Executive Dashboard</h1>
          </div>
          <p style={{ color: '#888', fontSize: '12px', paddingLeft: '13px', fontFamily: 'JetBrains Mono, monospace' }}>FMCG Beverage Analytics — Real-time</p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Filter size={13} color="#888" />
          <select value={dateRange} onChange={e => setDateRange(e.target.value)} style={selectStyle}>
            {['Q1 2025', 'Q2 2025', 'Q3 2025', 'Q4 2025', 'FY 2025'].map(o => <option key={o}>{o}</option>)}
          </select>
          <select value={region} onChange={e => setRegion(e.target.value)} style={selectStyle}>
            {['All Regions', 'North', 'South', 'East', 'West', 'Central'].map(o => <option key={o}>{o}</option>)}
          </select>
          <select value={category} onChange={e => setCategory(e.target.value)} style={selectStyle}>
            {['All Categories', 'Beer', 'Spirits', 'Wine', 'RTD', 'Water'].map(o => <option key={o}>{o}</option>)}
          </select>
          <button style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            padding: '7px 14px', background: '#0a0a0a', color: '#fff',
            border: 'none', borderRadius: '3px', fontSize: '12px', fontWeight: 500, cursor: 'pointer',
          }}>
            <Download size={12} /> Export
          </button>
        </div>
      </div>

      {/* KPI Grid — strict Swiss 6-col */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '1px', background: 'rgba(0,0,0,0.08)', marginBottom: '24px', border: '1px solid rgba(0,0,0,0.08)' }}>
        {kpis.map(({ label, value, change, up, icon: Icon, sub }) => (
          <div key={label} style={{
            background: '#fff',
            padding: '20px 18px',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
              background: up ? '#0a0a0a' : '#6b6b6b',
            }} />
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '12px' }}>
              <span style={{ fontSize: '10px', color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'JetBrains Mono, monospace', fontWeight: 600 }}>{label}</span>
              <Icon size={13} color="#bbb" strokeWidth={1.8} />
            </div>
            <div style={{ fontSize: '22px', fontWeight: 700, color: '#0a0a0a', letterSpacing: '-0.02em', marginBottom: '6px', fontFamily: 'JetBrains Mono, monospace' }}>{value}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              {up ? <TrendingUp size={11} color="#0a0a0a" /> : <TrendingDown size={11} color="#6b6b6b" />}
              <span style={{ fontSize: '11px', color: up ? '#0a0a0a' : '#6b6b6b', fontWeight: 600, fontFamily: 'JetBrains Mono, monospace' }}>{change}</span>
            </div>
            <div style={{ fontSize: '10px', color: '#bbb', marginTop: '3px' }}>{sub}</div>
          </div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1px', background: 'rgba(0,0,0,0.08)', marginBottom: '1px' }}>
        {/* Revenue trend */}
        <div style={{ background: '#fff', padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
            <div>
              <div style={{ fontSize: '11px', color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'JetBrains Mono, monospace', marginBottom: '4px' }}>Revenue Trend</div>
              <div style={{ fontSize: '22px', fontWeight: 700, color: '#0a0a0a', fontFamily: 'JetBrains Mono, monospace' }}>$24.7M</div>
            </div>
            <span style={{ fontSize: '11px', color: '#888', background: '#f5f5f5', padding: '4px 10px', borderRadius: '2px', fontFamily: 'JetBrains Mono, monospace' }}>12 months</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={revenueTrend}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0a0a0a" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#0a0a0a" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fontFamily: 'JetBrains Mono', fill: '#bbb' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fontFamily: 'JetBrains Mono', fill: '#bbb' }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}M`} />
              <Tooltip contentStyle={customTooltipStyle} formatter={(v) => [`$${v}M`, 'Revenue']} />
              <Area type="monotone" dataKey="revenue" stroke="#0a0a0a" strokeWidth={1.5} fill="url(#revGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Regional */}
        <div style={{ background: '#fff', padding: '24px' }}>
          <div style={{ fontSize: '11px', color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'JetBrains Mono, monospace', marginBottom: '4px' }}>Regional Performance</div>
          <div style={{ fontSize: '22px', fontWeight: 700, color: '#0a0a0a', fontFamily: 'JetBrains Mono, monospace', marginBottom: '20px' }}>5 Regions</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {regionalData.map(r => (
              <div key={r.region}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                  <span style={{ fontSize: '12px', color: '#333', fontWeight: 500 }}>{r.region}</span>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <span style={{ fontSize: '11px', color: '#888', fontFamily: 'JetBrains Mono, monospace' }}>${r.revenue}M</span>
                    <span style={{ fontSize: '11px', fontWeight: 600, fontFamily: 'JetBrains Mono, monospace', color: r.growth >= 0 ? '#0a0a0a' : '#999' }}>
                      {r.growth >= 0 ? '+' : ''}{r.growth}%
                    </span>
                  </div>
                </div>
                <div style={{ height: '4px', background: '#f0f0f0', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${(r.revenue / 8) * 100}%`, background: r.growth >= 0 ? '#0a0a0a' : '#bbb', borderRadius: '2px', transition: 'width 0.5s' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts row 2 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: 'rgba(0,0,0,0.08)', marginBottom: '1px' }}>
        {/* Category */}
        <div style={{ background: '#fff', padding: '24px' }}>
          <div style={{ fontSize: '11px', color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'JetBrains Mono, monospace', marginBottom: '4px' }}>Category Performance</div>
          <div style={{ fontSize: '22px', fontWeight: 700, color: '#0a0a0a', fontFamily: 'JetBrains Mono, monospace', marginBottom: '16px' }}>Revenue Split</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={categoryData} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
              <XAxis dataKey="category" tick={{ fontSize: 10, fontFamily: 'JetBrains Mono', fill: '#bbb' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fontFamily: 'JetBrains Mono', fill: '#bbb' }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}M`} />
              <Tooltip contentStyle={customTooltipStyle} formatter={(v) => [`$${v}M`, 'Revenue']} />
              <Bar dataKey="revenue" fill="#0a0a0a" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Promo performance */}
        <div style={{ background: '#fff', padding: '24px' }}>
          <div style={{ fontSize: '11px', color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'JetBrains Mono, monospace', marginBottom: '4px' }}>Promotion Performance</div>
          <div style={{ fontSize: '22px', fontWeight: 700, color: '#0a0a0a', fontFamily: 'JetBrains Mono, monospace', marginBottom: '16px' }}>Revenue Uplift %</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={promoData} layout="vertical" barSize={14}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 10, fontFamily: 'JetBrains Mono', fill: '#bbb' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fontFamily: 'JetBrains Mono', fill: '#555' }} axisLine={false} tickLine={false} width={80} />
              <Tooltip contentStyle={customTooltipStyle} formatter={(v) => [`${v}%`, 'Uplift']} />
              <Bar dataKey="uplift" fill="#3d3d3d" radius={[0, 2, 2, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sales & units trend */}
      <div style={{ background: '#fff', padding: '24px', border: '1px solid rgba(0,0,0,0.08)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
          <div>
            <div style={{ fontSize: '11px', color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'JetBrains Mono, monospace', marginBottom: '4px' }}>Sales & Units Trend</div>
            <div style={{ fontSize: '22px', fontWeight: 700, color: '#0a0a0a', fontFamily: 'JetBrains Mono, monospace' }}>1.23M Units</div>
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            {[['Revenue', '#0a0a0a'], ['Units', '#9e9e9e']].map(([label, color]) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '20px', height: '2px', background: color as string }} />
                <span style={{ fontSize: '11px', color: '#888', fontFamily: 'JetBrains Mono, monospace' }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={160}>
          <LineChart data={revenueTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
            <XAxis dataKey="month" tick={{ fontSize: 10, fontFamily: 'JetBrains Mono', fill: '#bbb' }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="rev" tick={{ fontSize: 10, fontFamily: 'JetBrains Mono', fill: '#bbb' }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}M`} />
            <YAxis yAxisId="unit" orientation="right" tick={{ fontSize: 10, fontFamily: 'JetBrains Mono', fill: '#bbb' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}K`} />
            <Tooltip contentStyle={customTooltipStyle} />
            <Line yAxisId="rev" type="monotone" dataKey="revenue" stroke="#0a0a0a" strokeWidth={1.5} dot={false} name="Revenue ($M)" />
            <Line yAxisId="unit" type="monotone" dataKey="units" stroke="#9e9e9e" strokeWidth={1.5} dot={false} name="Units (K)" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
