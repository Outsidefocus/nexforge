import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import { Zap, Eye, EyeOff } from 'lucide-react'

export default function Auth() {
  const [mode, setMode] = useState('login')
  const [showPw, setShowPw] = useState(false)
  const [form, setForm] = useState({ username: '', email: '', password: '' })
  const { setUser } = useStore()
  const navigate = useNavigate()

  const handleSubmit = () => {
    setUser({ id: 1, name: form.username || 'Player_One', avatar: '🎮', level: 1, rep: 5.0, credits: 500 })
    navigate('/')
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-void)', position: 'relative', overflow: 'hidden' }}>
      {/* BG effects */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(168,85,247,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '20%', left: '10%', width: 300, height: 300, background: 'var(--neon-pink)', opacity: 0.04, filter: 'blur(80px)', borderRadius: '50%', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '20%', right: '10%', width: 300, height: 300, background: 'var(--neon-cyan)', opacity: 0.04, filter: 'blur(80px)', borderRadius: '50%', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: 440, padding: '0 20px', animation: 'fadeInUp 0.5s ease forwards' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 64, height: 64, background: 'linear-gradient(135deg, var(--neon-pink), var(--neon-purple))', borderRadius: 16, marginBottom: 16, boxShadow: '0 0 40px rgba(168,85,247,0.4)' }}>
            <Zap size={32} color="#fff" />
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 900, letterSpacing: '0.15em', background: 'linear-gradient(135deg, var(--neon-pink), var(--neon-purple), var(--neon-cyan))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>NEXFORGE</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: 6 }}>Gaming Equipment Platform</div>
        </div>

        {/* Card */}
        <div className="card glow-border-purple" style={{ padding: 32 }}>
          {/* Tabs */}
          <div style={{ display: 'flex', background: 'var(--bg-deep)', borderRadius: 8, padding: 4, marginBottom: 28 }}>
            {['login', 'register'].map(m => (
              <button key={m} onClick={() => setMode(m)} style={{ flex: 1, padding: '8px', background: mode === m ? 'var(--neon-purple)' : 'transparent', border: 'none', borderRadius: 6, cursor: 'pointer', fontFamily: 'var(--font-display)', fontSize: '0.7rem', letterSpacing: '0.1em', fontWeight: 700, color: mode === m ? '#fff' : 'var(--text-muted)', transition: 'all 0.2s', textTransform: 'uppercase' }}>
                {m === 'login' ? 'Sign In' : 'Register'}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {mode === 'register' && (
              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: '0.65rem', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: 6 }}>GAMERTAG</label>
                <input className="input" placeholder="GhostRider_X" value={form.username} onChange={e => setForm(f => ({ ...f, username: e.target.value }))} />
              </div>
            )}
            <div>
              <label style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: '0.65rem', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: 6 }}>EMAIL</label>
              <input className="input" type="email" placeholder="player@nexforge.io" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
            </div>
            <div>
              <label style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: '0.65rem', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: 6 }}>PASSWORD</label>
              <div style={{ position: 'relative' }}>
                <input className="input" type={showPw ? 'text' : 'password'} placeholder="••••••••" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} style={{ paddingRight: 42 }} />
                <button onClick={() => setShowPw(s => !s)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {mode === 'login' && (
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--neon-purple)', cursor: 'pointer' }}>Forgot password?</span>
              </div>
            )}

            <button className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 8 }} onClick={handleSubmit}>
              {mode === 'login' ? '⚡ SIGN IN' : '🚀 CREATE ACCOUNT'}
            </button>

            <div style={{ display: 'flex', gap: 10, alignItems: 'center', margin: '4px 0' }}>
              <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>or continue with</span>
              <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              {['🎮 Discord', '🐦 Twitter', '🎯 Steam'].map(s => (
                <button key={s} className="btn btn-ghost" style={{ flex: 1, padding: '10px 8px', fontSize: '0.7rem' }} onClick={handleSubmit}>{s}</button>
              ))}
            </div>
          </div>
        </div>

        <p style={{ textAlign: 'center', marginTop: 20, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
          <span style={{ color: 'var(--neon-purple)', cursor: 'pointer' }} onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
            {mode === 'login' ? 'Register now' : 'Sign in'}
          </span>
        </p>
      </div>
    </div>
  )
}
