import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useHealthcare } from '../context/HealthcareContext'
import AnimatedButton from '../components/AnimatedButton'
import GlassCard from '../components/GlassCard'

// ── Real card brand SVG logos ─────────────────────────────────────────────────
function CardLogos() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
      {/* Visa */}
      <svg width="32" height="20" viewBox="0 0 38 24" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Visa">
        <rect width="38" height="24" rx="4" fill="#1A1F71"/>
        <text x="19" y="17" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="13" fill="white" letterSpacing="0">VISA</text>
      </svg>
      {/* Mastercard */}
      <svg width="32" height="20" viewBox="0 0 38 24" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mastercard">
        <rect width="38" height="24" rx="4" fill="#252525"/>
        <circle cx="14" cy="12" r="7" fill="#EB001B"/>
        <circle cx="24" cy="12" r="7" fill="#F79E1B"/>
        <path d="M19 6.8a7 7 0 0 1 0 10.4A7 7 0 0 1 19 6.8z" fill="#FF5F00"/>
      </svg>
      {/* RuPay */}
      <svg width="32" height="20" viewBox="0 0 38 24" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RuPay">
        <rect width="38" height="24" rx="4" fill="#097239"/>
        <text x="19" y="16.5" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="9.5" fill="white" letterSpacing="0.3">RuPay</text>
      </svg>
    </div>
  )
}

// ── Fee config ────────────────────────────────────────────────────────────────
const CONSULTATION_FEE = 2000
const COORDINATION_FEE = 1499
const TOTAL_INR        = CONSULTATION_FEE + COORDINATION_FEE // ₹3,499
const TOTAL_PAISE      = TOTAL_INR * 100                     // 349,900


// ── Payment methods definition (UPI · Card · Cash on Visit) ──────────────────
const PAYMENT_METHODS = [
  {
    id: 'upi',
    label: 'UPI',
    icon: '📱',
    description: 'GPay, PhonePe, Paytm & more',
    badge: 'Instant',
    badgeColor: '#10b981',
    badgeBg: '#ecfdf5',
    highlight: '#10b981',
    highlightBg: '#f0fdf4',
    highlightBorder: '#6ee7b7',
  },
  {
    id: 'card',
    label: 'Credit / Debit Card',
    icon: null,           // rendered via <CardLogos />
    description: 'Visa, Mastercard, RuPay & more',
    badge: null,
    highlight: '#0284c7',
    highlightBg: '#eff6ff',
    highlightBorder: '#93c5fd',
  },
  {
    id: 'cash',
    label: 'Cash on Visit',
    icon: '💵',
    description: 'Pay at the clinic on your visit day',
    badge: 'No online payment',
    badgeColor: '#6b7280',
    badgeBg: '#f3f4f6',
    highlight: '#4b5563',
    highlightBg: '#f9fafb',
    highlightBorder: '#d1d5db',
  },
]

/** Loads the Razorpay Checkout JS library on demand. */
function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (document.getElementById('razorpay-script')) { resolve(true); return }
    const script = document.createElement('script')
    script.id = 'razorpay-script'
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload  = () => resolve(true)
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  })
}

