import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useHealthcare } from '../context/HealthcareContext'
import AppointmentCard from '../components/AppointmentCard'
import GlassCard from '../components/GlassCard'
import AnimatedButton from '../components/AnimatedButton'

export default function UserProfile() {
  const { currentUser, appointments, updateUserProfile, cancelAppointment } = useHealthcare()
  const [isEditing, setIsEditing] = useState(false)
  
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [insurance, setInsurance] = useState('')
  const [address, setAddress] = useState('')
  const [email, setEmail] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name || '')
      setEmail(currentUser.email || '')
      setPhone(currentUser.phone || '')
      setInsurance(currentUser.insurance || '')
      setAddress(currentUser.address || '')
    }
  }, [currentUser])

  if (!currentUser) {
    return (
      <section className="section page-top" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        <GlassCard style={{ padding: '56px 40px' }}>
          <div style={{
            width: 64, height: 64, borderRadius: '50%',
            background: 'var(--primary-light)',
            border: '2px solid var(--primary-mid)',
            display: 'grid', placeItems: 'center',
            margin: '0 auto 20px',
            fontSize: '1.5rem'
          }}>🔒</div>
          <h2 style={{ margin: '0 0 10px' }}>Access Denied</h2>
          <p style={{ margin: '12px 0 20px' }}>Please log in to view your patient profile.</p>
        </GlassCard>
      </section>
    )
  }

  const handleSave = () => {
    updateUserProfile({ name, phone, insurance, address, email })
    setIsEditing(false)
    setSuccessMsg('Profile updated successfully!')
    setTimeout(() => setSuccessMsg(''), 3000)
  }

  const userAppointments = appointments.filter(
    (apt) => apt.patientEmail?.toLowerCase() === currentUser.email?.toLowerCase()
  )

  const initials = (currentUser.name || 'P').split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()

  return (
    <section className="section page-top profile-grid">
      {/* Profile Info Card */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <GlassCard style={{ position: 'relative', overflow: 'hidden' }}>
            {/* Decorative accent */}
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0, height: '80px',
              background: 'var(--gradient)',
              zIndex: 0
            }} />
            
            {/* Avatar */}
            <div style={{ position: 'relative', zIndex: 1, marginBottom: '16px' }}>
              <div style={{
                width: 72, height: 72,
                borderRadius: '18px',
                background: 'white',
                border: '3px solid white',
                boxShadow: '0 8px 24px -4px rgba(2, 80, 150, 0.2)',
                display: 'grid', placeItems: 'center',
                fontFamily: 'var(--font-heading)',
                fontWeight: 800,
                fontSize: '1.5rem',
                color: 'var(--primary)',
              }}>
                {initials}
              </div>
            </div>

            <div style={{ position: 'relative', zIndex: 1 }}>
              <span className="eyebrow" style={{ marginBottom: '8px', display: 'inline-block' }}>Patient profile</span>

              {isEditing ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px', width: '100%' }}>
                  <label>
                    Full Name
                    <input value={name} onChange={(e) => setName(e.target.value)} />
                  </label>
                  <label>
                    Email
                    <input value={email} onChange={(e) => setEmail(e.target.value)} />
                  </label>
                </div>
              ) : (
                <>
                  <h1 style={{ marginTop: '8px', fontSize: '1.75rem', marginBottom: '4px' }}>{currentUser.name}</h1>
                  <p style={{ color: 'var(--primary)', fontWeight: '600', margin: '0 0 4px', fontSize: '0.9rem' }}>{currentUser.email}</p>
                  <p style={{ marginTop: '8px', fontSize: '0.85rem', color: 'var(--muted)' }}>Member since 2023 · Downtown Care Center</p>
                </>
              )}

              {successMsg && (
                <div style={{
                  color: '#065f46',
                  fontSize: '0.88rem',
                  marginTop: '12px',
                  fontWeight: '600',
                  padding: '10px 16px',
                  borderRadius: '10px',
                  background: 'var(--success-light)',
                  border: '1px solid var(--success-border)'
                }}>
                  ✓ {successMsg}
                </div>
              )}
              
              <div style={{ marginTop: '24px' }}>
                {isEditing ? (
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <AnimatedButton className="btn-small" onClick={handleSave}>Save Changes</AnimatedButton>
                    <button 
                      type="button" 
                      onClick={() => {
                        setName(currentUser.name || '')
                        setEmail(currentUser.email || '')
                        setIsEditing(false)
                      }}
                      style={{
                        background: 'var(--bg)',
                        border: '1px solid var(--line)',
                        color: 'var(--muted)',
                        padding: '10px 18px',
                        borderRadius: '10px',
                        cursor: 'pointer',
                        fontWeight: '600',
                        fontSize: '0.88rem',
                        transition: 'all 0.2s'
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <AnimatedButton className="btn-small" onClick={() => setIsEditing(true)}>Edit Profile</AnimatedButton>
                )}
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Quick Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          {[
            ['Total Visits', userAppointments.length],
            ['Upcoming', userAppointments.filter(a => a.status === 'Confirmed' || a.status === 'Pending').length],
          ].map(([label, value]) => (
            <div key={label} style={{
              padding: '18px 20px',
              background: 'white',
              border: '1px solid var(--line)',
              borderTop: '3px solid var(--primary)',
              borderRadius: '14px',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary)' }}>{value}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: 4 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Details Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      >
        <GlassCard className="form-card" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ marginBottom: '4px' }}>
            <span className="eyebrow" style={{ marginBottom: '8px', display: 'inline-block' }}>Contact details</span>
            <h3 style={{ margin: '8px 0 0', fontSize: '1.1rem' }}>Personal Information</h3>
          </div>
          <label>
            Phone number
            <input 
              value={isEditing ? phone : (currentUser.phone || 'Not provided')} 
              onChange={(e) => setPhone(e.target.value)} 
              disabled={!isEditing} 
              placeholder="+1 555 0198"
            />
          </label>
          <label>
            Insurance provider
            <input 
              value={isEditing ? insurance : (currentUser.insurance || 'Not provided')} 
              onChange={(e) => setInsurance(e.target.value)} 
              disabled={!isEditing} 
              placeholder="Aetna Premium"
            />
          </label>
          <label>
            Home address
            <input 
              value={isEditing ? address : (currentUser.address || 'Not provided')} 
              onChange={(e) => setAddress(e.target.value)} 
              disabled={!isEditing} 
              placeholder="1200 Wellness Ave"
            />
          </label>
        </GlassCard>
      </motion.div>
      
      {/* Appointments Section */}
      <div className="stack wide-section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <div>
            <span className="eyebrow" style={{ marginBottom: '8px', display: 'inline-block' }}>Appointment history</span>
            <h2 style={{ margin: '8px 0 0', fontSize: '1.5rem' }}>My Appointments</h2>
          </div>
        </div>
        {userAppointments.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '20px' }}>
            {userAppointments.map((appointment) => (
              <AppointmentCard 
                key={appointment.id} 
                appointment={appointment} 
                onCancel={cancelAppointment}
              />
            ))}
          </div>
        ) : (
          <GlassCard style={{ textAlign: 'center', padding: '48px 20px', marginTop: '20px' }}>
            <div style={{ fontSize: '2rem', marginBottom: '12px' }}>📅</div>
            <p style={{ margin: 0, fontStyle: 'italic' }}>No appointments booked yet.</p>
          </GlassCard>
        )}
      </div>
    </section>
  )
}
