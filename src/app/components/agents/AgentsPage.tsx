import { useState, useEffect } from 'react';
import { Activity, CheckCircle, AlertCircle, Clock, RefreshCw, ChevronDown, ChevronUp, Cpu, Zap } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface Agent {
  id: string;
  name: string;
  role: string;
  status: 'active' | 'idle' | 'error';
  successRate: number;
  avgExecutionMs: number;
  totalCalls: number;
  lastActive: string;
  logs: string[];
  performanceData: { t: number; ms: number }[];
}

const generatePerf = () =>
  Array.from({ length: 20 }, (_, i) => ({ t: i, ms: Math.floor(80 + Math.random() * 320) }));

const agents: Agent[] = [
  {
    id: 'intent', name: 'Intent Detection Agent', role: 'Identifies user intent and classifies FMCG query type',
    status: 'active', successRate: 97.8, avgExecutionMs: 124, totalCalls: 14823,
    lastActive: '0.4s ago',
    logs: [
      '[12:44:03] Intent classified: PROMOTION_ANALYSIS (confidence: 0.97)',
      '[12:44:02] Intent classified: INVENTORY_QUERY (confidence: 0.94)',
      '[12:43:58] Intent classified: REGIONAL_COMPARISON (confidence: 0.99)',
      '[12:43:51] Ambiguous query detected — fallback to GENERAL_ANALYTICS',
      '[12:43:47] Intent classified: REVENUE_TREND (confidence: 0.96)',
    ],
    performanceData: generatePerf(),
  },
  {
    id: 'sql', name: 'Text-to-SQL Agent', role: 'Converts natural language to optimized PostgreSQL queries',
    status: 'active', successRate: 94.3, avgExecutionMs: 387, totalCalls: 14823,
    lastActive: '0.4s ago',
    logs: [
      '[12:44:03] SQL generated: SELECT + 3 JOINs (0.41s)',
      '[12:44:02] Query optimized: index hint added for date_range',
      '[12:43:58] SQL generated: regional GROUP BY (0.33s)',
      '[12:43:55] Schema lookup: sales, promotions, stores',
      '[12:43:51] Fallback: simplified query due to ambiguous filter',
    ],
    performanceData: generatePerf(),
  },
  {
    id: 'validate', name: 'SQL Validation Agent', role: 'Verifies business logic and prevents invalid/dangerous queries',
    status: 'active', successRate: 99.1, avgExecutionMs: 68, totalCalls: 14823,
    lastActive: '0.4s ago',
    logs: [
      '[12:44:03] Validation PASSED — business logic OK',
      '[12:44:02] Validation PASSED — row limit enforced (10K max)',
      '[12:43:58] Validation PASSED — date range valid',
      '[12:43:54] BLOCKED: query attempted full table scan without WHERE',
      '[12:43:47] Validation PASSED — promotion join verified',
    ],
    performanceData: generatePerf(),
  },
  {
    id: 'insight', name: 'Insight Agent', role: 'Generates business insights from query results',
    status: 'active', successRate: 92.7, avgExecutionMs: 1840, totalCalls: 14823,
    lastActive: '0.4s ago',
    logs: [
      '[12:44:03] Insight generated: 3 key findings identified',
      '[12:44:01] Anomaly detected: East region -3.1% outlier flagged',
      '[12:43:58] Comparison insight: BOGO vs discount pricing analysis',
      '[12:43:52] Trend insight: RTD category 31% YoY growth',
      '[12:43:47] Revenue insight: seasonal uplift pattern confirmed',
    ],
    performanceData: generatePerf(),
  },
  {
    id: 'summary', name: 'Executive Summary Agent', role: 'Generates concise executive-ready summaries',
    status: 'idle', successRate: 98.4, avgExecutionMs: 920, totalCalls: 14823,
    lastActive: '12m ago',
    logs: [
      '[12:32:11] Summary generated: 4-section executive brief',
      '[12:29:03] Summary generated: promotional effectiveness report',
      '[12:21:47] Summary generated: inventory risk brief',
      '[12:18:33] Summary abbreviated due to low data confidence',
      '[12:14:22] Summary generated: regional comparison brief',
    ],
    performanceData: generatePerf(),
  },
];

