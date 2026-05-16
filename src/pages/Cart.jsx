import { useState } from 'react'
import { useStore } from '../store'
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function Cart() {
  const { cart, removeFromCart } = useStore()
  const [step, setStep] = useState(1)
  const [ordered, setOrdered] = useState(false)
  const navigate = useNavigate()

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const shipping = subtotal > 100 ? 0 : 9.99
  const total = subtotal + shipping

  if (ordered) return (
    <div className="page" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
      <div style={{ fontSize: '5rem', marginBottom: 24, animation: 'float 3s ease-in-out infinite' }}>🎉</div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--neon-green)', marginBottom: 12 }}>ORDER CONFIRMED!</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>Your order <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--neon-cyan)' }}>NXG-{Math.floor(Math.random()*9000)+1000}</span> is being processed</p>
      <p style={{ color: 'var(--text-muted)', marginBottom: 32 }}>Estimated delivery: 3–5 business days</p>
      <div style={{ display: 'flex', gap: 12 }}>
        <button className="btn btn-cyan" onClick={() => navigate('/orders')}>Track Order</button>
        <button className="btn btn-ghost" onClick={() => navigate('/marketplace')}>Continue Shopping</button>
      </div>
    </div>
  )

  if (cart.length === 0) return (
    <div className="page" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
      <div style={{ fontSize: '4rem', marginBottom: 20 }}>🛒</div>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', marginBottom: 12, color: 'var(--text-secondary)' }}>YOUR CART IS EMPTY</h3>
      <button className="btn btn-primary" onClick={() => navigate('/marketplace')} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <ShoppingBag size={16} /> Browse Marketplace
      </button>
    </div>
  )

  return (
    <div className="page animate-fade-up">
      <div className="page-title">CART <span className="neon-gold">🛒</span></div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 32 }}>
        {['Cart', 'Shipping', 'Payment'].map((s, i) => (
          <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', background: step === i + 1 ? 'rgba(168,85,247,0.15)' : 'var(--bg-card)', border: `1px solid ${step === i + 1 ? 'var(--neon-purple)' : 'var(--border)'}`, borderRadius: 20, fontSize: '0.75rem', fontFamily: 'var(--font-display)', color: step === i + 1 ? 'var(--neon-purple)' : step > i + 1 ? 'var(--neon-green)' : 'var(--text-muted)' }}>
              <span>{step > i + 1 ? '✓' : i + 1}</span> {s}
            </div>
            {i < 2 && <ArrowRight size={12} color="var(--text-muted)" />}
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24, alignItems: 'start' }}>
        <div>
          {step === 1 && (
            <div className="card">
              {cart.map((item, idx) => (
                <div key={item.id} style={{ display: 'flex', gap: 16, padding: '16px 0', borderBottom: idx < cart.length - 1 ? '1px solid var(--border)' : 'none', alignItems: 'center' }}>
                  <div style={{ width: 60, height: 60, background: 'var(--bg-deep)', border: '1px solid var(--border-bright)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', flexShrink: 0 }}>{item.img}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>{item.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Condition: Mint</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <button className="btn btn-ghost btn-sm" style={{ padding: '4px 8px' }}><Minus size={12} /></button>
                    <span style={{ fontFamily: 'var(--font-mono)', width: 20, textAlign: 'center' }}>{item.qty}</span>
                    <button className="btn btn-ghost btn-sm" style={{ padding: '4px 8px' }}><Plus size={12} /></button>
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--neon-cyan)', width: 60, textAlign: 'right' }}>${item.price}</div>
                  <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--neon-pink)', padding: '4px' }}>
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="card">
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', color: 'var(--neon-cyan)', marginBottom: 20, letterSpacing: '0.1em' }}>SHIPPING DETAILS</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                {['First Name', 'Last Name', 'Address', 'City', 'State / Province', 'Postal Code', 'Country', 'Phone'].map((f, i) => (
                  <div key={f} style={{ gridColumn: f === 'Address' || f === 'Country' ? 'span 2' : 'auto' }}>
                    <label style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: '0.6rem', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: 6 }}>{f.toUpperCase()}</label>
                    <input className="input" placeholder={f} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="card">
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', color: 'var(--neon-green)', marginBottom: 20, letterSpacing: '0.1em' }}>PAYMENT</h3>
              <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
                {['💳 Card', '₿ Crypto', '⚡ Credits'].map(p => (
                  <button key={p} className="btn btn-ghost btn-sm" style={{ flex: 1 }}>{p}</button>
                ))}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <label style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: '0.6rem', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: 6 }}>CARD NUMBER</label>
                  <input className="input" placeholder="1234 5678 9012 3456" />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <div>
                    <label style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: '0.6rem', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: 6 }}>EXPIRY</label>
                    <input className="input" placeholder="MM / YY" />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: '0.6rem', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: 6 }}>CVV</label>
                    <input className="input" placeholder="•••" />
                  </div>
                </div>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
            {step > 1 && <button className="btn btn-ghost" onClick={() => setStep(s => s - 1)}>← Back</button>}
            {step < 3
              ? <button className="btn btn-primary" onClick={() => setStep(s => s + 1)}>Continue →</button>
              : <button className="btn btn-primary btn-lg" onClick={() => setOrdered(true)}>🚀 PLACE ORDER — ${total.toFixed(2)}</button>
            }
          </div>
        </div>

        {/* Order summary */}
        <div className="card glow-border-cyan" style={{ position: 'sticky', top: 80 }}>
          <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', color: 'var(--neon-cyan)', marginBottom: 16, letterSpacing: '0.1em' }}>ORDER SUMMARY</h4>
          {cart.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span>{item.img}</span>
                <span style={{ color: 'var(--text-secondary)', maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</span>
              </div>
              <span>${item.price}</span>
            </div>
          ))}
          <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <span>Subtotal</span><span>${subtotal.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <span>Shipping</span>
              <span style={{ color: shipping === 0 ? 'var(--neon-green)' : 'inherit' }}>{shipping === 0 ? 'FREE' : `$${shipping}`}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-display)', fontWeight: 700, paddingTop: 10, borderTop: '1px solid var(--border)', color: 'var(--neon-cyan)', fontSize: '1rem' }}>
              <span>Total</span><span>${total.toFixed(2)}</span>
            </div>
          </div>
          {subtotal < 100 && (
            <div style={{ marginTop: 12, padding: '10px', background: 'rgba(0,255,136,0.08)', border: '1px solid rgba(0,255,136,0.2)', borderRadius: 8, fontSize: '0.75rem', color: 'var(--neon-green)' }}>
              ✓ Add ${(100 - subtotal).toFixed(2)} more for free shipping!
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
