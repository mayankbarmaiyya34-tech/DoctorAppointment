import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useHealthcare } from '../context/HealthcareContext'
import AppointmentCard from '../components/AppointmentCard'
import GlassCard from '../components/GlassCard'
import CancelConfirmDialog from '../components/CancelConfirmDialog'

const TABS = ['Upcoming', 'Past']

const statConfig = [
  { label: 'Total Visits',  key: 'total',     color: 'var(--primary)', gradient: 'linear-gradient(135deg,#0ea5e9,#0284c7)' },
  { label: 'Upcoming',      key: 'upcoming',  color: '#10b981',        gradient: 'linear-gradient(135deg,#10b981,#059669)' },
  { label: 'Completed',     key: 'completed', color: '#6366f1',        gradient: 'linear-gradient(135deg,#6366f1,#4f46e5)' },
  { label: 'Cancelled',     key: 'cancelled', color: '#ef4444',        gradient: 'linear-gradient(135deg,#ef4444,#dc2626)' },
]

export default function MyAppointments() {
  const { currentUser, appointments, cancelAppointment, doctors } = useHealthcare()
  const [tab, setTab] = useState('Upcoming')

  // ── Cancel dialog state ──────────────────────────────────────────────────
  const [cancelDialog, setCancelDialog] = useState({ open: false, appointment: null })
  const [isCancelling, setIsCancelling] = useState(false)

  /* ── Not logged in ── */
  if (!currentUser) {
    return (
      <section className="section page-top" style={{ maxWidth: '520px', margin: '0 auto', textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <GlassCard style={{ padding: '56px 40px' }}>
            <div style={{
              width: 68, height: 68, borderRadius: '50%',
              background: 'rgba(14,165,233,0.12)', border: '1.5px solid rgba(14,165,233,0.25)',
              display: 'grid', placeItems: 'center', margin: '0 auto 20px',
              fontSize: '1.8rem',
            }}>
              🔒
            </div>
            <h2 style={{ margin: '0 0 10px' }}>Access Restricted</h2>
            <p style={{ margin: '0 0 28px', color: 'var(--muted)' }}>
              Please log in to view your care calendar and appointment history.
            </p>
            <Link to="/login" className="btn">Log In to Portal</Link>
          </GlassCard>
        </motion.div>
      </section>
    )
  }

  /* ── Data ── */
  const userAppointments = appointments || []

  const formattedAppointments = userAppointments.map(apt => {
    const statusTitleCase = apt.status
      ? apt.status.charAt(0).toUpperCase() + apt.status.slice(1).toLowerCase()
      : 'Pending';

    let dateStr = apt.date;
    let timeStr = apt.time;
    if (apt.appointmentDate) {
      const [d, t] = apt.appointmentDate.split('T');
      dateStr = dateStr || d;
      if (!timeStr && t) {
         const [hr, min] = t.split(':');
         let hour = parseInt(hr, 10);
         const ampm = hour >= 12 ? 'PM' : 'AM';
         hour = hour % 12;
         hour = hour ? hour : 12;
         timeStr = `${String(hour).padStart(2, '0')}:${min} ${ampm}`;
      }
    }

    const doc = doctors?.find(d => String(d.id) === String(apt.doctorId)) || {};

    return {
      ...apt,
      status: statusTitleCase,
      date: dateStr,
      time: timeStr,
      department: apt.department || doc.specialty || 'General'
    }
  });

  const counts = {
    total:     formattedAppointments.length,
    upcoming:  formattedAppointments.filter(a => a.status === 'Confirmed' || a.status === 'Pending').length,
    completed: formattedAppointments.filter(a => a.status === 'Completed').length,
    cancelled: formattedAppointments.filter(a => a.status === 'Cancelled').length,
  }

  const visible = tab === 'Upcoming'
    ? formattedAppointments.filter(a => a.status === 'Confirmed' || a.status === 'Pending')
    : formattedAppointments.filter(a => a.status === 'Completed' || a.status === 'Cancelled')

  // ── Cancel dialog handlers (defined after formattedAppointments) ─────────

  /** Open the confirmation dialog for the selected appointment card */
  const handleCancelClick = (id) => {
    const apt = formattedAppointments.find(a => a.id === id)
    setCancelDialog({ open: true, appointment: apt || { id } })
  }

  /** User confirmed — call the API then close the dialog on success */
  const handleCancelConfirm = async (reason) => {
    setIsCancelling(true)
    try {
      await cancelAppointment(cancelDialog.appointment.id, reason)
      setCancelDialog({ open: false, appointment: null })
    } catch {
      // Error toast already shown by context; keep dialog open so user can retry
    } finally {
      setIsCancelling(false)
    }
  }

  const handleCancelClose = () => {
    if (!isCancelling) setCancelDialog({ open: false, appointment: null })
  }

  return (
    <section className="section page-top">

      {/* ── Page Header ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px', marginBottom: '40px' }}
      >
        <div>
          <span className="eyebrow" style={{ marginBottom: '12px', display: 'inline-block' }}>
            Care Calendar
          </span>
          <h1 style={{ marginTop: '10px', marginBottom: '8px' }}>My Appointments</h1>
          <p style={{ margin: 0, color: 'var(--muted)' }}>
            {counts.total > 0
              ? `Welcome back, ${currentUser.name?.split(' ')[0]}. You have ${counts.upcoming} upcoming appointment${counts.upcoming !== 1 ? 's' : ''}.`
              : 'No appointments booked yet. Start your care journey today.'}
          </p>
        </div>

        <Link to="/booking" className="btn" style={{ alignSelf: 'flex-start' }}>
          + Book New
        </Link>
      </motion.div>

      {/* ── Stat Cards ── */}
      {counts.total > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px', marginBottom: '40px' }}
        >
          {statConfig.map((stat, i) => (
            <motion.div
              key={stat.key}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.12 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background: 'var(--surface)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '16px',
                padding: '20px 22px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
                display: 'flex', flexDirection: 'column', gap: '12px',
                position: 'relative', overflow: 'hidden',
              }}
            >
              {/* Glow */}
              <div style={{
                position: 'absolute', top: -20, right: -20,
                width: 80, height: 80, borderRadius: '50%',
                background: `${stat.color}18`, pointerEvents: 'none'
              }} />
              {/* Color bar */}
              <div style={{
                width: 40, height: 6, borderRadius: 4,
                background: stat.gradient,
              }} />
              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 800, color: stat.color, lineHeight: 1 }}>
                  {counts[stat.key]}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: 4 }}>
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* ── Tab Bar ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        style={{ display: 'flex', gap: '8px', marginBottom: '28px' }}
      >
        {TABS.map(t => {
          const isActive = tab === t
          return (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '9px 20px', borderRadius: '10px',
                fontSize: '0.88rem', fontWeight: 700,
                cursor: 'pointer', border: 'none',
                transition: 'all 0.2s',
                background: isActive ? 'var(--primary)' : 'var(--surface)',
                color: isActive ? '#fff' : 'var(--muted)',
                boxShadow: isActive ? '0 4px 16px rgba(14,165,233,0.35)' : '0 1px 4px rgba(0,0,0,0.1)',
              }}
            >
              {t}
              <span style={{
                background: isActive ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.07)',
                color: isActive ? '#fff' : 'var(--muted)',
                borderRadius: '999px', padding: '1px 8px', fontSize: '0.72rem', fontWeight: 800,
              }}>
                {t === 'Upcoming' ? counts.upcoming : counts.completed + counts.cancelled}
              </span>
            </button>
          )
        })}
      </motion.div>

      {/* ── Appointment List ── */}
      <AnimatePresence mode="wait">
        {visible.length > 0 ? (
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
          >
            {visible.map((appointment, i) => (
              <AppointmentCard
                key={appointment.id}
                appointment={appointment}
                onCancel={handleCancelClick}
                index={i}
              />
            ))}
          </motion.div>
        ) : (
          <motion.div
            key={`empty-${tab}`}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <GlassCard style={{ textAlign: 'center', padding: '64px 20px' }}>
              <div style={{
                width: 72, height: 72, borderRadius: '50%',
                background: 'rgba(14,165,233,0.08)', border: '1.5px solid rgba(14,165,233,0.18)',
                display: 'grid', placeItems: 'center', margin: '0 auto 20px',
                fontSize: '2rem',
              }}>
                {tab === 'Upcoming' ? '📋' : '🕐'}
              </div>
              <h3 style={{ margin: '0 0 10px', color: 'var(--text-soft)' }}>
                No {tab.toLowerCase()} appointments
              </h3>
              <p style={{ margin: '0 0 28px', color: 'var(--muted)', maxWidth: '340px', marginInline: 'auto' }}>
                {tab === 'Upcoming'
                  ? 'Book your first appointment to get started on your health journey.'
                  : 'Your completed and cancelled appointments will appear here.'}
              </p>
              {tab === 'Upcoming' && (
                <Link to="/booking" className="btn">+ Book Appointment</Link>
              )}
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Cancel Confirmation Dialog ── */}
      <CancelConfirmDialog
        isOpen={cancelDialog.open}
        onClose={handleCancelClose}
        onConfirm={handleCancelConfirm}
        appointment={cancelDialog.appointment}
        isLoading={isCancelling}
      />
    </section>
  )
}
