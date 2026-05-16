import { useStore } from '../store'
import { Package, Truck, CheckCircle, Clock, Star } from 'lucide-react'

const STATUS_CONFIG = {
  processing: { label: 'Processing', color: 'var(--neon-purple)', step: 1, icon: Clock },
  shipped: { label: 'Shipped', color: 'var(--neon-cyan)', step: 2, icon: Truck },
  'repair-complete': { label: 'Ready', color: 'var(--neon-green)', step: 3, icon: CheckCircle },
  delivered: { label: 'Delivered', color: 'var(--neon-green)', step: 4, icon: CheckCircle },
}

const STEPS = [
  { label: 'Ordered', icon: Package },
  { label: 'Processing', icon: Clock },
  { label: 'Shipped', icon: Truck },
  { label: 'Delivered', icon: CheckCircle },
]

function OrderCard({ order }) {
  const cfg = STATUS_CONFIG[order.status] || STATUS_CONFIG.processing

  return (
    <div className="card" style={{ marginBottom: 16, overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>#{order.id}</span>
            <span className="badge" style={{ background: cfg.color + '20', color: cfg.color, border: `1px solid ${cfg.color}40` }}>{cfg.label}</span>
          </div>
          <div style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: 4 }}>{order.item}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Ordered: {order.date}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 4 }}>ETA</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: cfg.color }}>{order.eta}</div>
        </div>
      </div>

      {/* Progress */}
      <div style={{ position: 'relative', marginBottom: 8 }}>
        <div style={{ position: 'absolute', top: 16, left: '12.5%', width: '75%', height: 2, background: 'var(--border)' }} />
        <div style={{ position: 'absolute', top: 16, left: '12.5%', width: `${(cfg.step / 3) * 75}%`, height: 2, background: cfg.color, transition: 'width 1s ease', boxShadow: `0 0 8px ${cfg.color}` }} />
        <div style={{ display: 'flex', justifyContent: 'space-around', position: 'relative' }}>
          {STEPS.map((step, i) => {
            const done = i < cfg.step
            const active = i === cfg.step - 1
            const Icon = step.icon
            return (
              <div key={step.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: done ? cfg.color + '20' : 'var(--bg-deep)', border: `2px solid ${done ? cfg.color : 'var(--border)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1, boxShadow: active ? `0 0 15px ${cfg.color}60` : 'none' }}>
                  <Icon size={14} color={done ? cfg.color : 'var(--text-muted)'} />
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.6rem', letterSpacing: '0.05em', color: done ? cfg.color : 'var(--text-muted)' }}>{step.label}</div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Review prompt if delivered */}
      {order.status === 'delivered' && (
        <div style={{ marginTop: 16, padding: '12px', background: 'rgba(255,215,0,0.08)', border: '1px solid rgba(255,215,0,0.2)', borderRadius: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '0.85rem' }}>How was your order?</div>
          <div style={{ display: 'flex', gap: 4 }}>
            {[1,2,3,4,5].map(s => <Star key={s} size={18} color="var(--neon-gold)" style={{ cursor: 'pointer' }} />)}
          </div>
        </div>
      )}
    </div>
  )
}

export default function OrderTracking() {
  const { orders } = useStore()

  return (
    <div className="page animate-fade-up">
      <div className="page-title">ORDERS <span className="neon-cyan">📦</span></div>
      <div className="page-sub">Track your purchases and repair status</div>

      {/* Stats row */}
      <div className="grid-4" style={{ marginBottom: 32 }}>
        {[
          { label: 'Total Orders', value: orders.length, color: 'var(--neon-purple)' },
          { label: 'In Transit', value: orders.filter(o => o.status === 'shipped').length, color: 'var(--neon-cyan)' },
          { label: 'Ready', value: orders.filter(o => o.status === 'repair-complete').length, color: 'var(--neon-green)' },
          { label: 'Processing', value: orders.filter(o => o.status === 'processing').length, color: 'var(--neon-gold)' },
        ].map(s => (
          <div key={s.label} className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 900, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Orders list */}
      <div style={{ maxWidth: 800 }}>
        {orders.map(order => <OrderCard key={order.id} order={order} />)}
      </div>

      {orders.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: '3rem', marginBottom: 16 }}>📭</div>
          <div style={{ fontFamily: 'var(--font-display)' }}>No orders yet</div>
        </div>
      )}
    </div>
  )
}
