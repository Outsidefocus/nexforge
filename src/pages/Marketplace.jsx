import { useState } from 'react'
import { Search, Filter, Star, Heart, ShoppingCart } from 'lucide-react'
import { useStore } from '../store'

const PRODUCTS = [
  { id: 1, name: 'PS5 DualSense — Arctic Edition', price: 89, original: 120, seller: 'FrostModz', rating: 4.8, reviews: 24, category: 'controllers', condition: 'mint', img: '🎮', badge: 'HOT', color: '#00d4ff' },
  { id: 2, name: 'Xbox Series X — Full Console', price: 420, original: 499, seller: 'GearHaven', rating: 4.6, reviews: 11, category: 'consoles', condition: 'good', img: '🕹️', badge: 'DEAL', color: '#00ff88' },
  { id: 3, name: 'Switch OLED — Neon Skin Pack', price: 28, original: 40, seller: 'PixelWrap', rating: 4.9, reviews: 67, category: 'accessories', condition: 'new', img: '📱', badge: 'NEW', color: '#a855f7' },
  { id: 4, name: 'PS4 Elite Controller — Modded', price: 65, original: 80, seller: 'CyberMod', rating: 4.4, reviews: 8, category: 'controllers', condition: 'good', img: '🎮', badge: null, color: '#ff2d55' },
  { id: 5, name: 'Gaming Headset — HyperX Cloud', price: 75, original: 99, seller: 'AudioFreak', rating: 4.7, reviews: 33, category: 'accessories', condition: 'mint', img: '🎧', badge: null, color: '#ffd700' },
  { id: 6, name: 'Nintendo Switch V2 — Bundle', price: 195, original: 259, seller: 'RetroVault', rating: 4.5, reviews: 19, category: 'consoles', condition: 'good', img: '🎮', badge: 'RARE', color: '#ff2d55' },
]

const CATEGORIES = ['All', 'Consoles', 'Controllers', 'Accessories']
const CONDITIONS = ['Any', 'New', 'Mint', 'Good']

function ProductCard({ product, onAdd }) {
  const [liked, setLiked] = useState(false)
  const discount = Math.round((1 - product.price / product.original) * 100)

  return (
    <div className="card" style={{ cursor: 'pointer', position: 'relative', transition: 'all 0.25s', overflow: 'hidden' }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = product.color + '60' }}
      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.borderColor = 'var(--border)' }}>
      {product.badge && (
        <span className="badge" style={{ position: 'absolute', top: 12, left: 12, background: product.color + '25', color: product.color, border: `1px solid ${product.color}50` }}>{product.badge}</span>
      )}
      <button onClick={(e) => { e.stopPropagation(); setLiked(l => !l) }} style={{ position: 'absolute', top: 12, right: 12, background: 'var(--bg-deep)', border: '1px solid var(--border-bright)', borderRadius: 6, padding: '4px', cursor: 'pointer', color: liked ? 'var(--neon-pink)' : 'var(--text-muted)', transition: 'all 0.2s' }}>
        <Heart size={14} fill={liked ? 'currentColor' : 'none'} />
      </button>

      <div style={{ height: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3.5rem', background: 'var(--bg-deep)', borderRadius: 8, marginBottom: 16, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 50%, ${product.color}15, transparent)` }} />
        {product.img}
      </div>

      <div style={{ marginBottom: 8 }}>
        <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: 4, lineHeight: 1.3 }}>{product.name}</div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>by <span style={{ color: product.color }}>{product.seller}</span></div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
        <Star size={12} fill="var(--neon-gold)" color="var(--neon-gold)" />
        <span style={{ fontSize: '0.8rem', color: 'var(--neon-gold)', fontWeight: 600 }}>{product.rating}</span>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>({product.reviews})</span>
        <span className="badge" style={{ marginLeft: 'auto', fontSize: '0.6rem', background: 'rgba(0,255,136,0.1)', color: 'var(--neon-green)', border: '1px solid rgba(0,255,136,0.2)', textTransform: 'capitalize' }}>{product.condition}</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 900, color: product.color }}>${product.price}</span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textDecoration: 'line-through', marginLeft: 6 }}>${product.original}</span>
          <span style={{ fontSize: '0.65rem', background: 'rgba(0,255,136,0.15)', color: 'var(--neon-green)', padding: '2px 5px', borderRadius: 4, marginLeft: 6 }}>-{discount}%</span>
        </div>
        <button className="btn btn-sm" style={{ background: product.color + '20', color: product.color, border: `1px solid ${product.color}40`, padding: '6px 10px' }}
          onClick={(e) => { e.stopPropagation(); onAdd(product) }}>
          <ShoppingCart size={13} />
        </button>
      </div>
    </div>
  )
}

export default function Marketplace() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [condition, setCondition] = useState('Any')
  const [sortBy, setSortBy] = useState('price')
  const { addToCart } = useStore()

  const filtered = PRODUCTS.filter(p => {
    const matchQ = p.name.toLowerCase().includes(query.toLowerCase()) || p.seller.toLowerCase().includes(query.toLowerCase())
    const matchC = category === 'All' || p.category === category.toLowerCase()
    const matchCond = condition === 'Any' || p.condition === condition.toLowerCase()
    return matchQ && matchC && matchCond
  }).sort((a, b) => sortBy === 'price' ? a.price - b.price : b.rating - a.rating)

  return (
    <div className="page animate-fade-up">
      <div className="page-title">MARKETPLACE <span className="neon-cyan">⚡</span></div>
      <div className="page-sub">Buy and sell gaming gear from verified traders</div>

      {/* Search & Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 240 }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input className="input" style={{ paddingLeft: 38 }} placeholder="Search gear, sellers..." value={query} onChange={e => setQuery(e.target.value)} />
        </div>
        <select className="input" style={{ width: 'auto' }} value={category} onChange={e => setCategory(e.target.value)}>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select className="input" style={{ width: 'auto' }} value={condition} onChange={e => setCondition(e.target.value)}>
          {CONDITIONS.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select className="input" style={{ width: 'auto' }} value={sortBy} onChange={e => setSortBy(e.target.value)}>
          <option value="price">Price ↑</option>
          <option value="rating">Rating ↓</option>
        </select>
        <button className="btn btn-purple btn-sm" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Filter size={13} /> Filters
        </button>
      </div>

      {/* Results count */}
      <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 20, fontFamily: 'var(--font-mono)' }}>
        {filtered.length} items found
      </div>

      {/* Product Grid */}
      <div className="grid-3">
        {filtered.map(p => <ProductCard key={p.id} product={p} onAdd={addToCart} />)}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: '3rem', marginBottom: 16 }}>🔍</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem' }}>No items found</div>
        </div>
      )}

      {/* Sell your gear CTA */}
      <div style={{ marginTop: 40, padding: '32px', background: 'linear-gradient(135deg, rgba(0,212,255,0.1), rgba(168,85,247,0.1))', border: '1px solid var(--border-bright)', borderRadius: 16, textAlign: 'center' }}>
        <div style={{ fontSize: '2rem', marginBottom: 12 }}>💰</div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', marginBottom: 8 }}>Got gear to sell?</h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>List your gaming equipment and reach thousands of buyers</p>
        <button className="btn btn-cyan btn-lg">List Your Item</button>
      </div>
    </div>
  )
}
