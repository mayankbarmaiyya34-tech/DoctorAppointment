import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/**
 * CancelConfirmDialog
 *
 * A glassmorphism confirmation modal that appears when a patient clicks
 * "Cancel" on an appointment card.  The user can optionally enter a reason
 * before confirming.
 *
 * Props:
 *   isOpen      {boolean}   — controls visibility
 *   onClose     {function}  — called when the user dismisses without confirming
 *   onConfirm   {function}  — called with (reason: string) when confirmed
 *   appointment {object}    — the appointment being cancelled (for display)
 *   isLoading   {boolean}   — disables buttons while the API call is in-flight
 */
export default function CancelConfirmDialog({ isOpen, onClose, onConfirm, appointment, isLoading }) {
  const [reason, setReason] = useState('')
  const textareaRef = useRef(null)

  // Reset reason every time the dialog opens for a new appointment
  useEffect(() => {
    if (isOpen) {
      setReason('')
      // Focus textarea after animation settles
      const t = setTimeout(() => textareaRef.current?.focus(), 300)
      return () => clearTimeout(t)
    }
  }, [isOpen])

  // Close on Escape key
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && isOpen && !isLoading) onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, isLoading, onClose])

  const handleConfirm = () => {
    onConfirm(reason.trim())
  }

  const doctorName    = appointment?.doctorName || appointment?.doctor || 'the doctor'
  const dateDisplay   = appointment?.date
    ? new Date(appointment.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : ''
  const timeDisplay   = appointment?.time || ''

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* ── Backdrop + centering wrapper ── */}
          <motion.div
            key="cancel-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => { if (!isLoading) onClose() }}
            style={{
              position: 'fixed', inset: 0,
              background: 'rgba(2, 6, 23, 0.72)',
              backdropFilter: 'blur(6px)',
              WebkitBackdropFilter: 'blur(6px)',
              zIndex: 10000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '16px',
            }}
          >
            {/* ── Dialog Panel ── */}
            <motion.div
              key="cancel-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="cancel-dialog-title"
              initial={{ opacity: 0, scale: 0.88, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: 24 }}
              transition={{ type: 'spring', damping: 22, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%', maxWidth: '480px',
                background: 'rgba(15, 23, 42, 0.92)',
                backdropFilter: 'blur(24px)',
                WebkitBackdropFilter: 'blur(24px)',
                border: '1px solid rgba(239, 68, 68, 0.22)',
                borderRadius: '20px',
                boxShadow: '0 32px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(239,68,68,0.08)',
                display: 'flex',
                flexDirection: 'column',
                maxHeight: 'calc(100vh - 32px)',
                overflow: 'hidden',
                zIndex: 10001,
              }}
            >
            {/* Top accent bar */}
            <div style={{
              height: '4px',
              background: 'linear-gradient(90deg, #ef4444, #dc2626)',
            }} />

            <div style={{ padding: '28px 32px 32px', overflowY: 'auto', flex: 1 }}>

              {/* ── Icon + Header ── */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '20px' }}>
                <div style={{
                  width: 52, height: 52, borderRadius: '14px', flexShrink: 0,
                  background: 'rgba(239,68,68,0.12)',
                  border: '1px solid rgba(239,68,68,0.25)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.5rem',
                }}>
                  ⚠️
                </div>
                <div>
                  <h2
                    id="cancel-dialog-title"
                    style={{ margin: '0 0 6px', fontSize: '1.15rem', fontWeight: 800, color: '#f1f5f9' }}
                  >
                    Cancel Appointment?
                  </h2>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: '#94a3b8', lineHeight: 1.5 }}>
                    This action cannot be undone. A full record will be kept for your history.
                  </p>
                </div>
              </div>

              {/* ── Appointment Summary Card ── */}
              {appointment && (
                <div style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '12px',
                  padding: '14px 18px',
                  marginBottom: '20px',
                  display: 'flex', flexDirection: 'column', gap: '6px',
                }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#0ea5e9' }}>
                    Appointment Details
                  </span>
                  <p style={{ margin: 0, fontSize: '0.95rem', fontWeight: 700, color: '#e2e8f0' }}>
                    {doctorName}
                  </p>
                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    {dateDisplay && (
                      <span style={{ fontSize: '0.83rem', color: '#94a3b8' }}>📅 {dateDisplay}</span>
                    )}
                    {timeDisplay && (
                      <span style={{ fontSize: '0.83rem', color: '#94a3b8' }}>🕐 {timeDisplay}</span>
                    )}
                  </div>
                </div>
              )}

              {/* ── Reason Textarea ── */}
              <div style={{ marginBottom: '24px' }}>
                <label
                  htmlFor="cancel-reason"
                  style={{
                    display: 'block', marginBottom: '8px',
                    fontSize: '0.82rem', fontWeight: 700,
                    color: '#cbd5e1',
                  }}
                >
                  Reason for cancellation
                  <span style={{ fontWeight: 400, color: '#64748b', marginLeft: '6px' }}>(optional)</span>
                </label>
                <textarea
                  id="cancel-reason"
                  ref={textareaRef}
                  value={reason}
                  onChange={(e) => setReason(e.target.value.slice(0, 250))}
                  placeholder="e.g. Schedule conflict, feeling better, etc."
                  rows={3}
                  style={{
                    width: '100%', boxSizing: 'border-box',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '10px',
                    padding: '10px 14px',
                    color: '#e2e8f0',
                    fontSize: '0.88rem',
                    lineHeight: 1.6,
                    resize: 'vertical',
                    outline: 'none',
                    transition: 'border-color 0.2s',
                    fontFamily: 'inherit',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = 'rgba(239,68,68,0.5)' }}
                  onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.12)' }}
                  disabled={isLoading}
                />
                <div style={{ textAlign: 'right', marginTop: '4px', fontSize: '0.74rem', color: '#475569' }}>
                  {reason.length}/250
                </div>
              </div>

              {/* ── Action Buttons ── */}
              <div style={{ display: 'flex', gap: '12px' }}>
                {/* Keep appointment */}
                <motion.button
                  type="button"
                  whileHover={{ scale: isLoading ? 1 : 1.03 }}
                  whileTap={{ scale: isLoading ? 1 : 0.97 }}
                  onClick={onClose}
                  disabled={isLoading}
                  style={{
                    flex: 1,
                    padding: '12px 20px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.12)',
                    background: 'rgba(255,255,255,0.06)',
                    color: '#cbd5e1',
                    fontSize: '0.88rem',
                    fontWeight: 700,
                    cursor: isLoading ? 'not-allowed' : 'pointer',
                    opacity: isLoading ? 0.5 : 1,
                    transition: 'all 0.2s',
                    fontFamily: 'inherit',
                  }}
                >
                  Keep Appointment
                </motion.button>

                {/* Confirm cancellation */}
                <motion.button
                  id="confirm-cancel-btn"
                  type="button"
                  whileHover={{ scale: isLoading ? 1 : 1.03 }}
                  whileTap={{ scale: isLoading ? 1 : 0.97 }}
                  onClick={handleConfirm}
                  disabled={isLoading}
                  style={{
                    flex: 1,
                    padding: '12px 20px',
                    borderRadius: '12px',
                    border: 'none',
                    background: isLoading
                      ? 'rgba(239,68,68,0.4)'
                      : 'linear-gradient(135deg, #ef4444, #dc2626)',
                    color: '#fff',
                    fontSize: '0.88rem',
                    fontWeight: 700,
                    cursor: isLoading ? 'not-allowed' : 'pointer',
                    boxShadow: isLoading ? 'none' : '0 4px 18px rgba(239,68,68,0.4)',
                    transition: 'all 0.2s',
                    fontFamily: 'inherit',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  }}
                >
                  {isLoading ? (
                    <>
                      <span style={{
                        width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)',
                        borderTopColor: '#fff', borderRadius: '50%',
                        display: 'inline-block', animation: 'spin 0.7s linear infinite',
                      }} />
                      Cancelling…
                    </>
                  ) : (
                    'Confirm Cancellation'
                  )}
                </motion.button>
              </div>
            </div>
          </motion.div>
          </motion.div>

          {/* Spinner keyframe — injected once */}
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </>
      )}
    </AnimatePresence>
  )
}
