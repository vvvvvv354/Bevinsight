import { useState, useRef, useEffect } from 'react';
import { Send, Download, Bookmark, RefreshCw, ChevronDown, Zap, Code2, Table, BarChart2 } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sql?: string;
  data?: Record<string, unknown>[];
  chart?: boolean;
  summary?: { metric: string; value: string; }[];
}

const sampleQuestions = [
  'Which promotion generated the highest revenue uplift this quarter?',
  'Compare North vs South region sales performance.',
  'Which products are at risk of stockout this week?',
  'Show inventory movement trends for Beer category.',
  'What was the revenue impact of our Summer Campaign?',
];

const promoData = [
  { name: 'BOGO Beer', uplift: 24.3 }, { name: 'Summer Sale', uplift: 18.7 },
  { name: 'Loyalty Disc', uplift: 14.2 }, { name: 'Bundle Pack', uplift: 9.8 }, { name: 'Weekend Deal', uplift: 7.3 },
];

const mockResponses: Record<string, Message> = {
  promo: {
    id: 'r1',
    role: 'assistant',
    content: `**Executive Summary**\n\nThe BOGO Beer promotion generated the highest revenue uplift of **+24.3%** this quarter, outperforming all 13 other active promotions. The campaign ran from Aug 1–31 across all 847 North and South stores.\n\n**Key Metrics**\n- Revenue uplift: +$2.14M vs. baseline\n- Units sold: +38.7% above forecast\n- Margin impact: -2.1% (acceptable)\n- Campaign ROI: 3.4x\n\n**Business Insight**\nBeer promotions consistently outperform spirits and wine in volume uplift. The BOGO mechanic drives basket size increases of 2.3x vs. single-unit discounts.\n\n**Recommendation**\nExpand BOGO Beer to East and West regions in Q1. Estimated additional revenue: $890K.`,
    sql: `SELECT\n  p.promotion_name,\n  SUM(s.revenue) AS total_revenue,\n  SUM(s.revenue) / baseline.avg_revenue - 1 AS uplift_pct\nFROM sales s\nJOIN promotions p ON s.promotion_id = p.id\nCROSS JOIN (\n  SELECT AVG(revenue) AS avg_revenue FROM sales\n  WHERE promotion_id IS NULL AND date >= '2025-07-01'\n) baseline\nWHERE s.date >= '2025-07-01'\n  AND s.date <= '2025-09-30'\nGROUP BY p.promotion_name, baseline.avg_revenue\nORDER BY uplift_pct DESC\nLIMIT 10;`,
    data: [
      { promotion: 'BOGO Beer', revenue: '$2.14M', uplift: '+24.3%', stores: 847, roi: '3.4x' },
      { promotion: 'Summer Sale', revenue: '$1.67M', uplift: '+18.7%', stores: 623, roi: '2.8x' },
      { promotion: 'Loyalty Disc', revenue: '$1.24M', uplift: '+14.2%', stores: 1204, roi: '2.1x' },
    ],
    chart: true,
    summary: [{ metric: 'Top Promo', value: 'BOGO Beer' }, { metric: 'Revenue Uplift', value: '+$2.14M' }, { metric: 'ROI', value: '3.4x' }],
  },
};

