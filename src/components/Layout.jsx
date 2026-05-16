import { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import { LayoutDashboard, ShoppingBag, Wrench, Palette, ShoppingCart, Package, Bell, LogOut, Menu, X, Zap } from 'lucide-react'

const NAV = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard', color: 'var(--neon-purple)' },
  { to: '/marketplace', icon: ShoppingBag, label: 'Marketplace', color: 'var(--neon-cyan)' },
  { to: '/repair', icon: Wrench, label: 'Repair', color: 'var(--neon-pink)' },
  { to: '/customize', icon: Palette, label: 'Customizer', color: 'var(--neon-green)' },
  { to: '/cart', icon: ShoppingCart, label: 'Cart', color: 'var(--neon-gold)' },
  { to: '/orders', icon: Package, label: 'Orders', color: 'var(--neon-cyan)' },
]

export default function Layout() {
  const { user, notifications, cart, markAllRead, setUser } = useStore()
  const [notifOpen, setNotifOpen] = useState(false)
  const [sideOpen, setSideOpen] = useState(false)
  const navigate = useNavigate()
  const unread = notifications.filter(n => !n.read).length

  const handleLogout = () => { setUser(null); navigate('/auth') }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <aside style={{
        width: sideOpen || window.innerWidth > 1024 ? 240 : 72,
        background: 'var(--bg-panel)',
        borderRight: '1px solid var(--border)',
        display: 'flex', flexDirection: 'column',
        position: 'fixed', top: 0, left: 0, height: '100vh',
        zIndex: 100, transition: 'width 0.3s ease',
        overflow: 'hidden',
      }}>
        {/* Logo */}
        <div style={{ padding: '20px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg, var(--neon-pink), var(--neon-purple))', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 0 20px rgba(255,45,85,0.5)' }}>
            <Zap size={20} color="#fff" />
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 900, letterSpacing: '0.1em', whiteSpace: 'nowrap', background: 'linear-gradient(135deg, var(--neon-pink), var(--neon-purple))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>NEXFORGE</span>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '16px 8px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {NAV.map(({ to, icon: Icon, label, color }) => (
            <NavLink key={to} to={to} end={to === '/'} style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 12px', borderRadius: 8,
              textDecoration: 'none', transition: 'all 0.2s',
              background: isActive ? `${color}18` : 'transparent',
              border: isActive ? `1px solid ${color}40` : '1px solid transparent',
              color: isActive ? color : 'var(--text-secondary)',
              fontFamily: 'var(--font-display)', fontSize: '0.7rem', fontWeight: 600,
              letterSpacing: '0.08em', whiteSpace: 'nowrap',
            })}>
              <Icon size={18} style={{ flexShrink: 0 }} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* User */}
        <div style={{ padding: '16px', borderTop: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 36, height: 36, background: 'var(--bg-card)', border: '2px solid var(--neon-purple)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', flexShrink: 0 }}>{user?.avatar}</div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.65rem', fontWeight: 700, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--neon-gold)' }}>⚡ {user?.credits} CR</div>
            </div>
            <button onClick={handleLogout} className="btn btn-ghost btn-sm" style={{ padding: '4px 8px', flexShrink: 0 }}><LogOut size={14} /></button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div style={{ marginLeft: 72, flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        {/* Topbar */}
        <header style={{ height: 64, background: 'var(--bg-panel)', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 24px', gap: 12, position: 'sticky', top: 0, zIndex: 90 }}>
          <button onClick={() => setSideOpen(o => !o)} className="btn btn-ghost btn-sm" style={{ padding: '6px 10px' }}>
            {sideOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
          <div style={{ flex: 1 }} />
          {/* Cart */}
          <NavLink to="/cart" style={{ textDecoration: 'none', position: 'relative' }}>
            <button className="btn btn-ghost btn-sm" style={{ padding: '6px 10px' }}>
              <ShoppingCart size={16} />
              {cart.length > 0 && <span style={{ position: 'absolute', top: -4, right: -4, width: 16, height: 16, background: 'var(--neon-pink)', borderRadius: '50%', fontSize: '0.6rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{cart.length}</span>}
            </button>
          </NavLink>
          {/* Notifications */}
          <div style={{ position: 'relative' }}>
            <button className="btn btn-ghost btn-sm" style={{ padding: '6px 10px', position: 'relative' }} onClick={() => { setNotifOpen(o => !o); markAllRead() }}>
              <Bell size={16} />
              {unread > 0 && <span style={{ position: 'absolute', top: -4, right: -4, width: 16, height: 16, background: 'var(--neon-purple)', borderRadius: '50%', fontSize: '0.6rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{unread}</span>}
            </button>
            {notifOpen && (
              <div style={{ position: 'absolute', top: 48, right: 0, width: 320, background: 'var(--bg-card)', border: '1px solid var(--border-bright)', borderRadius: 12, overflow: 'hidden', zIndex: 200 }}>
                <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', fontFamily: 'var(--font-display)', fontSize: '0.7rem', letterSpacing: '0.1em', color: 'var(--neon-purple)' }}>NOTIFICATIONS</div>
                {notifications.map(n => (
                  <div key={n.id} style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', background: n.read ? 'transparent' : 'rgba(168,85,247,0.05)' }}>
                    <div style={{ fontSize: '0.9rem', marginBottom: 4 }}>{n.text}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{n.time}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div style={{ width: 36, height: 36, background: 'var(--bg-card)', border: '2px solid var(--neon-purple)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', cursor: 'pointer' }}>{user?.avatar}</div>
        </header>

        {/* Page content */}
        <main style={{ flex: 1 }}>
          <Outlet />
        </main>
      </div>

      {/* Notif overlay close */}
      {notifOpen && <div style={{ position: 'fixed', inset: 0, zIndex: 190 }} onClick={() => setNotifOpen(false)} />}
    </div>
  )
}
