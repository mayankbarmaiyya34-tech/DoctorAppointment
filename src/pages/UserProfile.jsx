import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useHealthcare } from '../context/HealthcareContext'
import AppointmentCard from '../components/AppointmentCard'
import GlassCard from '../components/GlassCard'

// ─── Shimmer animation keyframes injected once ────────────────────────────────
const shimmerCSS = `
@keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
@keyframes pulse-ring { 0%{transform:scale(1);opacity:0.4} 70%{transform:scale(1.15);opacity:0} 100%{transform:scale(1.15);opacity:0} }
@keyframes float-up { 0%{transform:translateY(0)} 50%{transform:translateY(-4px)} 100%{transform:translateY(0)} }
`

// ─── Stat chip ────────────────────────────────────────────────────────────────
function StatChip({ icon, label, value, color = 'var(--primary)', bg = 'var(--primary-light)', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{
        background: 'white',
        borderRadius: 16,
        padding: '20px 22px',
        boxShadow: '0 2px 12px -2px rgba(2,80,150,0.1)',
        border: '1px solid var(--line)',
        display: 'flex', alignItems: 'center', gap: 14,
        position: 'relative', overflow: 'hidden',
      }}
    >
      <div style={{
        width: 48, height: 48, borderRadius: 14,
        background: bg, display: 'grid', placeItems: 'center',
        fontSize: '1.35rem', flexShrink: 0,
        boxShadow: `0 4px 12px -4px ${color}44`,
      }}>{icon}</div>
      <div>
        <div style={{ fontSize: '1.7rem', fontWeight: 800, color, fontFamily: 'var(--font-heading)', lineHeight: 1 }}>{value}</div>
        <div style={{ fontSize: '0.72rem', color: 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', marginTop: 3 }}>{label}</div>
      </div>
      {/* Decorative corner accent */}
      <div style={{
        position: 'absolute', top: -10, right: -10,
        width: 50, height: 50, borderRadius: '50%',
        background: bg, opacity: 0.5
      }} />
    </motion.div>
  )
}

// ─── Info badge row ───────────────────────────────────────────────────────────
function InfoBadge({ icon, label, value }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 14,
      padding: '13px 16px', borderRadius: 12,
      background: 'var(--bg)', border: '1px solid var(--line)',
      transition: 'all 0.2s',
    }}
      onMouseOver={e => { e.currentTarget.style.background = 'var(--primary-light)'; e.currentTarget.style.borderColor = 'var(--primary-mid)' }}
      onMouseOut={e => { e.currentTarget.style.background = 'var(--bg)'; e.currentTarget.style.borderColor = 'var(--line)' }}
    >
      <div style={{
        width: 36, height: 36, borderRadius: 10,
        background: 'white', border: '1px solid var(--line)',
        display: 'grid', placeItems: 'center',
        fontSize: '1rem', flexShrink: 0,
        boxShadow: '0 1px 4px rgba(2,80,150,0.07)',
      }}>{icon}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--muted)', marginBottom: 2 }}>{label}</div>
        <div style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {value || <span style={{ color: 'var(--muted)', fontStyle: 'italic', fontWeight: 400 }}>—</span>}
        </div>
      </div>
    </div>
  )
}

// ─── Tab button ───────────────────────────────────────────────────────────────
function Tab({ active, onClick, children, count }) {
  return (
    <button onClick={onClick} style={{
      background: active ? 'var(--primary)' : 'transparent',
      color: active ? 'white' : 'var(--muted)',
      border: active ? 'none' : '1px solid var(--line)',
      borderRadius: 10, padding: '8px 18px',
      fontWeight: 600, fontSize: '0.85rem',
      cursor: 'pointer', transition: 'all 0.2s',
      display: 'flex', alignItems: 'center', gap: 8,
      fontFamily: 'var(--font-body)',
      boxShadow: active ? '0 4px 12px -2px rgba(2,132,199,0.35)' : 'none',
    }}>
      {children}
      {count !== undefined && (
        <span style={{
          background: active ? 'rgba(255,255,255,0.25)' : 'var(--primary-light)',
          color: active ? 'white' : 'var(--primary)',
          borderRadius: 999, padding: '1px 8px', fontSize: '0.75rem', fontWeight: 700,
        }}>{count}</span>
      )}
    </button>
  )
}

