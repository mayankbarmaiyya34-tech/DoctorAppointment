import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useHealthcare } from '../context/HealthcareContext'
import AppointmentCard from '../components/AppointmentCard'
import GlassCard from '../components/GlassCard'
import { 
  HiUser, 
  HiMail, 
  HiShieldCheck, 
  HiClipboardList, 
  HiCalendar, 
  HiCheckCircle, 
  HiXCircle, 
  HiLockClosed,
  HiOutlineUser,
  HiOutlineMail,
  HiOutlineShieldCheck
} from 'react-icons/hi'
import { FaStethoscope } from 'react-icons/fa'

// ─── Premium healthcare-style styles ──────────────────────────────────────────
const profileCSS = `
@keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
@keyframes pulse-ring { 0%{transform:scale(0.96);opacity:0.6} 50%{transform:scale(1.06);opacity:0.3} 100%{transform:scale(0.96);opacity:0.6} }
@keyframes float-up { 0%{transform:translateY(0)} 50%{transform:translateY(-5px)} 100%{transform:translateY(0)} }
@keyframes pulse-glow {
  0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.4); }
  70% { box-shadow: 0 0 0 8px rgba(16, 185, 129, 0); }
  100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
}

/* --- Hero Banner --- */
.profile-hero {
  background: linear-gradient(135deg, #f0fdfa 0%, #e0f2fe 50%, #f5f3ff 100%);
  padding: 64px 0 96px;
  position: relative;
  overflow: hidden;
  box-shadow: inset 0 -12px 24px -10px rgba(2, 80, 150, 0.03);
  border-bottom: 1px solid #e2e8f0;
}

.profile-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(2, 132, 199, 0.12) 1px, transparent 1px);
  background-size: 24px 24px;
  opacity: 0.5;
  pointer-events: none;
}

.profile-hero-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
}

/* --- Avatar & Status --- */
.avatar-container {
  position: relative;
  flex-shrink: 0;
  cursor: pointer;
}

.avatar-ring-pulse {
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  border: 2.5px solid rgba(2, 132, 199, 0.18);
  animation: pulse-ring 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  pointer-events: none;
}

.avatar-inner {
  width: 104px;
  height: 104px;
  border-radius: 50%;
  background: #ffffff;
  border: 4px solid #ffffff;
  display: grid;
  place-items: center;
  font-size: 2.3rem;
  font-family: var(--font-heading);
  font-weight: 800;
  color: var(--primary-deep);
  overflow: hidden;
  box-shadow: 0 10px 28px rgba(2, 80, 150, 0.08);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.avatar-container:hover .avatar-inner {
  transform: scale(1.04);
  border-color: #ffffff;
  box-shadow: 0 14px 36px rgba(2, 80, 150, 0.15);
}

.avatar-status-dot {
  position: absolute;
  bottom: 4px;
  right: 4px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #10b981;
  border: 2.5px solid #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  animation: pulse-glow 2s infinite;
  z-index: 3;
}

/* --- Stats Card Chips --- */
.stat-chip-card {
  background: linear-gradient(180deg, #ffffff 0%, var(--stat-card-bg, #ffffff) 100%);
  border-radius: 18px;
  padding: 24px 20px;
  box-shadow: 0 4px 18px -2px rgba(2, 80, 150, 0.04), 0 1px 3px rgba(0, 0, 0, 0.01);
  border: 1px solid var(--stat-card-border, var(--line));
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 12px;
  position: relative;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.stat-chip-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 28px -6px rgba(2, 80, 150, 0.12), 0 4px 12px -2px rgba(2, 80, 150, 0.03);
  border-color: var(--stat-card-hover-border, var(--primary-mid));
}

.stat-chip-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  font-size: 1.4rem;
  flex-shrink: 0;
  transition: all 0.3s ease;
}

.stat-chip-card:hover .stat-chip-icon {
  transform: scale(1.1) rotate(3deg);
}

.stat-chip-val {
  font-size: 1.8rem;
  font-weight: 800;
  font-family: var(--font-heading);
  line-height: 1;
}

.stat-chip-lbl {
  font-size: 0.72rem;
  color: var(--muted);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-top: 4px;
}

.stat-chip-accent {
  position: absolute;
  top: -12px;
  right: -12px;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  opacity: 0.4;
  transition: all 0.3s ease;
}

.stat-chip-card:hover .stat-chip-accent {
  transform: scale(1.2);
  opacity: 0.6;
}

/* --- Left Column Info badges --- */
.info-card-container {
  background: white;
  border-radius: 20px;
  box-shadow: 0 4px 20px -2px rgba(2, 80, 150, 0.08), 0 1px 4px rgba(0, 0, 0, 0.02);
  border: 1px solid var(--line);
  overflow: hidden;
  transition: box-shadow 0.3s ease;
}

.info-card-container:hover {
  box-shadow: 0 8px 30px -4px rgba(2, 80, 150, 0.12), 0 2px 8px rgba(0, 0, 0, 0.03);
}

.info-badge-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 13px 16px;
  border-radius: 12px;
  background: var(--bg);
  border: 1px solid var(--line);
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.info-badge-item:hover {
  background: var(--gradient-subtle) !important;
  border-color: var(--primary-mid) !important;
  transform: translateX(4px);
  box-shadow: 0 4px 12px -4px rgba(2, 80, 150, 0.08);
}

.info-badge-icon-box {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: white;
  border: 1px solid var(--line);
  display: grid;
  place-items: center;
  font-size: 1.15rem;
  flex-shrink: 0;
  box-shadow: 0 1px 4px rgba(2, 80, 150, 0.05);
  transition: all 0.25s ease;
  color: var(--primary);
}

.info-badge-item:hover .info-badge-icon-box {
  background: var(--primary);
  color: white;
  border-color: var(--primary);
  transform: scale(1.05);
}

/* --- Premium Segmented Tab Controls --- */
.segmented-tabs {
  display: inline-flex;
  background: #f1f5f9;
  padding: 5px;
  border-radius: 14px;
  gap: 6px;
  border: 1px solid #e2e8f0;
  box-shadow: inset 0 2px 4px rgba(0,0,0,0.02);
}

.segmented-tab {
  background: transparent;
  border: none;
  color: #64748b;
  padding: 10px 20px;
  border-radius: 10px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-body);
}

.segmented-tab:hover {
  color: var(--primary-hover);
}

.segmented-tab.active {
  background: #ffffff;
  color: var(--primary);
  box-shadow: 0 4px 14px -1px rgba(2, 80, 150, 0.08), 0 2px 4px -1px rgba(2, 80, 150, 0.03);
}

.segmented-tab-count {
  background: var(--primary-light);
  color: var(--primary);
  border-radius: 999px;
  padding: 1px 7px;
  font-size: 0.72rem;
  font-weight: 700;
  transition: all 0.2s ease;
}

.segmented-tab.active .segmented-tab-count {
  background: var(--primary);
  color: #ffffff;
}

/* --- Health Tip Banner --- */
.health-tip-banner {
  margin-top: 16px;
  background: linear-gradient(135deg, #0284c7 0%, #6366f1 100%);
  border-radius: 20px;
  padding: 22px 24px;
  box-shadow: 0 8px 24px -4px rgba(99, 102, 241, 0.25);
  color: white;
  position: relative;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  border: 1px solid rgba(255, 255, 255, 0.15);
}

.health-tip-banner:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 30px -4px rgba(99, 102, 241, 0.35);
}

.health-tip-banner::before {
  content: '';
  position: absolute;
  top: -16px;
  right: -16px;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  transition: transform 0.4s ease;
}

.health-tip-banner:hover::before {
  transform: scale(1.3);
}

.health-tip-stethoscope {
  font-size: 1.8rem;
  margin-bottom: 8px;
  animation: float-up 3s ease-in-out infinite;
  display: inline-block;
}

/* --- Access Denied / Empty States --- */
.premium-denied-box {
  background: white;
  border-radius: 24px;
  box-shadow: 0 10px 30px -5px rgba(2, 80, 150, 0.1);
  border: 1px solid var(--line);
  padding: 60px 40px;
  transition: box-shadow 0.3s ease;
}

.premium-denied-box:hover {
  box-shadow: 0 15px 40px -5px rgba(2, 80, 150, 0.15);
}

.lock-logo-wrapper {
  width: 76px;
  height: 76px;
  border-radius: 50%;
  background: var(--primary-light);
  border: 2px solid var(--primary-mid);
  display: grid;
  place-items: center;
  margin: 0 auto 24px;
  font-size: 2.2rem;
  box-shadow: 0 4px 12px rgba(2, 132, 199, 0.15);
  animation: float-up 3s ease-in-out infinite;
  color: var(--primary-deep);
}

.premium-empty-icon {
  font-size: 2.8rem;
  margin-bottom: 14px;
  animation: float-up 3.5s ease-in-out infinite;
  display: inline-block;
  color: var(--primary);
}
`