// ── PaymentMethodCard component ───────────────────────────────────────────────
function PaymentMethodCard({ method, selected, onSelect }) {
  const [hovered, setHovered] = useState(false)
  const isActive = selected === method.id

  return (
    <motion.div
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.18 }}
      onClick={() => onSelect(method.id)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '13px 16px',
        borderRadius: 12,
        cursor: 'pointer',
        border: isActive
          ? `2px solid ${method.highlight}`
          : hovered
            ? '2px solid var(--primary-mid)'
            : '2px solid var(--line)',
        background: isActive
          ? method.highlightBg
          : hovered
            ? 'var(--primary-light)'
            : 'white',
        boxShadow: isActive
          ? `0 0 0 3px ${method.highlight}20, 0 4px 12px -2px ${method.highlight}18`
          : hovered
            ? '0 4px 12px -4px rgba(2,80,150,0.12)'
            : '0 1px 3px rgba(0,0,0,0.04)',
        transition: 'border-color 0.2s, background 0.2s, box-shadow 0.2s',
        userSelect: 'none',
        overflow: 'hidden',
      }}
    >
      {/* Animated selection bar */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            exit={{ scaleY: 0 }}
            style={{
              position: 'absolute', left: 0, top: 0, bottom: 0,
              width: 3, background: method.highlight,
              borderRadius: '0 2px 2px 0',
              transformOrigin: 'top',
            }}
          />
        )}
      </AnimatePresence>

      {/* Radio dot */}
      <div style={{
        width: 18, height: 18, borderRadius: '50%', flexShrink: 0,
        border: isActive ? `5px solid ${method.highlight}` : '2px solid #d1d5db',
        background: isActive ? 'white' : 'transparent',
        transition: 'all 0.2s',
        boxSizing: 'border-box',
      }} />

      {/* Icon */}
      <div style={{
        width: method.id === 'card' ? 'auto' : 38,
        height: 38,
        borderRadius: method.id === 'card' ? 10 : 10,
        flexShrink: 0,
        background: method.id === 'card' ? 'transparent' : (isActive ? `${method.highlight}18` : '#f8fafc'),
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.2rem',
        border: method.id === 'card' ? 'none' : (isActive ? `1px solid ${method.highlightBorder}` : '1px solid #f1f5f9'),
        transition: 'all 0.2s',
        padding: method.id === 'card' ? '0 2px' : 0,
      }}>
        {method.id === 'card' ? <CardLogos /> : method.icon}
      </div>

      {/* Label & description */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontWeight: 700, fontSize: '0.9rem',
          color: isActive ? method.highlight : 'var(--text)',
          transition: 'color 0.2s',
          display: 'flex', alignItems: 'center', gap: 6,
        }}>
          {method.label}
          {method.badge && (
            <span style={{
              fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.04em',
              textTransform: 'uppercase',
              color: method.badgeColor || method.highlight,
              background: method.badgeBg || method.highlightBg,
              padding: '2px 7px', borderRadius: 999,
            }}>
              {method.badge}
            </span>
          )}
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: 1 }}>
          {method.description}
        </div>
      </div>

      {/* Checkmark when selected */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            style={{
              width: 22, height: 22, borderRadius: '50%',
              background: method.highlight,
              display: 'grid', placeItems: 'center',
              color: 'white', fontSize: '0.7rem', fontWeight: 700,
              flexShrink: 0,
            }}
          >✓</motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function Booking() {
  const { currentUser, doctors, bookAppointment, createPaymentOrder, verifyPayment, cashBooking } = useHealthcare()
  const location = useLocation()
  const navigate  = useNavigate()

  const initialDoctorId  = location.state?.doctorId || ''
  const initialDoctor    = doctors.find((d) => String(d.id) === String(initialDoctorId))
  const initialSpecialty = initialDoctor ? initialDoctor.specialty : (doctors[0]?.specialty || '')

  // ── Form state ──
  const [patientName,      setPatientName]      = useState(currentUser?.name  || '')
  const [patientEmail,     setPatientEmail]      = useState(currentUser?.email || '')
  const [date,             setDate]              = useState('')
  const [specialty,        setSpecialty]         = useState(initialSpecialty)
  const [selectedDoctorId, setSelectedDoctorId]  = useState(initialDoctorId || doctors[0]?.id || '')
  const [selectedSlot,     setSelectedSlot]      = useState('')
  const [notes,            setNotes]             = useState('')
  const [error,            setError]             = useState('')
  const [showSuccess,      setShowSuccess]        = useState(false)
  const [paymentLoading,   setPaymentLoading]    = useState(false)
  const [paymentStep,      setPaymentStep]        = useState('idle')
  const [selectedMethod,   setSelectedMethod]     = useState('') // payment method id

  useEffect(() => {
    if (currentUser) { setPatientName(currentUser.name); setPatientEmail(currentUser.email) }
  }, [currentUser])

  const activeDoctor    = doctors.find((d) => String(d.id) === String(selectedDoctorId)) || doctors[0]
  const specialties     = [...new Set(doctors.map((d) => d.specialty))]
  const filteredDoctors = doctors.filter((d) => d.specialty === specialty)
  const activeMethod    = PAYMENT_METHODS.find(m => m.id === selectedMethod)
  const isCash          = selectedMethod === 'cash'

  const handleSpecialtyChange = (e) => {
    const spec = e.target.value; setSpecialty(spec)
    const firstDoc = doctors.find((d) => d.specialty === spec)
    if (firstDoc) { setSelectedDoctorId(firstDoc.id); setSelectedSlot('') }
  }
  const handleDoctorChange = (e) => {
    const docId = e.target.value; setSelectedDoctorId(docId); setSelectedSlot('')
    const doc = doctors.find((d) => d.id === docId)
    if (doc) setSpecialty(doc.specialty)
  }

  function buildAppointmentDate() {
    const parts = selectedSlot.split(' ')
    const timeStr  = parts.length >= 3 ? parts[1] : parts[0]
    const modifier = parts.length >= 3 ? parts[2] : parts[1]
    let [hours, minutes] = timeStr.split(':')
    if (hours === '12') hours = '00'
    if (modifier === 'PM') hours = parseInt(hours, 10) + 12
    const d = new Date(date)
    return `${d.toISOString().split('T')[0]}T${String(hours).padStart(2,'0')}:${minutes}:00`
  }

  function validate() {
    if (!patientName)  { setError('Full name is required.'); return false }
    if (!patientEmail) { setError('Email address is required.'); return false }
    if (!date)         { setError('Please select an appointment date.'); return false }
    
    // Validate that the appointment date is in the current year only
    const selectedYear = parseInt(date.split('-')[0], 10);
    const currentYear = new Date().getFullYear();
    if (selectedYear !== currentYear) {
      setError('Appointments can only be booked for the current year.');
      return false;
    }

    if (!selectedSlot) { setError('Please select an available time slot.'); return false }
    if (!activeDoctor || typeof activeDoctor.id !== 'number') {
      setError('Doctor data not properly loaded. Please refresh.'); return false
    }
    if (!currentUser)  { setError('You must be logged in to book an appointment.'); return false }
    if (!selectedMethod) { setError('Please select a payment method to continue.'); return false }
    return true
  }

  // ── Cash on Visit: book appointment + record CASH payment in backend ─────
  const handleCashBooking = async () => {
    setPaymentLoading(true)
    setPaymentStep('booking')
    let appointment
    try {
      appointment = await bookAppointment({
        doctorId: activeDoctor.id,
        appointmentDate: buildAppointmentDate(),
      })
    } catch {
      setPaymentLoading(false)
      setPaymentStep('idle')
      return
    }
    const appointmentId = appointment?.id
    if (!appointmentId) {
      setError('Failed to get appointment ID. Please try again.')
      setPaymentLoading(false)
      setPaymentStep('idle')
      return
    }
    // Call backend /payments/cash-booking to record CASH payment & confirm appointment
    const result = await cashBooking(appointmentId, TOTAL_PAISE, 'INR')
    setPaymentLoading(false)
    if (result.success) {
      setPaymentStep('done')
      setShowSuccess(true)
      setTimeout(() => navigate('/appointments'), 2800)
    } else {
      setPaymentStep('failed')
    }
  }

  // ── Online payment flow: Razorpay ──────────────────────────────────────────
  const handleOnlinePayment = async () => {
    setPaymentLoading(true); setPaymentStep('booking')
    let appointment
    try {
      appointment = await bookAppointment({ doctorId: activeDoctor.id, appointmentDate: buildAppointmentDate() })
    } catch {
      setPaymentLoading(false); setPaymentStep('idle'); return
    }
    const appointmentId = appointment?.id
    if (!appointmentId) {
      setError('Failed to get appointment ID. Please try again.')
      setPaymentLoading(false); setPaymentStep('idle'); return
    }
    // 2. Create Razorpay order on backend — pass selected payment method
    setPaymentStep('opening')
    const orderResult = await createPaymentOrder(appointmentId, TOTAL_PAISE, 'INR', selectedMethod)
    if (!orderResult.success) { setPaymentLoading(false); setPaymentStep('failed'); return }

    const { orderId, keyId, amount, currency } = orderResult.data
    const loaded = await loadRazorpayScript()
    if (!loaded) {
      setError('Could not load Razorpay. Check your internet connection.')
      setPaymentLoading(false); setPaymentStep('failed'); return
    }
    setPaymentLoading(false)

    // Map our 2 online method IDs to Razorpay method names
    const rzpMethodMap = { upi: 'upi', card: 'card' }

    const options = {
      key: keyId,
      amount,
      currency,
      name: 'MediCare+',
      description: `Appointment with ${activeDoctor.name}`,
      image: '/favicon.ico',
      order_id: orderId,
      prefill: {
        name: currentUser.name,
        email: currentUser.email,
        contact: currentUser.phone || '',
      },
      theme: { color: activeMethod?.highlight || '#0284c7' },
      // Show ONLY the chosen payment method in the Razorpay popup. Restrict UPI to QR flow only.
      config: {
        display: {
          blocks: {
            banks: {
              name: selectedMethod === 'upi' ? 'Pay via UPI QR Scanner' : 'Pay via Card',
              instruments: selectedMethod === 'upi'
                ? [
                    {
                      method: 'upi',
                      flows: ['qr']
                    }
                  ]
                : [
                    {
                      method: 'card'
                    }
                  ],
            },
          },
          sequence: ['block.banks'],
          preferences: { show_default_blocks: false },
        },
      },
      handler: async (response) => {
        setPaymentLoading(true)
        setPaymentStep('processing')
        const verifyResult = await verifyPayment({
          razorpayOrderId:   response.razorpay_order_id,
          razorpayPaymentId: response.razorpay_payment_id,
          razorpaySignature: response.razorpay_signature,
          appointmentId,
        })
        setPaymentLoading(false)
        if (verifyResult.success) {
          setPaymentStep('done')
          setShowSuccess(true)
          setTimeout(() => navigate('/appointments'), 2800)
        } else {
          setPaymentStep('failed')
          setError('Payment verification failed. Please contact support.')
        }
      },
      modal: {
        confirm_close: true,
        ondismiss: () => {
          setPaymentStep('idle')
          setError('Payment cancelled. Your appointment is on hold — complete payment to confirm it.')
        },
      },
    }
    const rzp = new window.Razorpay(options)
    rzp.on('payment.failed', (r) => { setPaymentStep('failed'); setError(`Payment failed: ${r.error?.description || 'Unknown error'}`) })
    rzp.open()
  }

  const handleSubmit = async (e) => {
    e.preventDefault(); setError('')
    if (!validate()) return
    isCash ? handleCashBooking() : handleOnlinePayment()
  }

  const buttonLabel = () => {
    if (paymentStep === 'booking')    return '⏳ Creating appointment…'
    if (paymentStep === 'opening')    return '⏳ Preparing payment…'
    if (paymentStep === 'processing') return '⏳ Verifying payment…'
    if (isCash) return '📅 Confirm Appointment'
    return `💳 Pay ₹${TOTAL_INR.toLocaleString('en-IN')} ${activeMethod ? `via ${activeMethod.label}` : '& Confirm'}`
  }

  return (
    <section className="section page-top booking-grid" style={{ position: 'relative' }}>
      <div className="section-head" style={{ gridColumn: '1 / -1', marginBottom: '0' }}>
        <span className="eyebrow" style={{ marginBottom: '12px', display: 'inline-block' }}>Fast scheduling</span>
        <h1 style={{ marginTop: '12px', marginBottom: '8px' }}>Book an Appointment</h1>
        <p style={{ margin: 0 }}>Select your specialist, date, a time slot, and payment method to confirm your visit.</p>
      </div>

      {/* ── Success overlay ── */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
            style={{
              position: 'fixed', inset: 0,
              background: 'rgba(255,255,255,0.88)', backdropFilter: 'blur(14px)',
              display: 'flex', flexDirection: 'column',
              justifyContent: 'center', alignItems: 'center',
              zIndex: 999, textAlign: 'center', padding: 24,
            }}
          >
            <motion.div
              initial={{ scale: 0 }} animate={{ scale: 1, rotate: 360 }}
              transition={{ type: 'spring', damping: 14 }}
              style={{
                width: 90, height: 90, borderRadius: '50%',
                background: 'linear-gradient(135deg,#10b981,#059669)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'white', fontSize: '2.6rem', marginBottom: 20,
                boxShadow: '0 12px 32px rgba(16,185,129,0.35)',
              }}
            >✓</motion.div>
            <h2 style={{ fontSize: '2rem', color: '#111827', margin: '0 0 8px' }}>
              {isCash ? 'Appointment Booked!' : 'Payment Successful!'}
            </h2>
            <p style={{ marginTop: 4, color: '#4b5563', fontSize: '1.05rem' }}>
              Your appointment with <strong>{activeDoctor?.name}</strong> is <strong>{isCash ? 'scheduled' : 'confirmed'}</strong>.
            </p>
            {!isCash && (
              <p style={{ marginTop: 6, color: '#10b981', fontWeight: 700, fontSize: '0.95rem' }}>
                {activeMethod?.icon} ₹{TOTAL_INR.toLocaleString('en-IN')} paid via {activeMethod?.label}
              </p>
            )}
            {isCash && (
              <p style={{ marginTop: 6, color: '#4b5563', fontSize: '0.9rem' }}>
                💵 Please bring ₹{TOTAL_INR.toLocaleString('en-IN')} on the day of your visit.
              </p>
            )}
            <p style={{ marginTop: 24, color: '#9ca3af', fontSize: '0.88rem' }}>Redirecting to your appointments…</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Loading overlay ── */}
      <AnimatePresence>
        {paymentLoading && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{
              position: 'fixed', inset: 0,
              background: 'rgba(2,26,46,0.58)', backdropFilter: 'blur(6px)',
              display: 'flex', flexDirection: 'column',
              justifyContent: 'center', alignItems: 'center',
              zIndex: 998, gap: 16,
            }}
          >
            <div style={{
              width: 52, height: 52, borderRadius: '50%',
              border: '4px solid rgba(255,255,255,0.15)',
              borderTop: `4px solid ${activeMethod?.highlight || '#0ea5e9'}`,
              animation: 'spin 0.9s linear infinite',
            }} />
            <p style={{ color: 'white', fontWeight: 600, fontSize: '1rem', margin: 0 }}>
              {paymentStep === 'booking'    && 'Creating your appointment…'}
              {paymentStep === 'opening'    && 'Preparing secure payment…'}
              {paymentStep === 'processing' && 'Verifying your payment…'}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Booking form ── */}
      <GlassCard className="form-card">
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

          {/* Error */}
          <AnimatePresence>
            {error && (
              <motion.div
                key="error"
                initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                style={{
                  color: 'var(--danger)', fontSize: '0.88rem', fontWeight: '600',
                  padding: '12px 16px', borderRadius: '10px',
                  background: 'var(--danger-light)', border: '1px solid #fecaca',
                }}
              >{error}</motion.div>
            )}
          </AnimatePresence>

          {/* Patient info */}
          <label>Full name<input value={patientName} onChange={(e) => setPatientName(e.target.value)} placeholder="Avery Johnson" required /></label>
          <label>Email<input type="email" value={patientEmail} onChange={(e) => setPatientEmail(e.target.value)} placeholder="avery@example.com" required /></label>

          {/* Doctor selection */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <label>Department<select value={specialty} onChange={handleSpecialtyChange}>{specialties.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
            <label>Doctor<select value={selectedDoctorId} onChange={handleDoctorChange}>{filteredDoctors.map((doc) => <option key={doc.id} value={doc.id}>{doc.name}</option>)}</select></label>
          </div>

          {/* Date */}
          <label>Date<input type="date" value={date} onChange={(e) => setDate(e.target.value)} required min={new Date().toISOString().split('T')[0]} max={`${new Date().getFullYear()}-12-31`} /></label>

          {/* Time slots */}
          <div>
            <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-soft)', marginBottom: '12px' }}>Available Time Slots</span>
            {activeDoctor ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {activeDoctor.availability.map((time) => (
                  <button key={time} type="button" className={`slot-btn${selectedSlot === time ? ' selected' : ''}`} onClick={() => setSelectedSlot(time)}>{time}</button>
                ))}
              </div>
            ) : <p style={{ opacity: 0.6, fontStyle: 'italic', fontSize: '0.9rem' }}>Select a doctor to view slots.</p>}
          </div>

          {/* Notes */}
          <label>Notes<textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Symptoms or visit goals" rows="3" /></label>

          {/* ════════════════════════════════════════════════════════
              PAYMENT METHOD SELECTOR
              ════════════════════════════════════════════════════════ */}
          <div>
            {/* Section header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: 'var(--gradient)', display: 'grid', placeItems: 'center',
                fontSize: '0.9rem', flexShrink: 0,
              }}>💳</div>
              <div>
                <span style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.01em' }}>
                  Select Payment Method
                </span>
                <span style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>Choose how you'd like to pay for this appointment</span>
              </div>
              {selectedMethod && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                  style={{
                    marginLeft: 'auto', fontSize: '0.72rem', fontWeight: 700,
                    color: activeMethod?.highlight, background: activeMethod?.highlightBg,
                    border: `1px solid ${activeMethod?.highlightBorder}`,
                    padding: '3px 10px', borderRadius: 999,
                  }}
                >
                  {activeMethod?.icon} {activeMethod?.label}
                </motion.span>
              )}
            </div>

            {/* Method grid — 2 columns on wide, 1 on mobile */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 10,
            }}>
              {PAYMENT_METHODS.map((method, i) => (
                <motion.div
                  key={method.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.3 }}
                >
                  <PaymentMethodCard
                    method={method}
                    selected={selectedMethod}
                    onSelect={setSelectedMethod}
                  />
                </motion.div>
              ))}
            </div>

            {/* Inline hint after selection */}
            <AnimatePresence>
              {selectedMethod && (
                <motion.div
                  key={selectedMethod}
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: 12 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    padding: '10px 14px', borderRadius: 10,
                    background: isCash ? '#f9fafb' : '#eff6ff',
                    border: `1px solid ${isCash ? '#e5e7eb' : '#bfdbfe'}`,
                    overflow: 'hidden',
                  }}
                >
                  <span style={{ fontSize: '1rem' }}>{isCash ? '📌' : '🔒'}</span>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: isCash ? '#6b7280' : '#1d4ed8', lineHeight: 1.5 }}>
                    {isCash
                      ? 'Your appointment will be scheduled. Please carry ₹' + TOTAL_INR.toLocaleString('en-IN') + ' on the day of your visit.'
                      : `Secure checkout powered by Razorpay. You'll pay ₹${TOTAL_INR.toLocaleString('en-IN')} via ${activeMethod?.label}.`
                    }
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Submit */}
          <AnimatedButton type="submit" disabled={paymentLoading || paymentStep === 'processing'}>
            {buttonLabel()}
          </AnimatedButton>
        </form>
      </GlassCard>

      {/* ── Booking summary sidebar ── */}
      <GlassCard className="summary" style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: 'fit-content' }}>
        <h2>Appointment Summary</h2>

        {/* Doctor info */}
        {activeDoctor && (
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center', paddingBottom: '16px', borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
            <img src={activeDoctor.image} alt={activeDoctor.name} style={{ width: '64px', height: '64px', borderRadius: '12px', objectFit: 'cover' }} />
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '700', margin: 0 }}>{activeDoctor.name}</h3>
              <p style={{ fontSize: '0.85rem', color: '#666', margin: '2px 0 0' }}>{activeDoctor.specialty} Department</p>
              <p style={{ fontSize: '0.8rem', color: '#999', margin: '2px 0 0' }}>★ {activeDoctor.rating} Patient Rating</p>
            </div>
          </div>
        )}

        {/* Date & time */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.92rem', color: '#4b5563' }}>
          {date && <p style={{ display: 'flex', justifyContent: 'space-between', margin: 0 }}>Date: <strong style={{ color: '#111827' }}>{new Date(date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</strong></p>}
          {selectedSlot && <p style={{ display: 'flex', justifyContent: 'space-between', margin: 0 }}>Time: <strong style={{ color: '#111827' }}>{selectedSlot}</strong></p>}
        </div>

        {/* Fee breakdown */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingTop: '16px', borderTop: '1px solid rgba(0,0,0,0.08)' }}>
          <p style={{ display: 'flex', justifyContent: 'space-between', margin: 0 }}>Consultation fee <strong>₹{CONSULTATION_FEE.toLocaleString('en-IN')}</strong></p>
          <p style={{ display: 'flex', justifyContent: 'space-between', margin: 0 }}>Care coordination <strong>₹{COORDINATION_FEE.toLocaleString('en-IN')}</strong></p>
          <p className="total" style={{ borderTop: 'none', paddingTop: 0, display: 'flex', justifyContent: 'space-between', margin: 0 }}>Total <strong>₹{TOTAL_INR.toLocaleString('en-IN')}</strong></p>
        </div>

        {/* Selected payment method badge in summary */}
        <div style={{ paddingTop: 14, borderTop: '1px solid rgba(0,0,0,0.08)' }}>
          <p style={{ margin: '0 0 8px', fontSize: '0.72rem', color: '#6b7280', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Payment Method
          </p>
          <AnimatePresence mode="wait">
            {selectedMethod ? (
              <motion.div
                key={selectedMethod}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.2 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '10px 14px', borderRadius: 10,
                  background: activeMethod?.highlightBg,
                  border: `1px solid ${activeMethod?.highlightBorder}`,
                }}
              >
                <span style={{ fontSize: '1.3rem' }}>{activeMethod?.icon}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem', color: activeMethod?.highlight }}>{activeMethod?.label}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>{activeMethod?.description}</div>
                </div>
                <span style={{
                  marginLeft: 'auto', fontSize: '0.65rem', fontWeight: 700,
                  textTransform: 'uppercase', letterSpacing: '0.05em',
                  color: activeMethod?.highlight, background: 'white',
                  border: `1px solid ${activeMethod?.highlightBorder}`,
                  padding: '2px 8px', borderRadius: 999,
                }}>Selected</span>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px',
                  borderRadius: 10, background: '#f8fafc', border: '1px dashed #d1d5db',
                }}
              >
                <span style={{ fontSize: '1.1rem', opacity: 0.4 }}>💳</span>
                <span style={{ fontSize: '0.82rem', color: '#9ca3af', fontStyle: 'italic' }}>Not selected yet</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* All available methods */}
        <div>
          <p style={{ margin: '0 0 8px', fontSize: '0.72rem', color: '#6b7280', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            We Accept
          </p>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
            {PAYMENT_METHODS.map(m => (
              <span
                key={m.id}
                onClick={() => setSelectedMethod(m.id)}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 5,
                  background: selectedMethod === m.id ? m.highlightBg : '#f8fafc',
                  border: `1px solid ${selectedMethod === m.id ? m.highlightBorder : '#e2e8f0'}`,
                  borderRadius: 6, padding: m.id === 'card' ? '4px 8px' : '4px 10px',
                  fontSize: '0.72rem', fontWeight: 600,
                  color: selectedMethod === m.id ? m.highlight : '#374151',
                  cursor: 'pointer', transition: 'all 0.18s',
                }}
              >
                {m.id === 'card' ? <CardLogos /> : m.icon}
                {m.id !== 'card' && ` ${m.label}`}
                {m.id === 'card' && <span style={{ marginLeft: 2 }}>{m.label}</span>}
              </span>
            ))}
          </div>
        </div>
      </GlassCard>

      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </section>
  )
}
