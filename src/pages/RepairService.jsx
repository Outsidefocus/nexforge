import { useState } from 'react'
import { useStore } from '../store'
import { CheckCircle, Clock, Wrench, Package, ChevronRight } from 'lucide-react'

const DEVICES = [
  { id: 'ps5', label: 'PlayStation 5', icon: '🎮' },
  { id: 'ps4', label: 'PlayStation 4', icon: '🎮' },
  { id: 'xbox-sx', label: 'Xbox Series X/S', icon: '🕹️' },
  { id: 'xbox-one', label: 'Xbox One', icon: '🕹️' },
  { id: 'switch', label: 'Nintendo Switch', icon: '📱' },
  { id: 'controller', label: 'Controller', icon: '🎮' },
]

const ISSUES = [
  { id: 'hdmi', label: 'HDMI Port', icon: '📺', price: 45, time: '2-3 days' },
  { id: 'fan', label: 'Fan / Overheating', icon: '🌡️', price: 55, time: '1-2 days' },
  { id: 'disc', label: 'Disc Drive', icon: '💿', price: 80, time: '3-5 days' },
  { id: 'controller-drift', label: 'Stick Drift', icon: '🕹️', price: 30, time: '1-2 days' },
  { id: 'button', label: 'Button Repair', icon: '🔘', price: 25, time: '1 day' },
  { id: 'power', label: 'Power Issue', icon: '⚡', price: 65, time: '2-4 days' },
  { id: 'battery', label: 'Battery Replace', icon: '🔋', price: 35, time: '1-2 days' },
  { id: 'other', label: 'Other / Diagnostic', icon: '🔍', price: 20, time: '1 day' },
]

const STATUS_STEPS = [
  { key: 'received', label: 'Received', icon: Package },
  { key: 'diagnosed', label: 'Diagnosed', icon: CheckCircle },
  { key: 'in-progress', label: 'In Repair', icon: Wrench },
  { key: 'complete', label: 'Complete', icon: CheckCircle },
]