// ─── Stat chip ────────────────────────────────────────────────────────────────
function StatChip({ icon, label, value, color = 'var(--primary)', bg = 'var(--primary-light)', delay = 0 }) {
  let subtleBg = 'rgba(2, 132, 199, 0.03)';
  let borderCol = 'rgba(2, 132, 199, 0.15)';
  let hoverBorder = '#bae6fd';
  
  if (color === '#0d9488') { // Upcoming (Teal)
    subtleBg = 'rgba(13, 148, 136, 0.03)';
    borderCol = 'rgba(13, 148, 136, 0.15)';
    hoverBorder = '#99f6e4';
  } else if (color === '#10b981') { // Completed (Green)
    subtleBg = 'rgba(16, 185, 129, 0.03)';
    borderCol = 'rgba(16, 185, 129, 0.15)';
    hoverBorder = '#a7f3d0';
  } else if (color === '#ef4444') { // Cancelled (Red)
    subtleBg = 'rgba(239, 68, 68, 0.03)';
    borderCol = 'rgba(239, 68, 68, 0.15)';
    hoverBorder = '#fecaca';
  } else { // Total Visits (Sky Blue)
    subtleBg = 'rgba(2, 132, 199, 0.03)';
    borderCol = 'rgba(2, 132, 199, 0.15)';
    hoverBorder = '#bae6fd';
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      className="stat-chip-card"
      style={{
        '--stat-card-bg': subtleBg,
        '--stat-card-border': borderCol,
        '--stat-card-hover-border': hoverBorder
      }}
    >
      <div className="stat-chip-icon" style={{ background: bg, color }}>{icon}</div>
      <div>
        <div className="stat-chip-val" style={{ color }}>{value}</div>
        <div className="stat-chip-lbl">{label}</div>
      </div>
      {/* Decorative corner accent */}
      <div className="stat-chip-accent" style={{ background: bg }} />
    </motion.div>
  )
}

