import { useState } from 'react';
import { Link } from 'react-router';
import { Zap, ArrowRight, ArrowLeft, Mail } from 'lucide-react';

export default function ResetPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setLoading(false);
    setSent(true);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f5f5f5',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Inter, sans-serif',
      padding: '32px',
    }}>
      <div style={{ width: '100%', maxWidth: '400px' }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '48px', justifyContent: 'center' }}>
          <div style={{ width: '28px', height: '28px', background: '#0a0a0a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Zap size={14} color="#fff" strokeWidth={2.5} />
          </div>
          <span style={{ color: '#0a0a0a', fontSize: '14px', fontWeight: 600 }}>BevInsight AI</span>
        </div>

        <div style={{
          background: '#fff',
          border: '1px solid rgba(0,0,0,0.08)',
          borderRadius: '4px',
          padding: '40px',
        }}>
          {!sent ? (
            <>
              <div style={{
                width: '48px', height: '48px', background: '#0a0a0a',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '24px',
              }}>
                <Mail size={22} color="#fff" strokeWidth={1.5} />
              </div>
              <h1 style={{ color: '#0a0a0a', fontSize: '20px', fontWeight: 700, letterSpacing: '-0.01em', marginBottom: '8px' }}>Reset Password</h1>
              <p style={{ color: '#777', fontSize: '13px', lineHeight: 1.6, marginBottom: '28px' }}>
                Enter your work email and we'll send a reset link if an account exists.
              </p>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#333', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '7px', fontFamily: 'JetBrains Mono, monospace' }}>Email Address</label>
                  <input
                    type="email" required value={email} onChange={e => setEmail(e.target.value)}
                    placeholder="analyst@company.com"
                    style={{
                      width: '100%', padding: '10px 14px',
                      background: '#f5f5f5', border: '1px solid rgba(0,0,0,0.12)',
                      borderRadius: '3px', fontSize: '14px', fontFamily: 'Inter, sans-serif',
                      color: '#0a0a0a', outline: 'none', boxSizing: 'border-box',
                    }}
                  />
                </div>
                <button type="submit" disabled={loading} style={{
                  width: '100%', padding: '11px',
                  background: loading ? '#555' : '#0a0a0a', color: '#fff',
                  border: 'none', borderRadius: '3px', fontSize: '13px', fontWeight: 600,
                  cursor: loading ? 'not-allowed' : 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                }}>
                  {loading ? 'Sending...' : <>Send Reset Link <ArrowRight size={14} /></>}
                </button>
              </form>
            </>
          ) : (
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '48px', height: '48px', background: '#0a0a0a',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 24px',
              }}>
                <Mail size={22} color="#fff" strokeWidth={1.5} />
              </div>
              <h1 style={{ color: '#0a0a0a', fontSize: '20px', fontWeight: 700, marginBottom: '10px' }}>Check your inbox</h1>
              <p style={{ color: '#777', fontSize: '13px', lineHeight: 1.7 }}>
                If <strong style={{ color: '#0a0a0a' }}>{email}</strong> is registered, you'll receive a reset link within a few minutes.
              </p>
            </div>
          )}
        </div>

        <div style={{ marginTop: '24px', textAlign: 'center' }}>
          <Link to="/login" style={{ color: '#888', fontSize: '13px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <ArrowLeft size={13} /> Back to sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