function RepairTracker({ request }) {
  const stepIdx = STATUS_STEPS.findIndex(s => s.key === request.status)
  return (
    <div className="card" style={{ marginBottom: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', color: 'var(--neon-cyan)', marginBottom: 4 }}>#{request.id}</div>
          <div style={{ fontWeight: 700, fontSize: '1rem' }}>{request.device} — {request.issue}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Submitted: {request.submitted}</div>
        </div>
        <span className="badge badge-pink">IN PROGRESS</span>
      </div>
      <div style={{ display: 'flex', gap: 0 }}>
        {STATUS_STEPS.map((step, i) => {
          const done = i <= stepIdx
          const active = i === stepIdx
          const Icon = step.icon
          return (
            <div key={step.key} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
              {i < STATUS_STEPS.length - 1 && (
                <div style={{ position: 'absolute', top: 16, left: '50%', width: '100%', height: 2, background: done && i < stepIdx ? 'var(--neon-cyan)' : 'var(--border)', transition: 'background 0.5s', zIndex: 0 }} />
              )}
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: done ? (active ? 'var(--neon-cyan)' : 'rgba(0,212,255,0.2)') : 'var(--bg-deep)', border: `2px solid ${done ? 'var(--neon-cyan)' : 'var(--border)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1, boxShadow: active ? '0 0 15px rgba(0,212,255,0.5)' : 'none', transition: 'all 0.3s' }}>
                <Icon size={14} color={done ? (active ? '#000' : 'var(--neon-cyan)') : 'var(--text-muted)'} />
              </div>
              <div style={{ fontSize: '0.65rem', marginTop: 6, color: done ? 'var(--neon-cyan)' : 'var(--text-muted)', fontFamily: 'var(--font-display)', letterSpacing: '0.05em', textAlign: 'center' }}>{step.label}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function RepairService() {
  const { repairRequests } = useStore()
  const [step, setStep] = useState(1)
  const [selectedDevice, setSelectedDevice] = useState(null)
  const [selectedIssue, setSelectedIssue] = useState(null)
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (selectedDevice && selectedIssue) setSubmitted(true)
  }

  return (
    <div className="page animate-fade-up">
      <div className="page-title">REPAIR <span className="neon-pink">🔧</span> SERVICE</div>
      <div className="page-sub">Professional repairs by certified technicians — fast turnaround guaranteed</div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24, alignItems: 'start' }}>
        {/* Main form */}
        <div>
          {/* Active repairs */}
          {repairRequests.length > 0 && (
            <div style={{ marginBottom: 32 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '0.85rem', letterSpacing: '0.1em', color: 'var(--neon-pink)', marginBottom: 16 }}>ACTIVE REPAIRS</h3>
              {repairRequests.map(r => <RepairTracker key={r.id} request={r} />)}
            </div>
          )}

          {/* Request form */}
          <div className="card glow-border-pink" style={{ padding: 0, overflow: 'hidden' }}>
            {/* Steps header */}
            <div style={{ display: 'flex', borderBottom: '1px solid var(--border)', background: 'var(--bg-deep)' }}>
              {['Select Device', 'Choose Issue', 'Details & Submit'].map((s, i) => (
                <div key={i} style={{ flex: 1, padding: '14px 12px', textAlign: 'center', fontFamily: 'var(--font-display)', fontSize: '0.65rem', letterSpacing: '0.08em', cursor: 'pointer', color: step === i + 1 ? 'var(--neon-pink)' : 'var(--text-muted)', borderBottom: step === i + 1 ? '2px solid var(--neon-pink)' : '2px solid transparent', transition: 'all 0.2s' }}
                  onClick={() => step > i + 1 && setStep(i + 1)}>
                  <span style={{ marginRight: 6, opacity: step > i + 1 ? 1 : 0.5 }}>{i + 1}.</span>{s}
                </div>
              ))}
            </div>

            <div style={{ padding: 24 }}>
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                  <div style={{ fontSize: '4rem', marginBottom: 16 }}>✅</div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--neon-green)', marginBottom: 8 }}>REQUEST SUBMITTED!</h3>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>Your repair ID: <span className="neon-cyan" style={{ fontFamily: 'var(--font-mono)' }}>REP-{Math.floor(Math.random()*900)+100}</span></p>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: 24 }}>Estimated repair time: <strong style={{ color: 'var(--text-primary)' }}>{ISSUES.find(i => i.id === selectedIssue)?.time}</strong></p>
                  <button className="btn btn-ghost" onClick={() => { setSubmitted(false); setStep(1); setSelectedDevice(null); setSelectedIssue(null); setNotes('') }}>Submit Another</button>
                </div>
              ) : step === 1 ? (
                <>
                  <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 16, letterSpacing: '0.1em' }}>WHAT DEVICE NEEDS REPAIR?</h4>
                  <div className="grid-3">
                    {DEVICES.map(d => (
                      <button key={d.id} onClick={() => setSelectedDevice(d.id)} style={{ padding: '16px 12px', background: selectedDevice === d.id ? 'rgba(255,45,85,0.1)' : 'var(--bg-deep)', border: `1px solid ${selectedDevice === d.id ? 'var(--neon-pink)' : 'var(--border)'}`, borderRadius: 10, cursor: 'pointer', transition: 'all 0.2s', textAlign: 'center', color: 'var(--text-primary)', boxShadow: selectedDevice === d.id ? '0 0 15px rgba(255,45,85,0.2)' : 'none' }}>
                        <div style={{ fontSize: '2rem', marginBottom: 8 }}>{d.icon}</div>
                        <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.65rem', letterSpacing: '0.05em', color: selectedDevice === d.id ? 'var(--neon-pink)' : 'var(--text-secondary)' }}>{d.label}</div>
                      </button>
                    ))}
                  </div>
                  <button className="btn btn-primary" style={{ marginTop: 20 }} disabled={!selectedDevice} onClick={() => setStep(2)}>
                    Next <ChevronRight size={14} style={{ display: 'inline' }} />
                  </button>
                </>
              ) : step === 2 ? (
                <>
                  <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 16, letterSpacing: '0.1em' }}>WHAT'S THE ISSUE?</h4>
                  <div className="grid-2">
                    {ISSUES.map(iss => (
                      <button key={iss.id} onClick={() => setSelectedIssue(iss.id)} style={{ padding: '16px', background: selectedIssue === iss.id ? 'rgba(255,45,85,0.1)' : 'var(--bg-deep)', border: `1px solid ${selectedIssue === iss.id ? 'var(--neon-pink)' : 'var(--border)'}`, borderRadius: 10, cursor: 'pointer', transition: 'all 0.2s', textAlign: 'left', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: 12 }}>
                        <span style={{ fontSize: '1.5rem' }}>{iss.icon}</span>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '0.9rem', color: selectedIssue === iss.id ? 'var(--neon-pink)' : 'var(--text-primary)' }}>{iss.label}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>from ${iss.price} · {iss.time}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
                    <button className="btn btn-ghost" onClick={() => setStep(1)}>Back</button>
                    <button className="btn btn-primary" disabled={!selectedIssue} onClick={() => setStep(3)}>Next <ChevronRight size={14} style={{ display: 'inline' }} /></button>
                  </div>
                </>
              ) : (
                <>
                  <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 16, letterSpacing: '0.1em' }}>ADDITIONAL DETAILS</h4>
                  <textarea className="input" placeholder="Describe the issue in more detail... (optional)" value={notes} onChange={e => setNotes(e.target.value)} style={{ minHeight: 120, resize: 'vertical' }} />
                  <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
                    <button className="btn btn-ghost" onClick={() => setStep(2)}>Back</button>
                    <button className="btn btn-primary btn-lg" onClick={handleSubmit}>Submit Request</button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar summary */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Order summary */}
          <div className="card glow-border-cyan">
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', color: 'var(--neon-cyan)', marginBottom: 16, letterSpacing: '0.1em' }}>REPAIR SUMMARY</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Device</span>
                <span>{selectedDevice ? DEVICES.find(d => d.id === selectedDevice)?.label : '—'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Issue</span>
                <span>{selectedIssue ? ISSUES.find(i => i.id === selectedIssue)?.label : '—'}</span>
              </div>
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12, display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Est. Cost</span>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--neon-cyan)' }}>{selectedIssue ? `from $${ISSUES.find(i => i.id === selectedIssue)?.price}` : '—'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Turnaround</span>
                <span style={{ color: 'var(--neon-green)' }}>{selectedIssue ? ISSUES.find(i => i.id === selectedIssue)?.time : '—'}</span>
              </div>
            </div>
          </div>

          {/* Why us */}
          <div className="card">
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', color: 'var(--neon-purple)', marginBottom: 14, letterSpacing: '0.1em' }}>WHY NEXFORGE REPAIRS</h4>
            {['90-day repair warranty', 'Certified technicians', 'OEM parts only', 'Real-time status updates', 'Free return shipping'].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: i < 4 ? '1px solid var(--border)' : 'none', fontSize: '0.85rem' }}>
                <span style={{ color: 'var(--neon-green)' }}>✓</span> {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