// ─── Info badge row ───────────────────────────────────────────────────────────
function InfoBadge({ icon, label, value }) {
  return (
    <div className="info-badge-item">
      <div className="info-badge-icon-box">{icon}</div>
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
    <button onClick={onClick} className={`segmented-tab ${active ? 'active' : ''}`}>
      {children}
      {count !== undefined && (
        <span className="segmented-tab-count">{count}</span>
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
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '4px 12px', borderRadius: 999,
      background: isDoctor ? 'rgba(217, 119, 6, 0.12)' : 'rgba(2, 132, 199, 0.12)',
      color: isDoctor ? '#d97706' : 'var(--primary)',
      fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.06em',
      border: isDoctor ? '1px solid rgba(217, 119, 6, 0.25)' : '1px solid rgba(2, 132, 199, 0.25)',
      textTransform: 'uppercase',
    }}>
      {isDoctor ? <HiShieldCheck style={{ fontSize: '0.9rem' }} /> : <HiUser style={{ fontSize: '0.9rem' }} />} {label || 'PATIENT'}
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
          <GlassCard className="premium-denied-box">
            <div className="lock-logo-wrapper"><HiLockClosed /></div>
            <h2 style={{ margin: '0 0 10px', fontWeight: 800, color: 'var(--text-soft)', fontFamily: 'var(--font-heading)' }}>Access Denied</h2>
            <p style={{ margin: '0 0 24px', color: 'var(--muted)', fontSize: '0.95rem' }}>Please log in to view your patient profile.</p>
            <a href="/login" style={{
              display: 'inline-block', padding: '12px 30px',
              background: 'var(--gradient)', color: 'white', borderRadius: 12,
              fontWeight: 700, fontSize: '0.9rem',
              boxShadow: '0 4px 14px rgba(2, 132, 199, 0.25)',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            }}
              onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(2, 132, 199, 0.35)' }}
              onMouseOut={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 14px rgba(2, 132, 199, 0.25)' }}
            >Log In →</a>
          </GlassCard>
        </motion.div>
      </section>
    )
  }

  const initials = (currentUser.name || 'P').split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
  const avatarSrc = currentUser.image || currentUser.profilePictureUrl || null
  const isGoogleLogin = currentUser.isGoogleLogin || (currentUser.image && currentUser.image.includes('googleusercontent.com'))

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
      <style>{profileCSS}</style>

      <div style={{ minHeight: '100vh' }}>

        {/* ══ HERO BANNER ══════════════════════════════════════════════════════ */}
        <div className="profile-hero">
          {/* Decorative blobs */}
          {[
            { w:320, h:320, top:-100, right:-60, op:0.35, bg:'rgba(56, 189, 248, 0.25)' },
            { w:240, h:240, bottom:-80, left:'10%', op:0.3, bg:'rgba(45, 212, 191, 0.25)' },
            { w:180, h:180, top:40, left:'50%', op:0.25, bg:'rgba(167, 139, 250, 0.25)' },
          ].map((b, i) => (
            <div key={i} className="profile-hero-blob" style={{
              width:b.w, height:b.h, top:b.top, bottom:b.bottom, left:b.left, right:b.right, opacity:b.op, background:b.bg
            }}/>
          ))}

          <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>

              {/* Avatar */}
              <div className="avatar-container">
                <div className="avatar-ring-pulse" />
                <div className="avatar-inner">
                  {avatarSrc ? (
                    <img src={avatarSrc} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.target.style.display = 'none'} />
                  ) : initials}
                </div>
                <div className="avatar-status-dot" title="Profile Active" />
              </div>

              {/* Name & greeting */}
              <div style={{ flex: 1, minWidth: 200 }}>
                <p style={{ margin: '0 0 6px', color: 'var(--primary)', fontSize: '0.9rem', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                  {greeting} 👋
                </p>
                <h1 style={{ margin: '0 0 10px', color: 'var(--text-soft)', fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', fontFamily: 'var(--font-heading)', fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.02em' }}>
                  {currentUser.name}
                </h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                  <span style={{ color: 'var(--text)', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <HiMail style={{ fontSize: '1.25rem', color: 'var(--muted)' }} /> {currentUser.email}
                  </span>
                  <RoleBadge role={currentUser.role} />
                  {isGoogleLogin && (
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', gap: 8,
                      padding: '4px 12px 4px 8px', borderRadius: 999,
                      background: '#ffffff',
                      border: '1px solid #cbd5e1',
                      color: 'var(--text-soft)',
                      fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.04em',
                      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)'
                    }}>
                      <div style={{
                        width: 18, height: 18, borderRadius: '50%',
                        background: '#ffffff', display: 'grid', placeItems: 'center',
                        flexShrink: 0
                      }}>
                        <svg width="10" height="10" viewBox="0 0 24 24" style={{ display: 'block' }}>
                          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.65 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                        </svg>
                      </div>
                      Google Account
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ══ MAIN CONTENT (pulls up over banner) ═══════════════════════════ */}
        <div style={{ maxWidth: 1100, margin: '-44px auto 0', padding: '0 24px 60px', position: 'relative', zIndex: 2 }}>

          {/* ── STATS ROW ── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20, marginBottom: 32 }}>
            <StatChip icon={<HiClipboardList />} label="Total Visits" value={userAppointments.length} color="#0284c7" bg="var(--primary-light)" delay={0} />
            <StatChip icon={<HiCalendar />} label="Upcoming" value={upcoming.length} color="#0d9488" bg="var(--teal-light)" delay={0.06} />
            <StatChip icon={<HiCheckCircle />} label="Completed" value={completed.length} color="#10b981" bg="#ecfdf5" delay={0.12} />
            <StatChip icon={<HiXCircle />} label="Cancelled" value={cancelled.length} color="#ef4444" bg="#fef2f2" delay={0.18} />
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
              <div className="info-card-container">
                {/* Card header */}
                <div style={{
                  padding: '22px 24px', borderBottom: '1px solid var(--line)',
                  display: 'flex', alignItems: 'center', gap: 12,
                }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: 'var(--gradient)', display: 'grid', placeItems: 'center',
                    fontSize: '1.2rem', boxShadow: '0 4px 12px rgba(2, 132, 199, 0.2)'
                  }}>
                    <HiUser style={{ color: 'white' }} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-soft)', fontFamily: 'var(--font-heading)' }}>Personal Information</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Your account details</div>
                  </div>
                </div>

                {/* Info fields */}
                <div style={{ padding: '20px 18px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <InfoBadge icon={<HiOutlineUser />} label="Full Name" value={currentUser.name} />
                  <InfoBadge icon={<HiOutlineMail />} label="Email Address" value={currentUser.email} />
                  <InfoBadge icon={<HiOutlineShieldCheck />} label="Account Role" value={(currentUser.role || '').replace('ROLE_', '')} />
                </div>

                {/* Footer note */}
                <div style={{
                  margin: '0 18px 20px',
                  padding: '12px 16px',
                  background: 'linear-gradient(135deg, rgba(2, 132, 199, 0.04) 0%, rgba(2, 132, 199, 0.08) 100%)',
                  borderRadius: 12, border: '1px solid rgba(2, 132, 199, 0.15)',
                }}>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--primary-deep)', lineHeight: 1.5, fontWeight: 500 }}>
                    💡 Contact support to update your email or name.
                  </p>
                </div>
              </div>

              {/* Health tip card */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.45 }}
                className="health-tip-banner"
              >
                <div className="health-tip-stethoscope">
                  <FaStethoscope />
                </div>
                <div style={{ fontWeight: 800, fontSize: '1rem', marginBottom: 6, fontFamily: 'var(--font-heading)', letterSpacing: '-0.01em' }}>Stay on top of your health</div>
                <div style={{ fontSize: '0.82rem', opacity: 0.9, lineHeight: 1.6, fontWeight: 400 }}>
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
              <div className="info-card-container">
                {/* Panel header */}
                <div style={{
                  padding: '22px 24px',
                  borderBottom: '1px solid var(--line)',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  flexWrap: 'wrap', gap: 16,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: 10,
                      background: 'var(--gradient)', display: 'grid', placeItems: 'center', fontSize: '1.2rem',
                      boxShadow: '0 4px 12px rgba(2, 132, 199, 0.2)'
                    }}>
                      <HiClipboardList style={{ color: 'white' }} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-soft)', fontFamily: 'var(--font-heading)' }}>My Appointments</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{userAppointments.length} total records</div>
                    </div>
                  </div>
                  {/* Tabs */}
                  <div className="segmented-tabs">
                    <Tab active={activeTab === 'all'} onClick={() => setActiveTab('all')} count={userAppointments.length}>All</Tab>
                    <Tab active={activeTab === 'upcoming'} onClick={() => setActiveTab('upcoming')} count={upcoming.length}>Upcoming</Tab>
                    <Tab active={activeTab === 'completed'} onClick={() => setActiveTab('completed')} count={completed.length}>Done</Tab>
                    <Tab active={activeTab === 'cancelled'} onClick={() => setActiveTab('cancelled')} count={cancelled.length}>Cancelled</Tab>
                  </div>
                </div>

                {/* List */}
                <div style={{ padding: '20px', minHeight: 200 }}>
                  <AnimatePresence mode="wait">
                    {visibleAppointments.length > 0 ? (
                      <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22 }}
                        style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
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
                        style={{ textAlign: 'center', padding: '56px 24px' }}
                      >
                        <div className="premium-empty-icon">
                          {activeTab === 'upcoming' ? <HiCalendar /> : activeTab === 'completed' ? <HiCheckCircle /> : activeTab === 'cancelled' ? <HiXCircle /> : <HiClipboardList />}
                        </div>
                        <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-soft)', marginBottom: 8, fontFamily: 'var(--font-heading)' }}>
                          No {activeTab === 'all' ? '' : activeTab} appointments
                        </div>
                        <p style={{ margin: '0 0 20px', color: 'var(--muted)', fontSize: '0.88rem', lineHeight: 1.5 }}>
                          {activeTab === 'upcoming' ? 'Book an appointment to get started.' : 'Nothing to show here yet.'}
                        </p>
                        {activeTab !== 'all' && (
                          <button
                            onClick={() => setActiveTab('all')}
                            style={{
                              background: 'var(--primary-light)', border: '1px solid var(--primary-mid)',
                              color: 'var(--primary-deep)', padding: '10px 20px', borderRadius: 10,
                              fontWeight: 700, cursor: 'pointer', fontSize: '0.85rem',
                              transition: 'all 0.2s ease',
                            }}
                            onMouseOver={e => { e.currentTarget.style.background = 'var(--primary-mid)' }}
                            onMouseOut={e => { e.currentTarget.style.background = 'var(--primary-light)' }}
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
