import { useState } from 'react'
import { useStore } from '../store'
import { Save, Download, Share2, RotateCcw } from 'lucide-react'

const DEVICES = [
  { id: 'ps5-controller', label: 'PS5 DualSense', icon: '🎮' },
  { id: 'xbox-controller', label: 'Xbox Controller', icon: '🕹️' },
  { id: 'switch-controller', label: 'Joy-Con', icon: '📱' },
]

const SKINS = ['none', 'carbon', 'brushed-metal', 'matte', 'glossy', 'hex-pattern']
const GRIPS = ['standard', 'rubberized', 'textured', 'ergonomic']

function ColorSwatch({ value, onChange, label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ flex: 1, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{label}</div>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 28, height: 28, borderRadius: 6, background: value, border: '2px solid rgba(255,255,255,0.15)', cursor: 'pointer', boxShadow: `0 0 10px ${value}60` }} />
        <input type="color" value={value} onChange={e => onChange(e.target.value)} style={{ position: 'absolute', opacity: 0, width: 28, height: 28, cursor: 'pointer', left: 0, top: 0 }} />
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>{value.toUpperCase()}</span>
      </div>
    </div>
  )
}

function ControllerPreview({ cfg }) {
  const skinPatterns = {
    'carbon': `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='8'%3E%3Crect width='4' height='4' fill='rgba(255,255,255,0.05)'/%3E%3Crect x='4' y='4' width='4' height='4' fill='rgba(255,255,255,0.05)'/%3E%3C/svg%3E")`,
    'hex-pattern': `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20'%3E%3Cpolygon points='10,2 18,6 18,14 10,18 2,14 2,6' fill='none' stroke='rgba(255,255,255,0.08)' stroke-width='1'/%3E%3C/svg%3E")`,
  }

  const skinStyle = skinPatterns[cfg.skin] ? { backgroundImage: skinPatterns[cfg.skin] } : {}

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', position: 'relative' }}>
      {/* Glow effect */}
      <div style={{ position: 'absolute', width: 300, height: 200, borderRadius: '50%', background: cfg.baseColor, opacity: 0.15, filter: 'blur(60px)', pointerEvents: 'none' }} />

      <svg width="320" height="220" viewBox="0 0 320 220" style={{ filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.6))' }}>
        {/* Controller body */}
        <defs>
          <radialGradient id="bodyGrad" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor={cfg.baseColor} stopOpacity="1" />
            <stop offset="100%" stopColor={cfg.baseColor} stopOpacity="0.7" />
          </radialGradient>
          <radialGradient id="gripGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={cfg.baseColor} stopOpacity="0.8" />
            <stop offset="100%" stopColor={cfg.baseColor} stopOpacity="0.5" />
          </radialGradient>
          {cfg.ledEnabled && (
            <filter id="ledGlow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          )}
        </defs>

        {/* Main body */}
        <path d="M 70 80 Q 60 40 100 35 L 220 35 Q 260 40 250 80 L 260 140 Q 265 175 230 185 L 200 185 Q 185 185 175 170 L 160 160 L 145 170 Q 135 185 120 185 L 90 185 Q 55 175 60 140 Z"
          fill="url(#bodyGrad)" stroke={cfg.accentColor} strokeWidth="1.5" opacity="0.9" />

        {/* Skin texture overlay */}
        {cfg.skin !== 'none' && cfg.skin !== 'matte' && cfg.skin !== 'glossy' && (
          <path d="M 70 80 Q 60 40 100 35 L 220 35 Q 260 40 250 80 L 260 140 Q 265 175 230 185 L 200 185 Q 185 185 175 170 L 160 160 L 145 170 Q 135 185 120 185 L 90 185 Q 55 175 60 140 Z"
            fill={cfg.skin === 'carbon' ? 'rgba(255,255,255,0.03)' : 'transparent'}
            stroke="rgba(255,255,255,0.04)" strokeWidth="4" strokeDasharray={cfg.skin === 'brushed-metal' ? '2 3' : '0'} />
        )}

        {/* Glossy sheen */}
        {cfg.skin === 'glossy' && (
          <path d="M 100 38 Q 160 30 220 38 Q 230 60 200 75 Q 160 80 120 75 Q 90 60 100 38 Z"
            fill="rgba(255,255,255,0.12)" />
        )}

        {/* Left grip */}
        <ellipse cx="88" cy="168" rx="30" ry="20" fill="url(#gripGrad)" stroke={cfg.accentColor} strokeWidth="1" />
        {/* Right grip */}
        <ellipse cx="232" cy="168" rx="30" ry="20" fill="url(#gripGrad)" stroke={cfg.accentColor} strokeWidth="1" />

        {/* Left thumbstick */}
        <circle cx="110" cy="120" r="20" fill={cfg.buttonColor} opacity="0.85" stroke="rgba(0,0,0,0.3)" strokeWidth="1" />
        <circle cx="110" cy="120" r="12" fill={cfg.buttonColor} opacity="0.6" />
        <circle cx="110" cy="120" r="5" fill="rgba(0,0,0,0.4)" />

        {/* Right thumbstick */}
        <circle cx="185" cy="135" r="18" fill={cfg.buttonColor} opacity="0.85" stroke="rgba(0,0,0,0.3)" strokeWidth="1" />
        <circle cx="185" cy="135" r="10" fill={cfg.buttonColor} opacity="0.6" />
        <circle cx="185" cy="135" r="5" fill="rgba(0,0,0,0.4)" />

        {/* D-pad */}
        <rect x="128" y="130" width="10" height="28" rx="3" fill={cfg.buttonColor} opacity="0.8" />
        <rect x="120" y="138" width="28" height="10" rx="3" fill={cfg.buttonColor} opacity="0.8" />

        {/* Face buttons (ABXY) */}
        <circle cx="218" cy="90" r="10" fill="#00d4ff" opacity="0.9" />
        <circle cx="230" cy="102" r="10" fill="#ff2d55" opacity="0.9" />
        <circle cx="218" cy="114" r="10" fill="#ffd700" opacity="0.9" />
        <circle cx="206" cy="102" r="10" fill="#00ff88" opacity="0.9" />
        <text x="218" y="94" textAnchor="middle" fontSize="9" fill="#000" fontWeight="bold">△</text>
        <text x="230" y="106" textAnchor="middle" fontSize="9" fill="#fff" fontWeight="bold">○</text>
        <text x="218" y="118" textAnchor="middle" fontSize="9" fill="#000" fontWeight="bold">✕</text>
        <text x="206" y="106" textAnchor="middle" fontSize="9" fill="#000" fontWeight="bold">□</text>

        {/* Center touchpad / home */}
        <rect x="148" y="75" width="26" height="18" rx="5" fill={cfg.accentColor} opacity="0.7" />
        <circle cx="162" cy="60" r="8" fill={cfg.accentColor} opacity="0.5" />

        {/* Bumpers */}
        <rect x="72" y="42" width="55" height="16" rx="8" fill={cfg.accentColor} opacity="0.75" stroke="rgba(0,0,0,0.2)" strokeWidth="1" />
        <rect x="193" y="42" width="55" height="16" rx="8" fill={cfg.accentColor} opacity="0.75" stroke="rgba(0,0,0,0.2)" strokeWidth="1" />

        {/* LED strip */}
        {cfg.ledEnabled && (
          <>
            <rect x="130" y="195" width="60" height="5" rx="2.5" fill={cfg.ledColor} filter="url(#ledGlow)" opacity="0.9" />
            <rect x="140" y="193" width="40" height="2" rx="1" fill={cfg.ledColor} opacity="0.4" />
          </>
        )}

        {/* Options buttons */}
        <rect x="143" y="98" width="12" height="7" rx="3" fill={cfg.accentColor} opacity="0.5" />
        <rect x="165" y="98" width="12" height="7" rx="3" fill={cfg.accentColor} opacity="0.5" />
      </svg>
    </div>
  )
}

export default function Customizer() {
  const { customizer, setCustomizer, savedDesigns } = useStore()
  const [saveName, setSaveName] = useState('')
  const [saved, setSaved] = useState(false)
  const cfg = customizer

  const handleSave = () => {
    if (saveName.trim()) {
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    }
  }

  const handleReset = () => setCustomizer({
    baseColor: '#1a0a2e', accentColor: '#ff2d55', buttonColor: '#00d4ff',
    ledColor: '#a855f7', ledEnabled: true, skin: 'carbon', grip: 'rubberized',
  })

  return (
    <div className="page animate-fade-up" style={{ padding: '24px 32px' }}>
      <div className="page-title">CUSTOMIZER <span className="neon-green">🎨</span></div>
      <div className="page-sub">Design your dream controller — real-time preview</div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24, alignItems: 'start' }}>
        {/* Preview */}
        <div>
          {/* Device selector */}
          <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
            {DEVICES.map(d => (
              <button key={d.id} onClick={() => setCustomizer({ device: d.id })} style={{ flex: 1, padding: '10px', background: cfg.device === d.id ? 'rgba(0,255,136,0.1)' : 'var(--bg-card)', border: `1px solid ${cfg.device === d.id ? 'var(--neon-green)' : 'var(--border)'}`, borderRadius: 8, cursor: 'pointer', color: cfg.device === d.id ? 'var(--neon-green)' : 'var(--text-secondary)', fontFamily: 'var(--font-display)', fontSize: '0.65rem', letterSpacing: '0.06em', transition: 'all 0.2s' }}>
                <div style={{ fontSize: '1.5rem', marginBottom: 4 }}>{d.icon}</div>
                {d.label}
              </button>
            ))}
          </div>

          {/* Preview card */}
          <div className="card glow-border-purple" style={{ position: 'relative', overflow: 'hidden', marginBottom: 16 }}>
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, rgba(168,85,247,0.08), transparent)', pointerEvents: 'none' }} />
            <ControllerPreview cfg={cfg} />
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
              {[{ label: 'Base', val: cfg.baseColor }, { label: 'Accent', val: cfg.accentColor }, { label: 'Buttons', val: cfg.buttonColor }, cfg.ledEnabled && { label: 'LED', val: cfg.ledColor }].filter(Boolean).map(c => (
                <div key={c.label} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: c.val, boxShadow: `0 0 6px ${c.val}` }} />
                  {c.label}
                </div>
              ))}
            </div>
          </div>

          {/* Saved designs preview */}
          <div style={{ display: 'flex', gap: 10 }}>
            {savedDesigns.map(d => (
              <button key={d.id} style={{ flex: 1, padding: '10px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--neon-purple)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}>
                <div style={{ width: '100%', height: 28, borderRadius: 4, background: `linear-gradient(90deg, ${d.colors[0]}, ${d.colors[1]})`, marginBottom: 6 }} />
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.65rem', color: 'var(--text-secondary)' }}>{d.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Controls panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Colors */}
          <div className="card glow-border-purple">
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', color: 'var(--neon-purple)', marginBottom: 16, letterSpacing: '0.1em' }}>🎨 COLORS</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <ColorSwatch label="Base Body" value={cfg.baseColor} onChange={v => setCustomizer({ baseColor: v })} />
              <ColorSwatch label="Accent / Trim" value={cfg.accentColor} onChange={v => setCustomizer({ accentColor: v })} />
              <ColorSwatch label="Buttons" value={cfg.buttonColor} onChange={v => setCustomizer({ buttonColor: v })} />
            </div>
          </div>

          {/* LED */}
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: cfg.ledEnabled ? 16 : 0 }}>
              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', color: 'var(--neon-cyan)', letterSpacing: '0.1em' }}>💡 LED STRIP</h4>
              <button onClick={() => setCustomizer({ ledEnabled: !cfg.ledEnabled })} style={{ width: 44, height: 24, background: cfg.ledEnabled ? 'var(--neon-purple)' : 'var(--bg-deep)', border: '1px solid var(--border-bright)', borderRadius: 12, cursor: 'pointer', transition: 'all 0.2s', position: 'relative' }}>
                <div style={{ width: 18, height: 18, background: '#fff', borderRadius: '50%', position: 'absolute', top: 2, transition: 'left 0.2s', left: cfg.ledEnabled ? 22 : 2 }} />
              </button>
            </div>
            {cfg.ledEnabled && <ColorSwatch label="LED Color" value={cfg.ledColor} onChange={v => setCustomizer({ ledColor: v })} />}
          </div>

          {/* Skin */}
          <div className="card">
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', color: 'var(--neon-pink)', marginBottom: 12, letterSpacing: '0.1em' }}>✨ SKIN TEXTURE</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {SKINS.map(s => (
                <button key={s} onClick={() => setCustomizer({ skin: s })} className={cfg.skin === s ? 'btn btn-primary btn-sm' : 'btn btn-ghost btn-sm'} style={{ textTransform: 'capitalize', letterSpacing: 0 }}>
                  {s === 'none' ? 'None' : s.replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>

          {/* Grip */}
          <div className="card">
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', color: 'var(--neon-gold)', marginBottom: 12, letterSpacing: '0.1em' }}>✋ GRIP TYPE</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {GRIPS.map(g => (
                <button key={g} onClick={() => setCustomizer({ grip: g })} className={cfg.grip === g ? 'btn btn-cyan btn-sm' : 'btn btn-ghost btn-sm'} style={{ textTransform: 'capitalize', letterSpacing: 0 }}>
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Save & Export */}
          <div className="card">
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', color: 'var(--neon-green)', marginBottom: 12, letterSpacing: '0.1em' }}>💾 SAVE DESIGN</h4>
            <input className="input" placeholder="Design name..." value={saveName} onChange={e => setSaveName(e.target.value)} style={{ marginBottom: 10 }} />
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button className="btn btn-purple" onClick={handleSave} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                <Save size={13} /> {saved ? 'Saved! ✓' : 'Save'}
              </button>
              <button className="btn btn-ghost btn-sm" title="Export" style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Download size={13} /></button>
              <button className="btn btn-ghost btn-sm" title="Share" style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Share2 size={13} /></button>
              <button className="btn btn-ghost btn-sm" title="Reset" onClick={handleReset} style={{ display: 'flex', alignItems: 'center', gap: 4 }}><RotateCcw size={13} /></button>
            </div>
          </div>

          <button className="btn btn-primary btn-lg" style={{ width: '100%' }}>
            🛒 Order This Design — from $89
          </button>
        </div>
      </div>
    </div>
  )
}