// ─── Role badge ───────────────────────────────────────────────────────────────
function RoleBadge({ role }) {
  const label = (role || '').replace('ROLE_', '')
  const isDoctor = label === 'DOCTOR'
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '4px 12px', borderRadius: 999,
      background: isDoctor ? '#fef3c7' : 'var(--primary-light)',
      color: isDoctor ? '#92400e' : 'var(--primary)',
      fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.04em',
      border: isDoctor ? '1px solid #fcd34d' : '1px solid var(--primary-mid)',
      textTransform: 'uppercase',
    }}>
      {isDoctor ? '⚕️' : '🧑‍⚕️'} {label || 'PATIENT'}
    </span>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function UserProfile() {
  const { currentUser, appointments, cancelAppointment } = useHealthcare()
  const [activeTab, setActiveTab] = useState('all')

  if (!currentUser) {
    return (
      <section className="section page-top" style={{ maxWidth: 560, margin: '0 auto', textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <GlassCard style={{ padding: '60px 40px' }}>
            <div style={{
              width: 72, height: 72, borderRadius: '50%',
              background: 'var(--primary-light)', border: '2px solid var(--primary-mid)',
              display: 'grid', placeItems: 'center', margin: '0 auto 20px', fontSize: '1.8rem',
              animation: 'float-up 3s ease-in-out infinite',
            }}>🔒</div>
            <h2 style={{ margin: '0 0 10px' }}>Access Denied</h2>
            <p style={{ margin: '0 0 24px', color: 'var(--muted)' }}>Please log in to view your patient profile.</p>
            <a href="/login" style={{
              display: 'inline-block', padding: '11px 28px',
              background: 'var(--gradient)', color: 'white', borderRadius: 10,
              fontWeight: 700, fontSize: '0.9rem',
            }}>Log In →</a>
          </GlassCard>
        </motion.div>
      </section>
    )
  }

  const initials = (currentUser.name || 'P').split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
  const avatarSrc = currentUser.image || currentUser.profilePictureUrl || null

  const userAppointments = appointments.filter(
    apt => apt.patientEmail?.toLowerCase() === currentUser.email?.toLowerCase()
  )

  const upcoming = userAppointments.filter(a => ['Confirmed','Pending','CONFIRMED','PENDING'].includes(a.status))
  const completed = userAppointments.filter(a => ['Completed','COMPLETED'].includes(a.status))
  const cancelled = userAppointments.filter(a => ['Cancelled','CANCELLED'].includes(a.status))

  const tabMap = {
    all: userAppointments,
    upcoming,
    completed,
    cancelled,
  }
  const visibleAppointments = tabMap[activeTab] || []

  // Greeting based on time
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <>
      <style>{shimmerCSS}</style>

      <div style={{ minHeight: '100vh' }}>

        {/* ══ HERO BANNER ══════════════════════════════════════════════════════ */}
        <div style={{
          background: 'var(--gradient)',
          padding: '48px 0 80px',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Decorative blobs */}
          {[
            { w:280, h:280, top:-80, right:-60, op:0.12 },
            { w:180, h:180, bottom:-60, left:'20%', op:0.08 },
            { w:120, h:120, top:20, left:'60%', op:0.06 },
          ].map((b, i) => (
            <div key={i} style={{
              position:'absolute', width:b.w, height:b.h, borderRadius:'50%',
              background:'white', opacity:b.op,
              top:b.top, bottom:b.bottom, left:b.left, right:b.right,
              pointerEvents:'none',
            }}/>
          ))}

          <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>

              {/* Avatar */}
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <div style={{ position: 'absolute', inset: -5, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.4)', animation: 'pulse-ring 2.5s ease-out infinite' }} />
                <div style={{
                  width: 100, height: 100, borderRadius: '50%',
                  background: 'rgba(255,255,255,0.18)',
                  backdropFilter: 'blur(10px)',
                  border: '3px solid rgba(255,255,255,0.7)',
                  display: 'grid', placeItems: 'center',
                  fontSize: '2.2rem', fontWeight: 800,
                  color: 'white', overflow: 'hidden',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                }}>
                  {avatarSrc ? (
                    <img src={avatarSrc} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.target.style.display = 'none'} />
                  ) : initials}
                </div>
              </div>

              {/* Name & greeting */}
              <div style={{ flex: 1, minWidth: 200 }}>
                <p style={{ margin: '0 0 4px', color: 'rgba(255,255,255,0.72)', fontSize: '0.85rem', fontWeight: 500 }}>
                  {greeting} 👋
                </p>
                <h1 style={{ margin: '0 0 8px', color: 'white', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontFamily: 'var(--font-heading)', fontWeight: 800, lineHeight: 1.15 }}>
                  {currentUser.name}
                </h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem' }}>✉️ {currentUser.email}</span>
                  <RoleBadge role={currentUser.role} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ══ MAIN CONTENT (pulls up over banner) ═══════════════════════════ */}
        <div style={{ maxWidth: 1100, margin: '-44px auto 0', padding: '0 24px 60px', position: 'relative', zIndex: 2 }}>

          {/* ── STATS ROW ── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 14, marginBottom: 28 }}>
            <StatChip icon="📋" label="Total Visits" value={userAppointments.length} delay={0} />
            <StatChip icon="📅" label="Upcoming" value={upcoming.length} color="#0d9488" bg="var(--teal-light)" delay={0.06} />
            <StatChip icon="✅" label="Completed" value={completed.length} color="#10b981" bg="#ecfdf5" delay={0.12} />
            <StatChip icon="✖️" label="Cancelled" value={cancelled.length} color="#ef4444" bg="#fef2f2" delay={0.18} />
          </div>

          {/* ── TWO-COLUMN LAYOUT ── */}
          <div className="profile-two-col" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,340px) 1fr', gap: 20, alignItems: 'start' }}>

            {/* LEFT — Account info card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="profile-sticky"
              style={{ position: 'sticky', top: 100 }}
            >
              <div style={{
                background: 'white', borderRadius: 20,
                boxShadow: '0 4px 24px -4px rgba(2,80,150,0.12)',
                border: '1px solid var(--line)',
                overflow: 'hidden',
              }}>
                {/* Card header */}
                <div style={{
                  padding: '20px 24px', borderBottom: '1px solid var(--line)',
                  display: 'flex', alignItems: 'center', gap: 10,
                }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: 'var(--gradient)', display: 'grid', placeItems: 'center',
                    fontSize: '1rem',
                  }}>👤</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text)' }}>Personal Information</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Your account details</div>
                  </div>
                </div>

                {/* Info fields */}
                <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <InfoBadge icon="🧑‍💼" label="Full Name" value={currentUser.name} />
                  <InfoBadge icon="✉️" label="Email Address" value={currentUser.email} />
                  <InfoBadge icon="🎖️" label="Account Role" value={(currentUser.role || '').replace('ROLE_', '')} />
                </div>

                {/* Footer note */}
                <div style={{
                  margin: '0 16px 16px',
                  padding: '12px 14px',
                  background: 'var(--primary-light)',
                  borderRadius: 12, border: '1px solid var(--primary-mid)',
                }}>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--primary-deep)', lineHeight: 1.5 }}>
                    💡 Contact support to update your email or name.
                  </p>
                </div>
              </div>

              {/* Health tip card */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.45 }}
                style={{
                  marginTop: 16,
                  background: 'linear-gradient(135deg, #0ea5e9 0%, #0d9488 100%)',
                  borderRadius: 20, padding: '22px 24px',
                  boxShadow: '0 8px 24px -4px rgba(14,165,233,0.35)',
                  color: 'white', position: 'relative', overflow: 'hidden',
                }}
              >
                <div style={{ position: 'absolute', top: -16, right: -16, width: 80, height: 80, borderRadius: '50%', background: 'rgba(255,255,255,0.12)' }} />
                <div style={{ fontSize: '1.5rem', marginBottom: 8 }}>🩺</div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 4 }}>Stay on top of your health</div>
                <div style={{ fontSize: '0.8rem', opacity: 0.85, lineHeight: 1.5 }}>
                  Regular check-ups help detect issues early and keep you in great shape.
                </div>
              </motion.div>
            </motion.div>

            {/* RIGHT — Appointments */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <div style={{
                background: 'white', borderRadius: 20,
                boxShadow: '0 4px 24px -4px rgba(2,80,150,0.12)',
                border: '1px solid var(--line)',
                overflow: 'hidden',
              }}>
                {/* Panel header */}
                <div style={{
                  padding: '20px 24px',
                  borderBottom: '1px solid var(--line)',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  flexWrap: 'wrap', gap: 12,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 10,
                      background: 'var(--gradient)', display: 'grid', placeItems: 'center', fontSize: '1rem',
                    }}>📋</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text)' }}>My Appointments</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{userAppointments.length} total records</div>
                    </div>
                  </div>
                  {/* Tabs */}
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <Tab active={activeTab === 'all'} onClick={() => setActiveTab('all')} count={userAppointments.length}>All</Tab>
                    <Tab active={activeTab === 'upcoming'} onClick={() => setActiveTab('upcoming')} count={upcoming.length}>Upcoming</Tab>
                    <Tab active={activeTab === 'completed'} onClick={() => setActiveTab('completed')} count={completed.length}>Done</Tab>
                    <Tab active={activeTab === 'cancelled'} onClick={() => setActiveTab('cancelled')} count={cancelled.length}>Cancelled</Tab>
                  </div>
                </div>

                {/* List */}
                <div style={{ padding: '16px', minHeight: 200 }}>
                  <AnimatePresence mode="wait">
                    {visibleAppointments.length > 0 ? (
                      <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22 }}
                        style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
                      >
                        {visibleAppointments.map((apt, i) => (
                          <motion.div
                            key={apt.id}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.04 }}
                          >
                            <AppointmentCard appointment={apt} onCancel={cancelAppointment} />
                          </motion.div>
                        ))}
                      </motion.div>
                    ) : (
                      <motion.div
                        key={`empty-${activeTab}`}
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        style={{ textAlign: 'center', padding: '48px 20px' }}
                      >
                        <div style={{ fontSize: '2.5rem', marginBottom: 12, animation: 'float-up 3s ease-in-out infinite' }}>
                          {activeTab === 'upcoming' ? '📅' : activeTab === 'completed' ? '✅' : activeTab === 'cancelled' ? '✖️' : '📋'}
                        </div>
                        <div style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--text)', marginBottom: 6 }}>
                          No {activeTab === 'all' ? '' : activeTab} appointments
                        </div>
                        <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.85rem' }}>
                          {activeTab === 'upcoming' ? 'Book an appointment to get started.' : 'Nothing to show here yet.'}
                        </p>
                        {activeTab !== 'all' && (
                          <button
                            onClick={() => setActiveTab('all')}
                            style={{
                              marginTop: 16, background: 'var(--primary-light)', border: 'none',
                              color: 'var(--primary)', padding: '8px 18px', borderRadius: 8,
                              fontWeight: 600, cursor: 'pointer', fontSize: '0.85rem',
                            }}
                          >View all appointments</button>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  )
}