function getResponse(question: string): Message {
  const q = question.toLowerCase();
  if (q.includes('promo') || q.includes('campaign')) return { ...mockResponses.promo, id: Date.now().toString() };
  return {
    id: Date.now().toString(),
    role: 'assistant',
    content: `**Executive Summary**\n\nAnalysis complete for: "${question}"\n\nBased on your FMCG dataset (847 stores, 23M+ records), here are the key findings for Q4 2025.\n\n**Key Metrics**\n- Total records analyzed: 2.3M\n- Query execution time: 0.38s\n- Confidence score: 94%\n\n**Business Insight**\nThe data reveals a consistent pattern across all regions. North region continues to outperform with 18.2% growth. East region requires immediate attention with -3.1% decline.\n\n**Recommendation**\nFocus resource allocation on high-performing North and West regions while investigating East region's performance decline.`,
    sql: `SELECT region, SUM(revenue) as total_rev, COUNT(*) as transactions\nFROM sales s\nJOIN stores st ON s.store_id = st.id\nWHERE s.date BETWEEN '2025-10-01' AND '2025-12-31'\nGROUP BY region\nORDER BY total_rev DESC;`,
    data: [
      { region: 'North', revenue: '$7.8M', transactions: '143K', growth: '+18.2%' },
      { region: 'South', revenue: '$6.4M', transactions: '121K', growth: '+9.4%' },
      { region: 'West', revenue: '$5.9M', transactions: '108K', growth: '+12.1%' },
    ],
    summary: [{ metric: 'Regions Analyzed', value: '5' }, { metric: 'Best Region', value: 'North' }, { metric: 'Avg Growth', value: '+9.4%' }],
  };
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      role: 'assistant',
      content: `Welcome to **BevInsight AI Chat**. I have access to your complete FMCG dataset:\n\n- **Products**: 2,847 active SKUs across 5 categories\n- **Stores**: 1,204 locations across 5 regions\n- **Sales Records**: 23.4M transactions (Jan 2024 – Dec 2025)\n- **Promotions**: 847 campaigns analyzed\n\nAsk me anything about your beverage business.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSQL, setShowSQL] = useState<Record<string, boolean>>({});
  const [showTable, setShowTable] = useState<Record<string, boolean>>({});
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 1400));
    setMessages(prev => [...prev, getResponse(text)]);
    setLoading(false);
  };

  const formatContent = (text: string) => {
    return text.split('\n').map((line, i) => {
      if (line.startsWith('**') && line.endsWith('**')) {
        return <div key={i} style={{ fontWeight: 700, color: '#fff', marginBottom: '6px', marginTop: i > 0 ? '12px' : 0, fontSize: '13px' }}>{line.replace(/\*\*/g, '')}</div>;
      }
      if (line.startsWith('- ')) {
        return <div key={i} style={{ color: '#aaa', fontSize: '12px', paddingLeft: '16px', marginBottom: '4px', lineHeight: 1.6 }}>· {line.slice(2)}</div>;
      }
      if (line.trim() === '') return <div key={i} style={{ height: '4px' }} />;
      return <div key={i} style={{ color: '#ccc', fontSize: '12px', lineHeight: 1.7, marginBottom: '2px' }} dangerouslySetInnerHTML={{ __html: line.replace(/\*\*(.*?)\*\*/g, '<strong style="color:#fff">$1</strong>') }} />;
    });
  };

  return (
    <div style={{ display: 'flex', height: '100%', fontFamily: 'Inter, sans-serif', background: '#111111' }}>
      {/* Chat area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Header */}
        <div style={{
          padding: '16px 24px', background: '#161616',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'center', gap: '10px',
          flexShrink: 0,
        }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 6px #4ade80' }} />
          <span style={{ color: '#888', fontSize: '12px', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.06em' }}>BEVINSIGHT AI — FMCG ANALYTICS ENGINE</span>
          <div style={{ flex: 1 }} />
          <div style={{ display: 'flex', gap: '8px' }}>
            {[{ icon: Bookmark, tip: 'Save' }, { icon: Download, tip: 'Export' }, { icon: RefreshCw, tip: 'Reset' }].map(({ icon: Icon, tip }) => (
              <button key={tip} title={tip} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '3px', padding: '6px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                <Icon size={13} color="#666" strokeWidth={1.8} />
              </button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {messages.map(msg => (
            <div key={msg.id} style={{ display: 'flex', gap: '14px', flexDirection: msg.role === 'user' ? 'row-reverse' : 'row' }}>
              <div style={{
                width: '28px', height: '28px', borderRadius: '50%', flexShrink: 0,
                background: msg.role === 'user' ? '#2a2a2a' : '#1e1e1e',
                border: `1px solid ${msg.role === 'user' ? '#333' : 'rgba(255,255,255,0.06)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {msg.role === 'user'
                  ? <span style={{ color: '#888', fontSize: '10px', fontWeight: 700, fontFamily: 'JetBrains Mono, monospace' }}>JD</span>
                  : <Zap size={12} color="#888" strokeWidth={2} />
                }
              </div>

              <div style={{ flex: 1, maxWidth: msg.role === 'user' ? '60%' : '100%' }}>
                {msg.role === 'user' ? (
                  <div style={{
                    background: '#1e1e1e', border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '4px', padding: '12px 16px',
                    color: '#ddd', fontSize: '13px', lineHeight: 1.6,
                    fontFamily: 'Inter, sans-serif',
                  }}>
                    {msg.content}
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {/* Summary pills */}
                    {msg.summary && (
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        {msg.summary.map(({ metric, value }) => (
                          <div key={metric} style={{
                            background: '#1e1e1e', border: '1px solid rgba(255,255,255,0.06)',
                            padding: '5px 12px', borderRadius: '2px',
                            display: 'flex', gap: '8px', alignItems: 'center',
                          }}>
                            <span style={{ color: '#555', fontSize: '10px', fontFamily: 'JetBrains Mono, monospace' }}>{metric}</span>
                            <span style={{ color: '#fff', fontSize: '12px', fontWeight: 600, fontFamily: 'JetBrains Mono, monospace' }}>{value}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Main content */}
                    <div style={{
                      background: '#161616', border: '1px solid rgba(255,255,255,0.06)',
                      borderRadius: '4px', padding: '20px',
                    }}>
                      {formatContent(msg.content)}
                    </div>

                    {/* Chart */}
                    {msg.chart && (
                      <div style={{ background: '#161616', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '4px', padding: '20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                          <BarChart2 size={13} color="#555" />
                          <span style={{ color: '#555', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.06em' }}>PROMOTION UPLIFT CHART</span>
                        </div>
                        <ResponsiveContainer width="100%" height={160}>
                          <BarChart data={promoData} barSize={24}>
                            <CartesianGrid strokeDasharray="2 2" stroke="rgba(255,255,255,0.04)" vertical={false} />
                            <XAxis dataKey="name" tick={{ fontSize: 10, fontFamily: 'JetBrains Mono', fill: '#444' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 10, fontFamily: 'JetBrains Mono', fill: '#444' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
                            <Tooltip contentStyle={{ background: '#0a0a0a', border: '1px solid #333', borderRadius: '3px', fontSize: '11px', fontFamily: 'JetBrains Mono', color: '#fff' }} formatter={(v) => [`${v}%`, 'Uplift']} />
                            <Bar dataKey="uplift" fill="#4a4a4a" radius={[2, 2, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    )}

                    {/* SQL toggle */}
                    {msg.sql && (
                      <div style={{ background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '4px', overflow: 'hidden' }}>
                        <button
                          onClick={() => setShowSQL(prev => ({ ...prev, [msg.id]: !prev[msg.id] }))}
                          style={{
                            width: '100%', padding: '10px 16px', background: 'none', border: 'none',
                            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
                          }}
                        >
                          <Code2 size={12} color="#555" />
                          <span style={{ color: '#555', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.06em' }}>GENERATED SQL</span>
                          <div style={{ flex: 1 }} />
                          <ChevronDown size={12} color="#444" style={{ transform: showSQL[msg.id] ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                        </button>
                        {showSQL[msg.id] && (
                          <pre style={{
                            margin: 0, padding: '16px',
                            borderTop: '1px solid rgba(255,255,255,0.04)',
                            color: '#7dd3fc', fontSize: '11px',
                            fontFamily: 'JetBrains Mono, monospace',
                            lineHeight: 1.8, overflowX: 'auto',
                          }}>{msg.sql}</pre>
                        )}
                      </div>
                    )}

                    {/* Table toggle */}
                    {msg.data && (
                      <div style={{ background: '#161616', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '4px', overflow: 'hidden' }}>
                        <button
                          onClick={() => setShowTable(prev => ({ ...prev, [msg.id]: !prev[msg.id] }))}
                          style={{
                            width: '100%', padding: '10px 16px', background: 'none', border: 'none',
                            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
                          }}
                        >
                          <Table size={12} color="#555" />
                          <span style={{ color: '#555', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.06em' }}>DATA TABLE — {msg.data.length} ROWS</span>
                          <div style={{ flex: 1 }} />
                          <ChevronDown size={12} color="#444" style={{ transform: showTable[msg.id] ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                        </button>
                        {showTable[msg.id] && (
                          <div style={{ borderTop: '1px solid rgba(255,255,255,0.04)', overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace' }}>
                              <thead>
                                <tr>
                                  {Object.keys(msg.data[0]).map(col => (
                                    <th key={col} style={{ padding: '10px 16px', textAlign: 'left', color: '#444', borderBottom: '1px solid rgba(255,255,255,0.04)', letterSpacing: '0.06em', textTransform: 'uppercase', fontSize: '10px' }}>{col}</th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {msg.data.map((row, i) => (
                                  <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                                    {Object.values(row).map((val, j) => (
                                      <td key={j} style={{ padding: '10px 16px', color: '#888' }}>{String(val)}</td>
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
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#1e1e1e', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Zap size={12} color="#888" strokeWidth={2} />
              </div>
              <div style={{ background: '#161616', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '4px', padding: '14px 18px', display: 'flex', gap: '6px', alignItems: 'center' }}>
                {[0, 1, 2].map(i => (
                  <div key={i} style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#444', animation: `pulse 1.4s ease-in-out ${i * 0.2}s infinite` }} />
                ))}
                <style>{`@keyframes pulse { 0%,80%,100%{opacity:0.3;transform:scale(0.8)} 40%{opacity:1;transform:scale(1)} }`}</style>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div style={{ padding: '16px 24px', background: '#161616', borderTop: '1px solid rgba(255,255,255,0.06)', flexShrink: 0 }}>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-end' }}>
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input); } }}
              placeholder="Ask about sales, promotions, inventory, regional performance..."
              rows={2}
              style={{
                flex: 1, background: '#1a1a1a', border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '4px', padding: '12px 16px',
                color: '#ddd', fontSize: '13px', fontFamily: 'Inter, sans-serif',
                resize: 'none', outline: 'none', lineHeight: 1.6,
              }}
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || loading}
              style={{
                padding: '12px 18px', background: input.trim() && !loading ? '#fff' : '#2a2a2a',
                border: 'none', borderRadius: '4px', cursor: input.trim() && !loading ? 'pointer' : 'not-allowed',
                display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.15s',
              }}
            >
              <Send size={15} color={input.trim() && !loading ? '#0a0a0a' : '#444'} strokeWidth={2} />
            </button>
          </div>
          <div style={{ marginTop: '10px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {sampleQuestions.map(q => (
              <button key={q} onClick={() => sendMessage(q)} style={{
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '2px', padding: '4px 10px', cursor: 'pointer',
                color: '#555', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace',
                whiteSpace: 'nowrap', transition: 'all 0.15s',
              }}>
                {q.length > 40 ? q.slice(0, 40) + '…' : q}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right sidebar — context */}
      <div style={{ width: '220px', background: '#0d0d0d', borderLeft: '1px solid rgba(255,255,255,0.05)', padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: '20px', flexShrink: 0 }}>
        <div>
          <div style={{ color: '#333', fontSize: '10px', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '12px' }}>Data Context</div>
          {[['Products', '2,847 SKUs'], ['Stores', '1,204'], ['Records', '23.4M'], ['Date Range', 'Jan 24 – Dec 25']].map(([k, v]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ color: '#444', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace' }}>{k}</span>
              <span style={{ color: '#777', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace' }}>{v}</span>
            </div>
          ))}
        </div>

        <div>
          <div style={{ color: '#333', fontSize: '10px', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '12px' }}>Agent Status</div>
          {[['Intent', 'ready'], ['SQL Gen', 'ready'], ['Validate', 'ready'], ['Insight', 'ready'], ['Summary', 'ready']].map(([agent, status]) => (
            <div key={agent} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ color: '#444', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace' }}>{agent}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#4ade80' }} />
                <span style={{ color: '#333', fontSize: '10px', fontFamily: 'JetBrains Mono, monospace' }}>{status}</span>
              </div>
            </div>
          ))}
        </div>

        <div>
          <div style={{ color: '#333', fontSize: '10px', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '12px' }}>Saved Chats</div>
          {['Q4 Revenue Analysis', 'Promo Performance', 'Stockout Alert'].map(t => (
            <div key={t} style={{ color: '#444', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace', marginBottom: '10px', cursor: 'pointer', lineHeight: 1.4 }}>
              · {t}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
