import { useState } from 'react';
import { Users, Database, Settings, FileText, Activity, Shield, Plus, Trash2, Edit, Search, CheckCircle, Clock } from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'Business User' | 'Analyst' | 'Admin';
  org: string;
  status: 'active' | 'inactive';
  lastLogin: string;
}

const users: User[] = [
  { id: '1', name: 'James Doe', email: 'james@bevinsight.ai', role: 'Admin', org: 'BevInsight', status: 'active', lastLogin: '2025-12-06 12:44' },
  { id: '2', name: 'Sarah Chen', email: 'schen@brewery.co', role: 'Analyst', org: 'Cape Brewery', status: 'active', lastLogin: '2025-12-06 11:22' },
  { id: '3', name: 'Michael Nkosi', email: 'mnkosi@distrib.co', role: 'Business User', org: 'SA Distributors', status: 'active', lastLogin: '2025-12-05 09:14' },
  { id: '4', name: 'Priya Sharma', email: 'psharma@fmcg.com', role: 'Analyst', org: 'FMCG Corp', status: 'inactive', lastLogin: '2025-11-28 15:33' },
  { id: '5', name: 'Tom Wilkins', email: 'twilkins@retail.io', role: 'Business User', org: 'Retail Group', status: 'active', lastLogin: '2025-12-06 08:45' },
];

const auditLogs = [
  { timestamp: '2025-12-06 12:44:03', user: 'James Doe', action: 'AI Query Executed', detail: 'Promotion analysis — 387ms', type: 'query' },
  { timestamp: '2025-12-06 12:01:22', user: 'Sarah Chen', action: 'Dataset Uploaded', detail: 'inventory_dec2025.csv — 94MB', type: 'data' },
  { timestamp: '2025-12-06 11:38:22', user: 'Sarah Chen', action: 'AI Query Executed', detail: 'Regional comparison — 214ms', type: 'query' },
  { timestamp: '2025-12-06 10:55:11', user: 'Admin', action: 'User Role Changed', detail: 'Priya Sharma → Analyst', type: 'admin' },
  { timestamp: '2025-12-06 09:30:00', user: 'System', action: 'Report Scheduled', detail: 'Annual FMCG Summary 2025', type: 'system' },
  { timestamp: '2025-12-06 08:00:00', user: 'System', action: 'System Health Check', detail: 'All services nominal', type: 'system' },
];

const systemHealth = [
  { service: 'API Gateway', status: 'operational', latency: '12ms', uptime: '99.98%' },
  { service: 'AI Engine (LangGraph)', status: 'operational', latency: '387ms', uptime: '99.91%' },
  { service: 'PostgreSQL (Supabase)', status: 'operational', latency: '8ms', uptime: '99.99%' },
  { service: 'Vector Store', status: 'operational', latency: '24ms', uptime: '99.95%' },
  { service: 'LangSmith Monitor', status: 'operational', latency: '—', uptime: '99.87%' },
  { service: 'Auth (JWT)', status: 'operational', latency: '4ms', uptime: '100%' },
];

const tabs = [
  { id: 'users', label: 'User Management', icon: Users },
  { id: 'datasets', label: 'Dataset Mgmt', icon: Database },
  { id: 'prompts', label: 'Prompt Config', icon: FileText },
  { id: 'agents', label: 'Agent Config', icon: Settings },
  { id: 'audit', label: 'Audit Logs', icon: Shield },
  { id: 'health', label: 'System Health', icon: Activity },
];

const roleColors: Record<User['role'], string> = {
  Admin: '#0a0a0a', Analyst: '#3d3d3d', 'Business User': '#6b6b6b',
};

