import { motion } from 'framer-motion'
import { HiOutlineCalendar, HiOutlineClock, HiOutlineUser, HiOutlineDocumentText } from 'react-icons/hi'

const statusConfig = {
  Confirmed: { color: '#10b981', bg: 'rgba(16,185,129,0.1)',  border: 'rgba(16,185,129,0.25)',  label: 'Confirmed' },
  Pending:   { color: '#f59e0b', bg: 'rgba(245,158,11,0.1)',  border: 'rgba(245,158,11,0.25)',  label: 'Pending'   },
  Completed: { color: '#6366f1', bg: 'rgba(99,102,241,0.1)',  border: 'rgba(99,102,241,0.25)',  label: 'Completed' },
  Cancelled: { color: '#ef4444', bg: 'rgba(239,68,68,0.1)',   border: 'rgba(239,68,68,0.25)',   label: 'Cancelled' },
}

function getDoctorInitials(name = '') {
  return name.replace('Dr. ', '').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
}

function formatDate(dateStr) {
  if (!dateStr) return dateStr
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

const avatarColors = [
  ['#0ea5e9', '#0284c7'],
  ['#8b5cf6', '#7c3aed'],
  ['#10b981', '#059669'],
  ['#f59e0b', '#d97706'],
  ['#ec4899', '#db2777'],
]

function getAvatarColor(name = '') {
  const idx = name.charCodeAt(4) % avatarColors.length
  return avatarColors[idx] || avatarColors[0]
}

export default function AppointmentCard({ appointment, onCancel, index = 0 }) {
  const { id, doctorName, department, date, time, status, notes, patientName } = appointment
  const s = statusConfig[status] || statusConfig.Pending
  const [from, to] = getAvatarColor(doctorName)

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: index * 0.07 }}
      style={{
        background: 'var(--card)',
        border: '1px solid var(--line)',
        borderLeft: `4px solid ${s.color}`,
        borderRadius: '16px',
        boxShadow: '0 4px 16px -2px rgba(2, 80, 150, 0.05), 0 2px 6px -1px rgba(0, 0, 0, 0.02)',
        overflow: 'hidden',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
      }}
      whileHover={{
        y: -3,
        boxShadow: '0 12px 28px -6px rgba(2, 80, 150, 0.12), 0 4px 12px -2px rgba(0, 0, 0, 0.03)',
        borderColor: 'var(--primary-mid)'
      }}
    >
      <div style={{ padding: '22px 24px', display: 'flex', gap: '20px', alignItems: 'flex-start', flexWrap: 'wrap' }}>

        {/* Doctor Avatar */}
        <div style={{
          width: 54, height: 54, borderRadius: 14, flexShrink: 0,
          background: `linear-gradient(135deg, ${from}, ${to})`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.1rem', color: '#fff',
          boxShadow: `0 4px 14px ${from}40`,
          letterSpacing: '0.04em',
        }}>
          {getDoctorInitials(doctorName)}
        </div>

        {/* Main Info */}
        <div style={{ flex: 1, minWidth: '200px' }}>
          {/* Department badge */}
          <div style={{ marginBottom: '6px' }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--primary)' }}>
              {department}
            </span>
          </div>

          {/* Doctor name */}
          <h3 style={{ margin: '0 0 10px', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-soft)' }}>
            {doctorName}
          </h3>

          {/* Date / Time / Patient row */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
            <span style={{ fontSize: '0.83rem', color: 'var(--muted)', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <HiOutlineCalendar style={{ fontSize: '1rem', color: 'var(--primary)' }} /> {formatDate(date)}
            </span>
            <span style={{ color: 'var(--line-dark)', fontSize: '0.83rem' }}>·</span>
            <span style={{ fontSize: '0.83rem', color: 'var(--muted)', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <HiOutlineClock style={{ fontSize: '1rem', color: 'var(--primary)' }} /> {time}
            </span>
            {patientName && (
              <>
                <span style={{ color: 'var(--line-dark)', fontSize: '0.83rem' }}>·</span>
                <span style={{ fontSize: '0.83rem', color: 'var(--muted)', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <HiOutlineUser style={{ fontSize: '1rem', color: 'var(--primary)' }} /> {patientName}
                </span>
              </>
            )}
          </div>

          {/* Notes */}
          {notes && (
            <div style={{
              marginTop: '14px',
              background: 'var(--bg)',
              border: '1px solid var(--line)',
              borderRadius: '10px', padding: '10px 14px',
              display: 'flex', gap: '8px', alignItems: 'flex-start'
            }}>
              <HiOutlineDocumentText style={{ color: 'var(--primary)', fontSize: '1.1rem', marginTop: '2px', flexShrink: 0 }} />
              <span style={{ fontSize: '0.84rem', color: 'var(--muted)', lineHeight: 1.6 }}>{notes}</span>
            </div>
          )}
        </div>

        {/* Right — Status + Cancel */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px', flexShrink: 0, marginLeft: 'auto' }}>
          {/* Status pill */}
          <div style={{
            padding: '6px 14px', borderRadius: '999px',
            fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.07em',
            color: s.color, background: s.bg, border: `1px solid ${s.border}`,
          }}>
            {s.label}
          </div>

          {/* Cancel button */}
          {(status === 'Confirmed' || status === 'Pending') && onCancel && (
            <motion.button
              type="button"
              whileHover={{ scale: 1.04, background: 'rgba(239,68,68,0.12)' }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onCancel(id)}
              style={{
                background: 'rgba(239,68,68,0.06)',
                border: '1px solid rgba(239,68,68,0.2)',
                color: '#ef4444',
                padding: '8px 16px',
                borderRadius: '10px',
                fontSize: '0.8rem',
                fontWeight: 700,
                cursor: 'pointer',
                letterSpacing: '0.02em',
                transition: 'all 0.2s ease',
              }}
            >
              Cancel
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  )
}
