import { useStore } from '../store'
import { TrendingUp, Star, Package, Wrench, Palette, ShoppingBag, ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function StatCard({ label, value, sub, color, icon: Icon }) {
  return (
    <div className="card" style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: -20, right: -20, width: 80, height: 80, background: color, borderRadius: '50%', opacity: 0.08, filter: 'blur(20px)' }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-display)', letterSpacing: '0.08em' }}>{label}</div>
        <div style={{ color, opacity: 0.8 }}><Icon size={18} /></div>
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 900, color, marginBottom: 4 }}>{value}</div>
      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{sub}</div>
    </div>
  )
}

function OrderRow({ order }) {
  const statusMap = {
    'shipped': { label: 'Shipped', cls: 'badge-cyan' },
    'repair-complete': { label: 'Ready', cls: 'badge-green' },
    'processing': { label: 'Processing', cls: 'badge-purple' },
  }
  const s = statusMap[order.status]
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
      <div style={{ width: 40, height: 40, background: 'var(--bg-deep)', border: '1px solid var(--border-bright)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>📦</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, marginBottom: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{order.item}</div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>#{order.id}</div>
      </div>
      <div><span className={`badge ${s.cls}`}>{s.label}</span></div>
      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>{order.eta}</div>
    </div>
  )
}

function DesignCard({ design }) {
  return (
    <div className="card" style={{ cursor: 'pointer' }}>
      <div style={{ height: 80, borderRadius: 8, marginBottom: 12, background: `linear-gradient(135deg, ${design.colors[0]}, ${design.colors[1]})`, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>🎮</div>
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', fontWeight: 700, marginBottom: 4 }}>{design.name}</div>
      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{design.device}</div>
    </div>
  )
}

export default function Dashboard() {
  const { user, orders, savedDesigns } = useStore()
  const navigate = useNavigate()

  return (
    <div className="page animate-fade-up">
      {/* Hero greeting */}
      <div style={{ marginBottom: 40, padding: '32px', background: 'var(--bg-card)', borderRadius: 20, border: '1px solid var(--border)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(168,85,247,0.1) 0%, transparent 50%, rgba(0,212,255,0.05) 100%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: 0, right: 0, width: '40%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '6rem', opacity: 0.15 }}>🎮</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24 }}>
          <div style={{ width: 64, height: 64, background: 'var(--bg-deep)', border: '3px solid var(--neon-purple)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', boxShadow: 'var(--glow-purple)' }}>{user?.avatar}</div>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 900 }}>
              Welcome back, <span className="neon-purple">{user?.name}</span>
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 6 }}>
              <span className="badge badge-gold">LVL {user?.level}</span>
              <span className="badge badge-purple">⭐ {user?.rep} REP</span>
              <span className="badge badge-cyan">⚡ {user?.credits} CR</span>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={() => navigate('/customize')}>🎨 New Design</button>
          <button className="btn btn-cyan" onClick={() => navigate('/marketplace')}>🛒 Browse Market</button>
          <button className="btn btn-ghost" onClick={() => navigate('/repair')}>🔧 Request Repair</button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid-4" style={{ marginBottom: 32 }}>
        <StatCard label="Active Orders" value="3" sub="1 ready for pickup" color="var(--neon-cyan)" icon={Package} />
        <StatCard label="Saved Designs" value={savedDesigns.length} sub="Latest: NeonDragon" color="var(--neon-purple)" icon={Palette} />
        <StatCard label="Seller Rep" value="4.9" sub="48 reviews" color="var(--neon-gold)" icon={Star} />
        <StatCard label="Credits" value={user?.credits} sub="+250 this week" color="var(--neon-green)" icon={TrendingUp} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 24 }}>
        {/* Recent Orders */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '0.85rem', letterSpacing: '0.1em', color: 'var(--neon-cyan)' }}>RECENT ORDERS</h3>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/orders')} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>View all <ChevronRight size={12} /></button>
          </div>
          {orders.map(o => <OrderRow key={o.id} order={o} />)}
        </div>

        {/* Saved Designs */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '0.85rem', letterSpacing: '0.1em', color: 'var(--neon-purple)' }}>SAVED DESIGNS</h3>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/customize')} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>New <ChevronRight size={12} /></button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {savedDesigns.map(d => <DesignCard key={d.id} design={d} />)}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div style={{ marginTop: 32, padding: '24px', background: 'var(--bg-panel)', borderRadius: 16, border: '1px solid var(--border)' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '0.85rem', letterSpacing: '0.1em', color: 'var(--text-secondary)', marginBottom: 16 }}>QUICK ACTIONS</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
          {[
            { icon: '🔧', label: 'Track Repair', sub: 'REP-441 in progress', color: 'var(--neon-pink)', action: () => navigate('/repair') },
            { icon: '🛒', label: 'List an Item', sub: 'Sell your gear', color: 'var(--neon-cyan)', action: () => navigate('/marketplace') },
            { icon: '🎮', label: 'Customize Now', sub: '3D controller editor', color: 'var(--neon-purple)', action: () => navigate('/customize') },
            { icon: '⭐', label: 'Leave Review', sub: 'Rate your experience', color: 'var(--neon-gold)', action: () => {} },
          ].map((a, i) => (
            <button key={i} onClick={a.action} style={{ background: 'var(--bg-card)', border: `1px solid var(--border)`, borderRadius: 12, padding: '16px', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s', color: 'var(--text-primary)' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = a.color; e.currentTarget.style.transform = 'translateY(-2px)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = '' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: 8 }}>{a.icon}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', fontWeight: 700, color: a.color, marginBottom: 4 }}>{a.label}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{a.sub}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
