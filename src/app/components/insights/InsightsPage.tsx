import { useState } from 'react';
import { TrendingUp, TrendingDown, AlertTriangle, Lightbulb, Target, Package, MapPin, RefreshCw, ArrowRight, Star } from 'lucide-react';

interface Insight {
  id: string;
  category: 'Revenue' | 'Inventory' | 'Promotion' | 'Regional' | 'Trending' | 'Declining';
  title: string;
  insight: string;
  impact: string;
  impactLevel: 'high' | 'medium' | 'low';
  recommendation: string;
  value: string;
  trend: 'up' | 'down' | 'neutral';
  aiGenerated: string;
}

const insights: Insight[] = [
  {
    id: '1', category: 'Revenue', title: 'Q4 Revenue Acceleration',
    insight: 'Revenue in North region grew 18.2% QoQ, driven by BOGO Beer promotion uplift of 24.3%. Basket size increased by $12.40 on average.',
    impact: '+$2.14M above forecast', impactLevel: 'high',
    recommendation: 'Replicate BOGO mechanic in West and Central regions. Projected additional revenue: $890K.',
    value: '+18.2%', trend: 'up', aiGenerated: '2 hours ago',
  },
  {
    id: '2', category: 'Inventory', title: 'Stockout Risk: Premium Spirits',
    insight: '23 premium spirits SKUs show stockout probability >80% within 7 days. Current inventory turnover at 4.2x vs. target 3.5x.',
    impact: 'Risk: $340K lost sales', impactLevel: 'high',
    recommendation: 'Emergency reorder: Johnnie Walker Red (847 units), Hennessy VS (523 units), Singleton 12yr (312 units). Place orders by Dec 8.',
    value: '23 SKUs', trend: 'down', aiGenerated: '45 min ago',
  },
  {
    id: '3', category: 'Promotion', title: 'Bundle Pack Underperformance',
    insight: 'Bundle Pack promotion generated only 9.8% uplift vs. 22% forecast. Consumer uptake lower than expected in South and East regions.',
    impact: '-$187K vs. projection', impactLevel: 'medium',
    recommendation: 'Increase in-store visibility with secondary placement. Review bundle composition — Beer+RTD bundles outperform Beer+Water by 3.2x.',
    value: '9.8% uplift', trend: 'down', aiGenerated: '3 hours ago',
  },
  {
    id: '4', category: 'Regional', title: 'East Region Decline Alert',
    insight: 'East region revenue declined 3.1% despite national growth of 12.4%. Analysis shows 12 stores with below-threshold performance.',
    impact: '-$124K vs. last quarter', impactLevel: 'high',
    recommendation: 'Deploy field team to top 5 underperforming East stores. Review planogram compliance and promotional execution.',
    value: '-3.1%', trend: 'down', aiGenerated: '1 hour ago',
  },
  {
    id: '5', category: 'Trending', title: 'RTD Category Surge',
    insight: 'Ready-to-Drink beverages grew 31% YoY — fastest growing category in portfolio. Millennials (25–34) driving 67% of RTD purchases.',
    impact: '+$890K incremental', impactLevel: 'high',
    recommendation: 'Increase RTD shelf space by 15%. Prioritize Savanna and Hunter\'s Gold. Introduce 2 new RTD SKUs in Q1 2026.',
    value: '+31% YoY', trend: 'up', aiGenerated: '5 hours ago',
  },
  {
    id: '6', category: 'Declining', title: 'Still Water Volume Decline',
    insight: 'Still water volumes declined 8.4% driven by consumer shift to sparkling and flavored water. Aquelle still water losing market share.',
    impact: '-$67K vs. Q3', impactLevel: 'low',
    recommendation: 'Consider introducing Aquelle sparkling variant. Bundle still water with premium spirits to maintain volume levels.',
    value: '-8.4%', trend: 'down', aiGenerated: '6 hours ago',
  },
];

