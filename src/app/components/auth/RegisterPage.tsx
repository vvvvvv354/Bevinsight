import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Zap, ArrowRight, Check } from 'lucide-react';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', org: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    navigate('/login');
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '10px 14px',
    background: '#fff',
    border: '1px solid rgba(0,0,0,0.12)',
    borderRadius: '3px',
    fontSize: '14px',
    fontFamily: 'Inter, sans-serif',
    color: '#0a0a0a',
    outline: 'none',
    boxSizing: 'border-box',
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0a0a',
      display: 'grid',
      gridTemplateColumns: '1fr 480px 1fr',
      gridTemplateRows: '1fr',
      fontFamily: 'Inter, sans-serif',
    }}>
      {/* Background grid */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      <div style={{ gridColumn: '2', position: 'relative', zIndex: 1, padding: '48px 0' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '48px' }}>
          <div style={{ width: '32px', height: '32px', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Zap size={16} color="#0a0a0a" strokeWidth={2.5} />
          </div>
          <span style={{ color: '#fff', fontSize: '14px', fontWeight: 600 }}>BevInsight AI</span>
          <div style={{ flex: 1 }} />
          <Link to="/login" style={{ color: '#555', fontSize: '12px', textDecoration: 'none', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.06em' }}>← SIGN IN</Link>
        </div>

        {/* Card */}
        <div style={{ background: '#f5f5f5', padding: '40px', borderRadius: '4px' }}>
          <div style={{ marginBottom: '32px' }}>
            <h1 style={{ color: '#0a0a0a', fontSize: '22px', fontWeight: 700, letterSpacing: '-0.01em', marginBottom: '6px' }}>Request Access</h1>
            <p style={{ color: '#777', fontSize: '13px' }}>Create your enterprise analytics account</p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#333', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '7px', fontFamily: 'JetBrains Mono, monospace' }}>Full Name</label>
                <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="James Doe" style={inputStyle} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#333', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '7px', fontFamily: 'JetBrains Mono, monospace' }}>Organization</label>
                <input required value={form.org} onChange={e => setForm({ ...form, org: e.target.value })} placeholder="Acme Corp" style={inputStyle} />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#333', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '7px', fontFamily: 'JetBrains Mono, monospace' }}>Work Email</label>
              <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="analyst@company.com" style={inputStyle} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#333', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '7px', fontFamily: 'JetBrains Mono, monospace' }}>Password</label>
              <input required type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Min. 8 characters" style={inputStyle} />
            </div>

            <button type="submit" disabled={loading} style={{
              width: '100%', padding: '12px',
              background: loading ? '#555' : '#0a0a0a',
              color: '#fff', border: 'none', borderRadius: '3px',
              fontSize: '13px', fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              marginTop: '8px', letterSpacing: '0.02em',
            }}>
              {loading ? 'Creating account...' : <>Create Account <ArrowRight size={14} /></>}
            </button>
          </form>
        </div>

        {/* Features */}
        <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {['Natural language querying over FMCG datasets', 'AI-generated SQL with full transparency', 'Executive dashboards & automated reports'].map(f => (
            <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '18px', height: '18px', background: '#1e1e1e', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Check size={10} color="#fff" strokeWidth={2.5} />
              </div>
              <span style={{ color: '#555', fontSize: '12px' }}>{f}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