export default function AgentsPage() {
  const [expanded, setExpanded] = useState<string | null>('intent');
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTick(t => t + 1), 3000);
    return () => clearInterval(interval);
  }, []);

  const statusConfig = {
    active: { color: '#4ade80', label: 'ACTIVE', pulse: true },
    idle: { color: '#6b6b6b', label: 'IDLE', pulse: false },
    error: { color: '#ef4444', label: 'ERROR', pulse: false },
  };

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', background: '#101010', minHeight: '100%' }}>
      {/* System monitor header */}
      <div style={{ padding: '20px 28px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Cpu size={16} color="#666" strokeWidth={1.5} />
          <span style={{ color: '#555', fontSize: '13px', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.06em' }}>AGENT MONITORING SYSTEM</span>
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', gap: '24px' }}>
          {[['Active', '4/5'], ['Queries/min', '12.4'], ['Avg Latency', '668ms'], ['Success Rate', '96.5%']].map(([label, val]) => (
            <div key={label} style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '10px', color: '#444', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</div>
              <div style={{ fontSize: '16px', fontWeight: 700, color: '#fff', fontFamily: 'JetBrains Mono, monospace', marginTop: '2px' }}>{val}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Agents list */}
      <div style={{ padding: '20px 28px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
        {agents.map(agent => {
          const sc = statusConfig[agent.status];
          const isOpen = expanded === agent.id;

          return (
            <div key={agent.id} style={{
              border: `1px solid ${isOpen ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.04)'}`,
              borderRadius: '3px',
              overflow: 'hidden',
              background: isOpen ? '#161616' : '#111',
              transition: 'all 0.2s',
            }}>
              {/* Header row */}
              <button
                onClick={() => setExpanded(isOpen ? null : agent.id)}
                style={{
                  width: '100%', background: 'none', border: 'none', cursor: 'pointer',
                  padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '16px', textAlign: 'left',
                }}
              >
                {/* Status indicator */}
                <div style={{ position: 'relative', flexShrink: 0 }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: sc.color }} />
                  {sc.pulse && (
                    <div style={{
                      position: 'absolute', inset: '-4px', borderRadius: '50%',
                      border: `1px solid ${sc.color}`,
                      opacity: 0.4,
                      animation: 'agentPulse 2s ease-in-out infinite',
                    }} />
                  )}
                </div>

                {/* Agent name & role */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ color: '#e0e0e0', fontSize: '13px', fontWeight: 600 }}>{agent.name}</span>
                    <span style={{ fontSize: '10px', fontFamily: 'JetBrains Mono, monospace', color: sc.color, letterSpacing: '0.08em' }}>{sc.label}</span>
                  </div>
                  <span style={{ color: '#444', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace' }}>{agent.role}</span>
                </div>

                {/* Metrics row */}
                <div style={{ display: 'flex', gap: '24px', flexShrink: 0 }}>
                  {[
                    ['Success', `${agent.successRate}%`],
                    ['Avg Time', `${agent.avgExecutionMs}ms`],
                    ['Total Calls', agent.totalCalls.toLocaleString()],
                    ['Last Active', agent.lastActive],
                  ].map(([label, val]) => (
                    <div key={label} style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '10px', color: '#333', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: '#aaa', fontFamily: 'JetBrains Mono, monospace' }}>{val}</div>
                    </div>
                  ))}
                </div>

                {isOpen ? <ChevronUp size={14} color="#444" /> : <ChevronDown size={14} color="#333" />}
              </button>

              {/* Expanded content */}
              {isOpen && (
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 260px', gap: '0' }}>
                    {/* Logs */}
                    <div style={{ borderRight: '1px solid rgba(255,255,255,0.04)', padding: '16px 20px' }}>
                      <div style={{ fontSize: '10px', color: '#333', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Activity size={11} color="#333" /> LIVE LOGS
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        {agent.logs.map((log, i) => (
                          <div key={i} style={{
                            padding: '8px 12px',
                            background: i === 0 ? '#1a1a1a' : 'transparent',
                            borderRadius: '2px',
                            borderLeft: i === 0 ? '2px solid #4ade80' : '2px solid transparent',
                            transition: 'all 0.3s',
                          }}>
                            <span style={{ color: i === 0 ? '#ccc' : '#444', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace', lineHeight: 1.5 }}>
                              {log}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Performance mini chart */}
                    <div style={{ padding: '16px 20px' }}>
                      <div style={{ fontSize: '10px', color: '#333', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' }}>EXECUTION TIME (ms)</div>
                      <ResponsiveContainer width="100%" height={100}>
                        <LineChart data={agent.performanceData}>
                          <Line type="monotone" dataKey="ms" stroke={agent.status === 'active' ? '#4ade80' : '#444'} strokeWidth={1.5} dot={false} />
                          <XAxis hide />
                          <YAxis hide domain={['auto', 'auto']} />
                          <Tooltip contentStyle={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '3px', fontSize: '11px', fontFamily: 'JetBrains Mono', color: '#aaa' }} formatter={(v) => [`${v}ms`, 'Time']} />
                        </LineChart>
                      </ResponsiveContainer>

                      {/* Action buttons */}
                      <div style={{ display: 'flex', gap: '6px', marginTop: '14px' }}>
                        <button style={{ flex: 1, padding: '7px', background: '#1a1a1a', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '2px', color: '#666', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace', cursor: 'pointer' }}>
                          Restart
                        </button>
                        <button style={{ flex: 1, padding: '7px', background: '#1a1a1a', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '2px', color: '#666', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace', cursor: 'pointer' }}>
                          Configure
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <style>{`
        @keyframes agentPulse {
          0% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(1.8); opacity: 0; }
          100% { transform: scale(1); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