const categoryConfig = {
  Revenue: { icon: TrendingUp, color: '#0a0a0a', bg: '#f0f0f0' },
  Inventory: { icon: Package, color: '#333', bg: '#ebebeb' },
  Promotion: { icon: Target, color: '#555', bg: '#f0f0f0' },
  Regional: { icon: MapPin, color: '#3d3d3d', bg: '#f0f0f0' },
  Trending: { icon: TrendingUp, color: '#0a0a0a', bg: '#f0f0f0' },
  Declining: { icon: TrendingDown, color: '#666', bg: '#f0f0f0' },
};

const impactBadge = { high: '#0a0a0a', medium: '#555', low: '#9e9e9e' };

export default function InsightsPage() {
  const [filter, setFilter] = useState<'All' | Insight['category']>('All');
  const [expanded, setExpanded] = useState<string | null>('1');
  const [refreshing, setRefreshing] = useState(false);

  const filtered = insights.filter(i => filter === 'All' || i.category === filter);

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise(r => setTimeout(r, 1200));
    setRefreshing(false);
  };

  return (
    <div style={{ padding: '28px 32px', fontFamily: 'Inter, sans-serif', background: '#f5f5f5', minHeight: '100%' }}>
      {/* Header — magazine editorial */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '20px', alignItems: 'start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <Lightbulb size={18} color="#0a0a0a" strokeWidth={1.8} />
              <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#0a0a0a', letterSpacing: '-0.02em' }}>Insights Hub</h1>
            </div>
            <p style={{ color: '#888', fontSize: '13px', lineHeight: 1.6 }}>
              AI-generated business intelligence · Refreshed every 4 hours · Based on 23.4M transactions
            </p>
          </div>
          <button onClick={handleRefresh} disabled={refreshing} style={{ display: 'flex', alignItems: 'center', gap: '7px', padding: '9px 16px', background: '#0a0a0a', color: '#fff', border: 'none', borderRadius: '3px', fontSize: '12px', fontWeight: 500, cursor: 'pointer' }}>
            <RefreshCw size={13} style={{ animation: refreshing ? 'spin 1s linear infinite' : 'none' }} />
            {refreshing ? 'Refreshing...' : 'Refresh Insights'}
          </button>
        </div>

        {/* Impact summary strip */}
        <div style={{ display: 'flex', gap: '0px', marginTop: '20px', border: '1px solid rgba(0,0,0,0.08)', overflow: 'hidden', borderRadius: '3px' }}>
          {[
            { label: 'Revenue Opportunities', value: '+$2.14M', color: '#0a0a0a' },
            { label: 'Inventory Risk', value: '$340K', color: '#333' },
            { label: 'Promo Variance', value: '-$187K', color: '#555' },
            { label: 'Regional Gap', value: '-$124K', color: '#6b6b6b' },
            { label: 'Growth Potential', value: '+$890K', color: '#3d3d3d' },
          ].map(({ label, value, color }, i) => (
            <div key={label} style={{ flex: 1, padding: '14px 18px', background: '#fff', borderLeft: i > 0 ? '1px solid rgba(0,0,0,0.06)' : 'none' }}>
              <div style={{ fontSize: '10px', color: '#bbb', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>{label}</div>
              <div style={{ fontSize: '18px', fontWeight: 700, color, fontFamily: 'JetBrains Mono, monospace' }}>{value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Category pills */}
      <div style={{ display: 'flex', gap: '6px', marginBottom: '24px', flexWrap: 'wrap' }}>
        {(['All', 'Revenue', 'Inventory', 'Promotion', 'Regional', 'Trending', 'Declining'] as const).map(cat => (
          <button key={cat} onClick={() => setFilter(cat)} style={{
            padding: '6px 16px', borderRadius: '100px',
            background: filter === cat ? '#0a0a0a' : '#fff',
            color: filter === cat ? '#fff' : '#666',
            border: `1px solid ${filter === cat ? '#0a0a0a' : 'rgba(0,0,0,0.1)'}`,
            fontSize: '12px', fontFamily: 'Inter, sans-serif', fontWeight: 500,
            cursor: 'pointer', transition: 'all 0.15s',
          }}>
            {cat}
          </button>
        ))}
      </div>

      {/* Insight cards — asymmetric editorial grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '14px' }}>
        {filtered.map(ins => {
          const { icon: Icon, bg } = categoryConfig[ins.category];
          const isExpanded = expanded === ins.id;

          return (
            <div key={ins.id} style={{
              background: '#fff',
              border: '1px solid rgba(0,0,0,0.07)',
              borderRadius: '3px',
              overflow: 'hidden',
              transition: 'box-shadow 0.15s',
              cursor: 'pointer',
            }} onClick={() => setExpanded(isExpanded ? null : ins.id)}>
              {/* Category header band */}
              <div style={{ padding: '16px 20px', background: ins.impactLevel === 'high' ? '#0a0a0a' : '#fff', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '28px', height: '28px', background: ins.impactLevel === 'high' ? 'rgba(255,255,255,0.1)' : bg, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '3px' }}>
                      <Icon size={14} color={ins.impactLevel === 'high' ? '#fff' : '#333'} strokeWidth={1.8} />
                    </div>
                    <div>
                      <div style={{ fontSize: '10px', fontFamily: 'JetBrains Mono, monospace', color: ins.impactLevel === 'high' ? '#666' : '#bbb', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{ins.category}</div>
                      <h3 style={{ fontSize: '14px', fontWeight: 700, color: ins.impactLevel === 'high' ? '#fff' : '#0a0a0a', letterSpacing: '-0.01em', marginTop: '2px' }}>{ins.title}</h3>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '20px', fontWeight: 700, color: ins.impactLevel === 'high' ? '#fff' : '#0a0a0a', fontFamily: 'JetBrains Mono, monospace' }}>{ins.value}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', justifyContent: 'flex-end', marginTop: '2px' }}>
                      {ins.trend === 'up' ? <TrendingUp size={11} color={ins.impactLevel === 'high' ? '#aaa' : '#888'} /> : <TrendingDown size={11} color={ins.impactLevel === 'high' ? '#aaa' : '#888'} />}
                      <span style={{ fontSize: '10px', color: ins.impactLevel === 'high' ? '#888' : '#bbb', fontFamily: 'JetBrains Mono, monospace' }}>{ins.aiGenerated}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ padding: '16px 20px' }}>
                {/* Impact badge */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: impactBadge[ins.impactLevel] }} />
                    <span style={{ fontSize: '10px', fontFamily: 'JetBrains Mono, monospace', color: '#888', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{ins.impactLevel} impact</span>
                  </div>
                  <div style={{ height: '1px', flex: 1, background: 'rgba(0,0,0,0.06)' }} />
                  <span style={{ fontSize: '11px', fontFamily: 'JetBrains Mono, monospace', color: '#333', fontWeight: 600 }}>{ins.impact}</span>
                </div>

                {/* Insight text */}
                <p style={{ color: '#444', fontSize: '13px', lineHeight: 1.7, marginBottom: isExpanded ? '14px' : '0' }}>{ins.insight}</p>

                {/* Expanded recommendation */}
                {isExpanded && (
                  <div style={{ background: '#f8f8f8', border: '1px solid rgba(0,0,0,0.06)', borderRadius: '3px', padding: '14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                      <Star size={12} color="#333" strokeWidth={2} />
                      <span style={{ fontSize: '10px', fontFamily: 'JetBrains Mono, monospace', color: '#555', textTransform: 'uppercase', letterSpacing: '0.08em' }}>AI Recommendation</span>
                    </div>
                    <p style={{ color: '#333', fontSize: '12px', lineHeight: 1.7, margin: 0 }}>{ins.recommendation}</p>
                    <button style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '6px', background: '#0a0a0a', color: '#fff', border: 'none', borderRadius: '2px', padding: '7px 14px', fontSize: '11px', fontWeight: 500, cursor: 'pointer', fontFamily: 'JetBrains Mono, monospace' }}>
                      Take Action <ArrowRight size={11} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <style>{`@keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }`}</style>
    </div>
  );
}
