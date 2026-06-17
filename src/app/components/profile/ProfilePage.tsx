import { useState } from 'react';
import { User, Mail, Building, Shield, Bell, Key, Save, Check } from 'lucide-react';

export default function ProfilePage() {
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    name: 'James Doe', email: 'james@bevinsight.ai',
    role: 'Analyst', org: 'BevInsight AI', phone: '+27 82 456 7890',
  });

  const handleSave = async () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '9px 12px',
    border: '1px solid rgba(0,0,0,0.1)', borderRadius: '3px',
    fontSize: '13px', fontFamily: 'Inter, sans-serif',
    color: '#0a0a0a', outline: 'none', boxSizing: 'border-box',
    background: '#fafafa',
  };

  return (
    <div style={{ padding: '28px 32px', fontFamily: 'Inter, sans-serif', background: '#f5f5f5', minHeight: '100%', maxWidth: '760px' }}>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '20px', fontWeight: 700, color: '#0a0a0a', letterSpacing: '-0.01em', marginBottom: '4px' }}>Profile Settings</h1>
        <p style={{ color: '#888', fontSize: '12px' }}>Manage your account information and preferences</p>
      </div>

      {/* Avatar section */}
      <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '3px', padding: '24px', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#0a0a0a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <span style={{ color: '#fff', fontSize: '20px', fontWeight: 700, fontFamily: 'Inter, sans-serif' }}>JD</span>
        </div>
        <div>
          <div style={{ fontSize: '16px', fontWeight: 700, color: '#0a0a0a', marginBottom: '2px' }}>James Doe</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ padding: '2px 10px', background: '#f0f0f0', borderRadius: '2px', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace', color: '#333', fontWeight: 600 }}>ANALYST</div>
            <span style={{ color: '#bbb', fontSize: '12px' }}>BevInsight AI</span>
          </div>
        </div>
        <div style={{ flex: 1 }} />
        <button style={{ padding: '8px 16px', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '3px', background: '#fff', fontSize: '12px', cursor: 'pointer', color: '#555' }}>Change Avatar</button>
      </div>

      {/* Personal info */}
      <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '3px', padding: '24px', marginBottom: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px', paddingBottom: '14px', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
          <User size={14} color="#888" strokeWidth={1.8} />
          <span style={{ fontSize: '13px', fontWeight: 600, color: '#0a0a0a' }}>Personal Information</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
          {[
            { label: 'Full Name', key: 'name', type: 'text' },
            { label: 'Phone Number', key: 'phone', type: 'tel' },
            { label: 'Email Address', key: 'email', type: 'email' },
            { label: 'Organization', key: 'org', type: 'text' },
          ].map(({ label, key, type }) => (
            <div key={key}>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#333', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '7px', fontFamily: 'JetBrains Mono, monospace' }}>{label}</label>
              <input
                type={type}
                value={form[key as keyof typeof form]}
                onChange={e => setForm(prev => ({ ...prev, [key]: e.target.value }))}
                style={inputStyle}
              />
            </div>
          ))}
        </div>
        <div style={{ marginTop: '14px' }}>
          <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#333', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '7px', fontFamily: 'JetBrains Mono, monospace' }}>Role</label>
          <input value={form.role} disabled style={{ ...inputStyle, color: '#888', cursor: 'not-allowed', background: '#f0f0f0' }} />
        </div>
      </div>

      {/* Notifications */}
      <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '3px', padding: '24px', marginBottom: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px', paddingBottom: '14px', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
          <Bell size={14} color="#888" strokeWidth={1.8} />
          <span style={{ fontSize: '13px', fontWeight: 600, color: '#0a0a0a' }}>Notification Preferences</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {[
            ['Stockout Alerts', 'Notify when SKUs drop below 7-day inventory'],
            ['Report Ready', 'Notify when scheduled reports are generated'],
            ['AI Insights', 'Weekly digest of AI-generated insights'],
            ['System Updates', 'Platform maintenance and update notifications'],
          ].map(([label, sub], i) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 500, color: '#0a0a0a', marginBottom: '2px' }}>{label}</div>
                <div style={{ fontSize: '11px', color: '#888' }}>{sub}</div>
              </div>
              <div style={{ position: 'relative' }}>
                <input type="checkbox" defaultChecked={i < 2} style={{ width: '36px', height: '20px', accentColor: '#0a0a0a', cursor: 'pointer' }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Security */}
      <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '3px', padding: '24px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px', paddingBottom: '14px', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
          <Key size={14} color="#888" strokeWidth={1.8} />
          <span style={{ fontSize: '13px', fontWeight: 600, color: '#0a0a0a' }}>Security</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {[['Current Password', 'password', '••••••••'], ['New Password', 'password', 'New password'], ['Confirm Password', 'password', 'Confirm new password']].map(([label, type, placeholder]) => (
            <div key={label}>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#333', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '7px', fontFamily: 'JetBrains Mono, monospace' }}>{label}</label>
              <input type={type} placeholder={placeholder} style={inputStyle} />
            </div>
          ))}
        </div>
      </div>

      {/* Save */}
      <button onClick={handleSave} style={{
        display: 'flex', alignItems: 'center', gap: '8px',
        padding: '11px 24px', background: saved ? '#1a1a1a' : '#0a0a0a',
        color: '#fff', border: 'none', borderRadius: '3px',
        fontSize: '13px', fontWeight: 600, cursor: 'pointer',
        transition: 'background 0.2s',
      }}>
        {saved ? <><Check size={14} /> Saved!</> : <><Save size={14} /> Save Changes</>}
      </button>
    </div>
  );
}