export default function AdminPage() {
  const [tab, setTab] = useState('users');
  const [search, setSearch] = useState('');
  const [showAddUser, setShowAddUser] = useState(false);

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr', height: '100%', fontFamily: 'Inter, sans-serif', background: '#f5f5f5' }}>
      {/* Left tab nav — structured panel */}
      <div style={{ background: '#fff', borderRight: '1px solid rgba(0,0,0,0.08)', padding: '20px 12px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <div style={{ fontSize: '10px', color: '#bbb', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '10px', padding: '0 8px' }}>Admin Console</div>
        {tabs.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setTab(id)} style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '9px 10px', background: tab === id ? '#f5f5f5' : 'transparent',
            border: 'none', borderRadius: '3px', cursor: 'pointer', textAlign: 'left',
            borderLeft: `2px solid ${tab === id ? '#0a0a0a' : 'transparent'}`,
            transition: 'all 0.15s',
          }}>
            <Icon size={13} color={tab === id ? '#0a0a0a' : '#bbb'} strokeWidth={1.8} />
            <span style={{ fontSize: '12px', color: tab === id ? '#0a0a0a' : '#999', fontWeight: tab === id ? 600 : 400 }}>{label}</span>
          </button>
        ))}
      </div>

      {/* Main content */}
      <div style={{ padding: '24px 28px', overflowY: 'auto' }}>
        {/* User Management */}
        {tab === 'users' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#0a0a0a', marginBottom: '4px' }}>User Management</h1>
                <p style={{ color: '#888', fontSize: '12px' }}>{users.length} users across {new Set(users.map(u => u.org)).size} organizations</p>
              </div>
              <button onClick={() => setShowAddUser(true)} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', background: '#0a0a0a', color: '#fff', border: 'none', borderRadius: '3px', fontSize: '12px', fontWeight: 500, cursor: 'pointer' }}>
                <Plus size={13} /> Add User
              </button>
            </div>

            <div style={{ position: 'relative', marginBottom: '14px' }}>
              <Search size={13} color="#bbb" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users..." style={{ width: '100%', padding: '9px 12px 9px 34px', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '3px', fontSize: '13px', fontFamily: 'Inter, sans-serif', outline: 'none', background: '#fff', boxSizing: 'border-box' }} />
            </div>

            <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '3px', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                <thead>
                  <tr style={{ background: '#f8f8f8' }}>
                    {['User', 'Organization', 'Role', 'Status', 'Last Login', ''].map(h => (
                      <th key={h} style={{ padding: '11px 16px', textAlign: 'left', color: '#bbb', fontSize: '10px', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(u => (
                    <tr key={u.id} style={{ borderTop: '1px solid rgba(0,0,0,0.05)' }}>
                      <td style={{ padding: '13px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: '#0a0a0a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <span style={{ color: '#fff', fontSize: '11px', fontWeight: 700 }}>{u.name.split(' ').map(n => n[0]).join('')}</span>
                          </div>
                          <div>
                            <div style={{ fontWeight: 500, color: '#0a0a0a' }}>{u.name}</div>
                            <div style={{ fontSize: '11px', color: '#bbb', fontFamily: 'JetBrains Mono, monospace' }}>{u.email}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '13px 16px', color: '#555', fontSize: '12px' }}>{u.org}</td>
                      <td style={{ padding: '13px 16px' }}>
                        <div style={{ display: 'inline-flex', padding: '3px 10px', background: '#f0f0f0', borderRadius: '2px', border: `1px solid rgba(0,0,0,0.06)` }}>
                          <span style={{ fontSize: '11px', color: roleColors[u.role], fontFamily: 'JetBrains Mono, monospace', fontWeight: 600, letterSpacing: '0.04em' }}>{u.role}</span>
                        </div>
                      </td>
                      <td style={{ padding: '13px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: u.status === 'active' ? '#0a0a0a' : '#ccc' }} />
                          <span style={{ fontSize: '12px', color: u.status === 'active' ? '#333' : '#bbb' }}>{u.status}</span>
                        </div>
                      </td>
                      <td style={{ padding: '13px 16px', color: '#888', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace' }}>{u.lastLogin}</td>
                      <td style={{ padding: '13px 16px' }}>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}><Edit size={13} color="#bbb" /></button>
                          <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}><Trash2 size={13} color="#bbb" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Audit Logs */}
        {tab === 'audit' && (
          <div>
            <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#0a0a0a', marginBottom: '4px' }}>Audit Logs</h1>
            <p style={{ color: '#888', fontSize: '12px', marginBottom: '20px' }}>Complete activity trail — all user and system events</p>
            <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '3px', overflow: 'hidden' }}>
              {auditLogs.map((log, i) => (
                <div key={i} style={{ padding: '14px 18px', borderBottom: i < auditLogs.length - 1 ? '1px solid rgba(0,0,0,0.05)' : 'none', display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: { query: '#0a0a0a', data: '#555', admin: '#3d3d3d', system: '#bbb' }[log.type], marginTop: '6px', flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
                      <span style={{ fontSize: '13px', fontWeight: 500, color: '#0a0a0a' }}>{log.action}</span>
                      <span style={{ fontSize: '11px', color: '#bbb', fontFamily: 'JetBrains Mono, monospace' }}>{log.timestamp.split(' ')[1]}</span>
                    </div>
                    <div style={{ fontSize: '12px', color: '#888' }}>{log.user} · {log.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* System Health */}
        {tab === 'health' && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4ade80' }} />
              <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#0a0a0a' }}>System Health</h1>
            </div>
            <p style={{ color: '#888', fontSize: '12px', marginBottom: '20px' }}>All systems operational · Last checked: 0m ago</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: 'rgba(0,0,0,0.08)', border: '1px solid rgba(0,0,0,0.08)', marginBottom: '20px' }}>
              {[['Total Uptime', '99.95%'], ['Avg Latency', '87ms'], ['Queries Today', '1,284']].map(([label, val]) => (
                <div key={label} style={{ background: '#fff', padding: '20px 18px' }}>
                  <div style={{ fontSize: '10px', color: '#bbb', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>{label}</div>
                  <div style={{ fontSize: '24px', fontWeight: 700, color: '#0a0a0a', fontFamily: 'JetBrains Mono, monospace' }}>{val}</div>
                </div>
              ))}
            </div>
            <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '3px', overflow: 'hidden' }}>
              {systemHealth.map((s, i) => (
                <div key={s.service} style={{ padding: '16px 20px', borderBottom: i < systemHealth.length - 1 ? '1px solid rgba(0,0,0,0.05)' : 'none', display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <CheckCircle size={14} color="#0a0a0a" strokeWidth={1.8} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '13px', fontWeight: 500, color: '#0a0a0a' }}>{s.service}</div>
                    <div style={{ fontSize: '11px', color: '#888', fontFamily: 'JetBrains Mono, monospace', marginTop: '2px' }}>latency: {s.latency}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: '#0a0a0a', fontFamily: 'JetBrains Mono, monospace' }}>{s.uptime}</div>
                    <div style={{ fontSize: '10px', color: '#bbb', fontFamily: 'JetBrains Mono, monospace' }}>uptime</div>
                  </div>
                  <div style={{ padding: '3px 10px', background: '#f0f0f0', borderRadius: '2px' }}>
                    <span style={{ fontSize: '10px', color: '#333', fontFamily: 'JetBrains Mono, monospace', fontWeight: 600 }}>OPERATIONAL</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Prompt Management */}
        {tab === 'prompts' && (
          <div>
            <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#0a0a0a', marginBottom: '4px' }}>Prompt Management</h1>
            <p style={{ color: '#888', fontSize: '12px', marginBottom: '20px' }}>Configure AI agent system prompts and instructions</p>
            {[
              { label: 'Intent Detection Prompt', key: 'intent', current: 'You are an FMCG analytics intent classifier. Classify the user query into one of the following categories: PROMOTION_ANALYSIS, INVENTORY_QUERY, REGIONAL_COMPARISON, REVENUE_TREND, GENERAL_ANALYTICS. Return JSON with intent, confidence score, and extracted entities.' },
              { label: 'SQL Generation Prompt', key: 'sql', current: 'You are an expert PostgreSQL query generator for FMCG datasets. Given the user intent and schema context, generate an optimized SQL query. Always include proper JOINs, date filters, and GROUP BY clauses. Return only valid SQL.' },
            ].map(({ label, key, current }) => (
              <div key={key} style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '3px', padding: '18px 20px', marginBottom: '14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#0a0a0a' }}>{label}</div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button style={{ padding: '5px 12px', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '2px', background: '#fff', fontSize: '11px', cursor: 'pointer', color: '#555' }}>Edit</button>
                    <button style={{ padding: '5px 12px', border: 'none', borderRadius: '2px', background: '#0a0a0a', color: '#fff', fontSize: '11px', cursor: 'pointer' }}>Save</button>
                  </div>
                </div>
                <textarea defaultValue={current} rows={4} style={{ width: '100%', padding: '10px 12px', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '3px', fontSize: '12px', fontFamily: 'JetBrains Mono, monospace', color: '#555', resize: 'vertical', outline: 'none', boxSizing: 'border-box', background: '#fafafa', lineHeight: 1.7 }} />
              </div>
            ))}
          </div>
        )}

        {/* Dataset Management tab */}
        {tab === 'datasets' && (
          <div>
            <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#0a0a0a', marginBottom: '4px' }}>Dataset Management</h1>
            <p style={{ color: '#888', fontSize: '12px', marginBottom: '20px' }}>Manage dataset access, retention, and permissions</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', background: 'rgba(0,0,0,0.08)', border: '1px solid rgba(0,0,0,0.08)', marginBottom: '20px' }}>
              {[['Total Datasets', '5'], ['Total Size', '644 MB'], ['Total Records', '11.0M'], ['Last Update', 'Dec 6']].map(([label, val]) => (
                <div key={label} style={{ background: '#fff', padding: '18px 16px' }}>
                  <div style={{ fontSize: '10px', color: '#bbb', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>{label}</div>
                  <div style={{ fontSize: '22px', fontWeight: 700, color: '#0a0a0a', fontFamily: 'JetBrains Mono, monospace' }}>{val}</div>
                </div>
              ))}
            </div>
            <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '3px', padding: '20px', color: '#888', fontSize: '13px', textAlign: 'center' }}>
              Manage individual datasets from the <strong style={{ color: '#0a0a0a' }}>Dataset Management</strong> module in the sidebar.
            </div>
          </div>
        )}

        {/* Agent Config tab */}
        {tab === 'agents' && (
          <div>
            <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#0a0a0a', marginBottom: '4px' }}>Agent Configuration</h1>
            <p style={{ color: '#888', fontSize: '12px', marginBottom: '20px' }}>Configure AI agent parameters and thresholds</p>
            {[
              { name: 'Intent Agent', params: [['Confidence Threshold', '0.85'], ['Model', 'gemini-2.5-pro'], ['Temperature', '0.1']] },
              { name: 'SQL Agent', params: [['Max Query Complexity', 'Medium'], ['Row Limit', '10,000'], ['Timeout', '30s']] },
              { name: 'Validation Agent', params: [['Block Full Scans', 'Enabled'], ['Max Tables in JOIN', '5'], ['Require Date Filter', 'Enabled']] },
            ].map(({ name, params }) => (
              <div key={name} style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '3px', padding: '18px 20px', marginBottom: '14px' }}>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#0a0a0a', marginBottom: '14px' }}>{name}</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                  {params.map(([label, val]) => (
                    <div key={label}>
                      <div style={{ fontSize: '10px', color: '#bbb', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '6px' }}>{label}</div>
                      <input defaultValue={val} style={{ width: '100%', padding: '7px 10px', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '3px', fontSize: '13px', fontFamily: 'JetBrains Mono, monospace', color: '#333', outline: 'none', boxSizing: 'border-box' }} />
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: '14px', display: 'flex', justifyContent: 'flex-end' }}>
                  <button style={{ padding: '7px 16px', background: '#0a0a0a', color: '#fff', border: 'none', borderRadius: '3px', fontSize: '12px', cursor: 'pointer' }}>Save Config</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add User Modal */}
      {showAddUser && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }} onClick={() => setShowAddUser(false)}>
          <div style={{ background: '#fff', borderRadius: '4px', padding: '32px', width: '400px' }} onClick={e => e.stopPropagation()}>
            <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#0a0a0a', marginBottom: '20px' }}>Add New User</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[['Name', 'text', 'Full name'], ['Email', 'email', 'work@company.com'], ['Organization', 'text', 'Company name']].map(([label, type, placeholder]) => (
                <div key={label}>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#333', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px', fontFamily: 'JetBrains Mono, monospace' }}>{label}</label>
                  <input type={type} placeholder={placeholder} style={{ width: '100%', padding: '9px 12px', border: '1px solid rgba(0,0,0,0.12)', borderRadius: '3px', fontSize: '13px', fontFamily: 'Inter, sans-serif', outline: 'none', boxSizing: 'border-box' }} />
                </div>
              ))}
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#333', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px', fontFamily: 'JetBrains Mono, monospace' }}>Role</label>
                <select style={{ width: '100%', padding: '9px 12px', border: '1px solid rgba(0,0,0,0.12)', borderRadius: '3px', fontSize: '13px', fontFamily: 'Inter, sans-serif', outline: 'none', boxSizing: 'border-box' }}>
                  <option>Business User</option><option>Analyst</option><option>Admin</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                <button onClick={() => setShowAddUser(false)} style={{ flex: 1, padding: '10px', border: '1px solid rgba(0,0,0,0.12)', borderRadius: '3px', background: '#fff', fontSize: '13px', cursor: 'pointer', color: '#555' }}>Cancel</button>
                <button onClick={() => setShowAddUser(false)} style={{ flex: 1, padding: '10px', background: '#0a0a0a', color: '#fff', border: 'none', borderRadius: '3px', fontSize: '13px', fontWeight: 500, cursor: 'pointer' }}>Add User</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
