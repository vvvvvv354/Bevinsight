import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { Eye, EyeOff, Zap, ArrowRight } from 'lucide-react';

interface LoginPageProps {
  onLogin: () => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    onLogin();
    navigate('/dashboard');
  };

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      height: '100vh',
      fontFamily: 'Inter, sans-serif',
    }}>
      {/* Left — brand panel */}
      <div style={{
        background: '#0a0a0a',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '48px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Grid texture */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }} />

        {/* Logo */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '36px', height: '36px', background: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Zap size={18} color="#0a0a0a" strokeWidth={2.5} />
          </div>
          <div>
            <div style={{ color: '#fff', fontSize: '16px', fontWeight: 600, letterSpacing: '0.01em' }}>BevInsight AI</div>
            <div style={{ color: '#444', fontSize: '10px', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.12em' }}>ENTERPRISE ANALYTICS</div>
          </div>
        </div>

        {/* Center content */}
        <div style={{ position: 'relative' }}>
          <div style={{
            display: 'inline-block',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            padding: '6px 14px',
            marginBottom: '32px',
          }}>
            <span style={{ color: '#666', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.1em' }}>FMCG BEVERAGE ANALYTICS</span>
          </div>

          <h1 style={{
            color: '#fff',
            fontSize: '42px',
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            marginBottom: '20px',
          }}>
            Analytics<br />that answer<br />questions.
          </h1>

          <p style={{ color: '#555', fontSize: '14px', lineHeight: 1.7, maxWidth: '320px' }}>
            Ask natural language questions about your FMCG data. Get instant insights, charts, and recommendations.
          </p>

          {/* Stats row */}
          <div style={{ display: 'flex', gap: '32px', marginTop: '40px' }}>
            {[['23M+', 'Records Analyzed'], ['94%', 'Query Accuracy'], ['0.8s', 'Avg Response']].map(([val, label]) => (
              <div key={label}>
                <div style={{ color: '#fff', fontSize: '20px', fontWeight: 700, fontFamily: 'JetBrains Mono, monospace' }}>{val}</div>
                <div style={{ color: '#444', fontSize: '11px', marginTop: '3px' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div style={{ position: 'relative', color: '#333', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace' }}>
          © 2026 BevInsight AI — Enterprise License
        </div>
      </div>

      {/* Right — form panel */}
      <div style={{
        background: '#f5f5f5',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '64px 72px',
      }}>
        <div style={{ maxWidth: '360px', width: '100%' }}>
          <div style={{ marginBottom: '40px' }}>
            <h2 style={{ color: '#0a0a0a', fontSize: '24px', fontWeight: 600, letterSpacing: '-0.01em', marginBottom: '6px' }}>Sign in</h2>
            <p style={{ color: '#888', fontSize: '13px' }}>Access your analytics workspace</p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#333', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '8px', fontFamily: 'JetBrains Mono, monospace' }}>Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="analyst@company.com"
                style={{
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
                  transition: 'border-color 0.15s',
                }}
                onFocus={e => e.target.style.borderColor = '#0a0a0a'}
                onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.12)'}
              />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <label style={{ fontSize: '11px', fontWeight: 600, color: '#333', letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: 'JetBrains Mono, monospace' }}>Password</label>
                <Link to="/reset-password" style={{ fontSize: '11px', color: '#888', textDecoration: 'none' }}>Forgot password?</Link>
              </div>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPw ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  style={{
                    width: '100%',
                    padding: '10px 40px 10px 14px',
                    background: '#fff',
                    border: '1px solid rgba(0,0,0,0.12)',
                    borderRadius: '3px',
                    fontSize: '14px',
                    fontFamily: 'Inter, sans-serif',
                    color: '#0a0a0a',
                    outline: 'none',
                    boxSizing: 'border-box',
                    transition: 'border-color 0.15s',
                  }}
                  onFocus={e => e.target.style.borderColor = '#0a0a0a'}
                  onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.12)'}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                >
                  {showPw ? <EyeOff size={15} color="#888" /> : <Eye size={15} color="#888" />}
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input
                type="checkbox"
                id="remember"
                checked={remember}
                onChange={e => setRemember(e.target.checked)}
                style={{ width: '14px', height: '14px', accentColor: '#0a0a0a', cursor: 'pointer' }}
              />
              <label htmlFor="remember" style={{ fontSize: '13px', color: '#666', cursor: 'pointer', fontWeight: 400 }}>Remember me for 30 days</label>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '11px',
                background: loading ? '#333' : '#0a0a0a',
                color: '#fff',
                border: 'none',
                borderRadius: '3px',
                fontSize: '13px',
                fontWeight: 600,
                cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'background 0.15s',
                marginTop: '4px',
                letterSpacing: '0.02em',
              }}
            >
              {loading ? 'Authenticating...' : <>Sign in <ArrowRight size={14} /></>}
            </button>
          </form>

          <div style={{ marginTop: '28px', paddingTop: '24px', borderTop: '1px solid rgba(0,0,0,0.08)', textAlign: 'center' }}>
            <span style={{ fontSize: '13px', color: '#888' }}>Don't have an account? </span>
            <Link to="/register" style={{ fontSize: '13px', color: '#0a0a0a', fontWeight: 600, textDecoration: 'none' }}>Request access</Link>
          </div>

          <div style={{ marginTop: '20px', padding: '12px 16px', background: 'rgba(0,0,0,0.04)', borderRadius: '3px', border: '1px solid rgba(0,0,0,0.06)' }}>
            <div style={{ fontSize: '11px', color: '#888', fontFamily: 'JetBrains Mono, monospace', marginBottom: '4px' }}>DEMO CREDENTIALS</div>
            <div style={{ fontSize: '12px', color: '#555' }}>Email: <span style={{ color: '#0a0a0a', fontWeight: 500 }}>analyst@bevinsight.ai</span></div>
            <div style={{ fontSize: '12px', color: '#555', marginTop: '2px' }}>Password: <span style={{ color: '#0a0a0a', fontWeight: 500 }}>any password</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
