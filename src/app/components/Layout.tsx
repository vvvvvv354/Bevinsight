import { Outlet, NavLink, useNavigate } from 'react-router';
import {
  LayoutDashboard, MessageSquare, FileText, Database, Lightbulb,
  Activity, Code2, Settings, User, LogOut, Bell, ChevronRight, Zap
} from 'lucide-react';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/chat', icon: MessageSquare, label: 'AI Chat' },
  { to: '/reports', icon: FileText, label: 'Reports' },
  { to: '/datasets', icon: Database, label: 'Datasets' },
  { to: '/insights', icon: Lightbulb, label: 'Insights' },
  { to: '/agents', icon: Activity, label: 'AI Agents' },
  { to: '/sql', icon: Code2, label: 'SQL Center' },
];

const adminItems = [
  { to: '/admin', icon: Settings, label: 'Admin Panel' },
  { to: '/profile', icon: User, label: 'Profile' },
];

interface LayoutProps {
  onLogout: () => void;
}

export default function Layout({ onLogout }: LayoutProps) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100%', overflow: 'hidden', background: '#f5f5f5' }}>
      {/* Sidebar */}
      <aside style={{
        width: '220px',
        minWidth: '220px',
        background: '#0a0a0a',
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        borderRight: '1px solid rgba(255,255,255,0.06)',
      }}>
        {/* Logo */}
        <div style={{
          padding: '24px 20px 20px',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '28px', height: '28px', background: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Zap size={14} color="#0a0a0a" strokeWidth={2.5} />
            </div>
            <div>
              <div style={{ color: '#fff', fontSize: '13px', fontWeight: 600, letterSpacing: '0.02em', fontFamily: 'Inter, sans-serif' }}>BevInsight</div>
              <div style={{ color: '#555', fontSize: '10px', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.08em', marginTop: '1px' }}>AI ANALYTICS</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '12px 10px', overflowY: 'auto' }}>
          <div style={{ marginBottom: '20px' }}>
            {navItems.map(({ to, icon: Icon, label }) => (
              <NavLink key={to} to={to} style={{ textDecoration: 'none' }}>
                {({ isActive }) => (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px 10px',
                    marginBottom: '2px',
                    borderRadius: '3px',
                    background: isActive ? '#1e1e1e' : 'transparent',
                    borderLeft: isActive ? '2px solid #fff' : '2px solid transparent',
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}>
                    <Icon size={15} color={isActive ? '#fff' : '#555'} strokeWidth={1.8} />
                    <span style={{
                      color: isActive ? '#fff' : '#666',
                      fontSize: '13px',
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: isActive ? 500 : 400,
                      letterSpacing: '0.01em',
                    }}>{label}</span>
                  </div>
                )}
              </NavLink>
            ))}
          </div>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '12px' }}>
            <div style={{ color: '#333', fontSize: '10px', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.1em', padding: '4px 10px 8px', textTransform: 'uppercase' }}>System</div>
            {adminItems.map(({ to, icon: Icon, label }) => (
              <NavLink key={to} to={to} style={{ textDecoration: 'none' }}>
                {({ isActive }) => (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px 10px',
                    marginBottom: '2px',
                    borderRadius: '3px',
                    background: isActive ? '#1e1e1e' : 'transparent',
                    borderLeft: isActive ? '2px solid #fff' : '2px solid transparent',
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}>
                    <Icon size={15} color={isActive ? '#fff' : '#555'} strokeWidth={1.8} />
                    <span style={{ color: isActive ? '#fff' : '#666', fontSize: '13px', fontFamily: 'Inter, sans-serif', fontWeight: isActive ? 500 : 400 }}>{label}</span>
                  </div>
                )}
              </NavLink>
            ))}
          </div>
        </nav>

        {/* User footer */}
        <div style={{
          padding: '14px 10px',
          borderTop: '1px solid rgba(255,255,255,0.06)',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '8px 10px',
            borderRadius: '3px',
            cursor: 'pointer',
          }}>
            <div style={{
              width: '28px', height: '28px', borderRadius: '50%',
              background: '#2a2a2a',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '1px solid #333',
            }}>
              <span style={{ color: '#aaa', fontSize: '11px', fontFamily: 'Inter, sans-serif', fontWeight: 600 }}>JD</span>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ color: '#ccc', fontSize: '12px', fontFamily: 'Inter, sans-serif', fontWeight: 500 }}>James Doe</div>
              <div style={{ color: '#444', fontSize: '10px', fontFamily: 'JetBrains Mono, monospace' }}>Analyst</div>
            </div>
            <button
              onClick={handleLogout}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '2px' }}
              title="Logout"
            >
              <LogOut size={13} color="#444" strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
        {/* Top bar */}
        <header style={{
          height: '52px',
          background: '#ffffff',
          borderBottom: '1px solid rgba(0,0,0,0.08)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 24px',
          gap: '12px',
          flexShrink: 0,
        }}>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ChevronRight size={13} color="#bbb" />
            <span style={{ fontSize: '12px', color: '#bbb', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.04em' }}>bevinsight.ai</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ position: 'relative' }}>
              <Bell size={16} color="#666" strokeWidth={1.8} style={{ cursor: 'pointer' }} />
              <div style={{
                position: 'absolute', top: '-3px', right: '-3px',
                width: '7px', height: '7px', background: '#0a0a0a', borderRadius: '50%',
                border: '1.5px solid #fff',
              }} />
            </div>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              padding: '5px 12px',
              border: '1px solid rgba(0,0,0,0.1)',
              borderRadius: '3px',
              cursor: 'pointer',
            }}>
              <div style={{
                width: '22px', height: '22px', borderRadius: '50%',
                background: '#0a0a0a',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ color: '#fff', fontSize: '9px', fontFamily: 'Inter, sans-serif', fontWeight: 600 }}>JD</span>
              </div>
              <span style={{ fontSize: '12px', color: '#333', fontFamily: 'Inter, sans-serif', fontWeight: 500 }}>James Doe</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main style={{ flex: 1, overflowY: 'auto', minHeight: 0 }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
