import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useHealthcare } from '../context/HealthcareContext'
import AnimatedButton from '../components/AnimatedButton'
import GlassCard from '../components/GlassCard'

export default function Booking() {
  const { currentUser, doctors, bookAppointment } = useHealthcare()
  const location = useLocation()
  const navigate = useNavigate()

  // Retrieve initial state from navigation if passed
  const initialDoctorId = location.state?.doctorId || ''
  const initialDoctor = doctors.find((d) => d.id === initialDoctorId)
  const initialSpecialty = initialDoctor ? initialDoctor.specialty : (doctors[0]?.specialty || '')

  // Form states
  const [patientName, setPatientName] = useState(currentUser?.name || '')
  const [patientEmail, setPatientEmail] = useState(currentUser?.email || '')
  const [date, setDate] = useState('')
  const [specialty, setSpecialty] = useState(initialSpecialty)
  const [selectedDoctorId, setSelectedDoctorId] = useState(initialDoctorId || doctors[0]?.id || '')
  const [selectedSlot, setSelectedSlot] = useState('')
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)

  // Sync with logged in user
  useEffect(() => {
    if (currentUser) {
      setPatientName(currentUser.name)
      setPatientEmail(currentUser.email)
    }
  }, [currentUser])

  // Get active doctor object
  const activeDoctor = doctors.find((d) => d.id === selectedDoctorId) || doctors[0]

  // Unique specialties for selector
  const specialties = [...new Set(doctors.map((d) => d.specialty))]

  // Doctors in currently selected specialty
  const filteredDoctors = doctors.filter((d) => d.specialty === specialty)

  // Handle specialty changes
  const handleSpecialtyChange = (e) => {
    const spec = e.target.value
    setSpecialty(spec)
    const firstDoc = doctors.find((d) => d.specialty === spec)
    if (firstDoc) {
      setSelectedDoctorId(firstDoc.id)
      setSelectedSlot('')
    }
  }

  // Handle doctor changes
  const handleDoctorChange = (e) => {
    const docId = e.target.value
    setSelectedDoctorId(docId)
    setSelectedSlot('')
    const doc = doctors.find((d) => d.id === docId)
    if (doc) {
      setSpecialty(doc.specialty)
    }
  }

  const handleConfirm = (e) => {
    e.preventDefault()
    setError('')

    if (!patientName) {
      setError('Full name is required.')
      return
    }
    if (!patientEmail) {
      setError('Email address is required.')
      return
    }
    if (!date) {
      setError('Please select an appointment date.')
      return
    }
    if (!selectedSlot) {
      setError('Please select an available time slot.')
      return
    }

    const newApt = {
      doctorName: activeDoctor.name,
      department: activeDoctor.specialty,
      date: new Date(date).toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
      time: selectedSlot,
      patientName,
      patientEmail,
      notes
    }

    bookAppointment(newApt)
    setShowSuccess(true)
    setTimeout(() => {
      navigate('/appointments')
    }, 2500)
  }

  return (
    <section className="section page-top booking-grid" style={{ position: 'relative' }}>
      <div className="section-head" style={{ gridColumn: '1 / -1', marginBottom: '0' }}>
        <span className="eyebrow" style={{ marginBottom: '12px', display: 'inline-block' }}>Fast scheduling</span>
        <h1 style={{ marginTop: '12px', marginBottom: '8px' }}>Book an Appointment</h1>
        <p style={{ margin: 0 }}>Select your specialist, date, and a convenient time slot to confirm your visit.</p>
      </div>

      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="success-overlay"
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(255, 255, 255, 0.8)',
              backdropFilter: 'blur(12px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              zIndex: 999,
              textAlign: 'center'
            }}
          >
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1, rotate: 360 }}
              transition={{ type: 'spring', damping: 15 }}
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: '#10b981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '2.5rem',
                marginBottom: '20px',
                boxShadow: '0 10px 25px rgba(16, 185, 129, 0.3)'
              }}
            >
              ✓
            </motion.div>
            <h2 style={{ fontSize: '2rem', color: '#111827' }}>Appointment Booked!</h2>
            <p style={{ marginTop: '8px', color: '#4b5563', fontSize: '1.1rem' }}>
              Your visit with {activeDoctor?.name} has been confirmed.
            </p>
            <p style={{ marginTop: '24px', color: '#9ca3af', fontSize: '0.9rem' }}>
              Redirecting you to your appointments calendar...
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <GlassCard className="form-card">
        <form onSubmit={handleConfirm} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {error && (
            <div style={{ 
              color: 'var(--danger)', 
              fontSize: '0.88rem', 
              fontWeight: '600',
              padding: '12px 16px',
              borderRadius: '10px',
              background: 'var(--danger-light)',
              border: '1px solid #fecaca'
            }}>
              {error}
            </div>
          )}

          <label>
            Full name
            <input 
              value={patientName} 
              onChange={(e) => setPatientName(e.target.value)} 
              placeholder="Avery Johnson" 
              required
            />
          </label>

          <label>
            Email
            <input 
              type="email" 
              value={patientEmail} 
              onChange={(e) => setPatientEmail(e.target.value)} 
              placeholder="avery@example.com" 
              required
            />
          </label>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <label>
              Department
              <select value={specialty} onChange={handleSpecialtyChange}>
                {specialties.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>

            <label>
              Doctor
              <select value={selectedDoctorId} onChange={handleDoctorChange}>
                {filteredDoctors.map((doc) => (
                  <option key={doc.id} value={doc.id}>{doc.name}</option>
                ))}
              </select>
            </label>
          </div>

          <label>
            Date
            <input 
              type="date" 
              value={date} 
              onChange={(e) => setDate(e.target.value)} 
              required
              min={new Date().toISOString().split('T')[0]}
            />
          </label>

          <div>
            <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-soft)', marginBottom: '12px', letterSpacing: '-0.01em' }}>
              Available Time Slots
            </span>
            {activeDoctor ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {activeDoctor.availability.map((time) => {
                  const isSelected = selectedSlot === time
                  return (
                    <button
                      key={time}
                      type="button"
                      className={`slot-btn${isSelected ? ' selected' : ''}`}
                      onClick={() => setSelectedSlot(time)}
                    >
                      {time}
                    </button>
                  )
                })}
              </div>
            ) : (
              <p style={{ opacity: 0.6, fontStyle: 'italic', fontSize: '0.9rem' }}>Select a doctor to view slots.</p>
            )}
          </div>

          <label>
            Notes
            <textarea 
              value={notes} 
              onChange={(e) => setNotes(e.target.value)} 
              placeholder="Symptoms or visit goals" 
              rows="3"
            />
          </label>

          <AnimatedButton type="submit">Confirm Booking</AnimatedButton>
        </form>
      </GlassCard>

      <GlassCard className="summary" style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: 'fit-content' }}>
        <h2>Appointment Summary</h2>
        
        {activeDoctor && (
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center', paddingBottom: '16px', borderBottom: '1px solid rgba(0, 0, 0, 0.08)' }}>
            <img 
              src={activeDoctor.image} 
              alt={activeDoctor.name} 
              style={{ width: '64px', height: '64px', borderRadius: '12px', objectFit: 'cover' }}
            />
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '700', margin: 0 }}>{activeDoctor.name}</h3>
              <p style={{ fontSize: '0.85rem', color: '#666', margin: '2px 0 0' }}>{activeDoctor.specialty} Department</p>
              <p style={{ fontSize: '0.8rem', color: '#999', margin: '2px 0 0' }}>★ {activeDoctor.rating} Patient Rating</p>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.92rem', color: '#4b5563' }}>
          {date && (
            <p style={{ display: 'flex', justifyContent: 'space-between' }}>
              Date: <strong style={{ color: '#111827' }}>{new Date(date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</strong>
            </p>
          )}
          {selectedSlot && (
            <p style={{ display: 'flex', justifyContent: 'space-between' }}>
              Time: <strong style={{ color: '#111827' }}>{selectedSlot}</strong>
            </p>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingTop: '16px', borderTop: '1px solid rgba(0, 0, 0, 0.08)' }}>
          <p>Consultation fee <strong>₹9,999</strong></p>
          <p>Care coordination <strong>₹1,499</strong></p>
          <p className="total" style={{ borderTop: 'none', paddingTop: 0 }}>Total <strong>₹11,498</strong></p>
        </div>
      </GlassCard>
    </section>
  )
}
