import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function DoctorCrudModal({ isOpen, onClose, onSave, doctor = null }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [specialty, setSpecialty] = useState('General Medicine')
  const [experience, setExperience] = useState('5 years')
  const [qualifications, setQualifications] = useState('MBBS')
  const [consultationFee, setConsultationFee] = useState(2000)

  useEffect(() => {
    if (doctor) {
      setName(doctor.name || '')
      setEmail(doctor.email || '')
      setSpecialty(doctor.specialty || 'General Medicine')
      setExperience(doctor.experience || '5 years')
      setQualifications(doctor.qualifications || 'MBBS')
      setConsultationFee(doctor.consultationFee || 2000)
    } else {
      setName('')
      setEmail('')
      setSpecialty('General Medicine')
      setExperience('5 years')
      setQualifications('MBBS')
      setConsultationFee(2000)
    }
  }, [doctor, isOpen])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name || !email) return
    onSave({
      name,
      email,
      specialty,
      experience,
      qualifications,
      consultationFee: Number(consultationFee)
    })
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 1000,
          display: 'grid', placeItems: 'center', padding: 20
        }}>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed', inset: 0,
              background: 'rgba(15, 23, 42, 0.4)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)'
            }}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            style={{
              background: 'white', borderRadius: 24,
              width: '100%', maxWidth: 480,
              boxShadow: '0 20px 50px -12px rgba(2, 80, 150, 0.25)',
              border: '1px solid var(--line)',
              position: 'relative', zIndex: 1001,
              overflow: 'hidden'
            }}
          >
            {/* Header */}
            <div style={{
              padding: '24px 28px', borderBottom: '1px solid var(--line)',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)'
            }}>
              <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-soft)', fontFamily: 'var(--font-heading)' }}>
                {doctor ? '✏️ Edit Specialist' : '➕ Register Specialist'}
              </h3>
              <button
                type="button"
                onClick={onClose}
                style={{
                  border: 'none', background: 'none', cursor: 'pointer',
                  color: 'var(--muted)', fontSize: '1.2rem', padding: 4,
                  display: 'grid', placeItems: 'center', borderRadius: '50%',
                  transition: 'all 0.2s'
                }}
                onMouseOver={e => e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.06)'}
                onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}
              >✕</button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} style={{ padding: '28px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 28 }}>
                {/* Name */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-soft)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="e.g. Dr. Maya Chen"
                    style={{
                      padding: '12px 16px', borderRadius: 12, border: '1px solid var(--line)',
                      fontSize: '0.92rem', outline: 'none', transition: 'all 0.2s'
                    }}
                    onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                    onBlur={e => e.target.style.borderColor = 'var(--line)'}
                  />
                </div>

                {/* Email */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-soft)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Email Address</label>
                  <input
                    type="email"
                    required
                    disabled={!!doctor}
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="e.g. doctor@hospital.com"
                    style={{
                      padding: '12px 16px', borderRadius: 12, border: '1px solid var(--line)',
                      fontSize: '0.92rem', outline: 'none', transition: 'all 0.2s',
                      background: doctor ? '#f8fafc' : 'white',
                      color: doctor ? 'var(--muted)' : 'var(--text)'
                    }}
                    onFocus={e => !doctor && (e.target.style.borderColor = 'var(--primary)')}
                    onBlur={e => !doctor && (e.target.style.borderColor = 'var(--line)')}
                  />
                </div>

                {/* Specialty */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-soft)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Specialty Department</label>
                  <select
                    value={specialty}
                    onChange={e => setSpecialty(e.target.value)}
                    style={{
                      padding: '12px 16px', borderRadius: 12, border: '1px solid var(--line)',
                      fontSize: '0.92rem', outline: 'none', background: 'white'
                    }}
                  >
                    <option value="Cardiology">Cardiology</option>
                    <option value="Neurology">Neurology</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Dermatology">Dermatology</option>
                    <option value="Orthopedics">Orthopedics</option>
                    <option value="General Medicine">General Medicine</option>
                  </select>
                </div>

                {/* Grid row: Experience / Fees */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-soft)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Experience</label>
                    <input
                      type="text"
                      required
                      value={experience}
                      onChange={e => setExperience(e.target.value)}
                      placeholder="e.g. 10 years"
                      style={{
                        padding: '12px 16px', borderRadius: 12, border: '1px solid var(--line)',
                        fontSize: '0.92rem', outline: 'none'
                      }}
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-soft)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Consultation Fee (₹)</label>
                    <input
                      type="number"
                      required
                      readOnly
                      value={consultationFee}
                      style={{
                        padding: '12px 16px', borderRadius: 12, border: '1px solid var(--line)',
                        fontSize: '0.92rem', outline: 'none', backgroundColor: '#f1f5f9',
                        color: '#64748b', cursor: 'not-allowed'
                      }}
                    />
                  </div>
                </div>

                {/* Qualifications */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-soft)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Qualifications</label>
                  <input
                    type="text"
                    required
                    value={qualifications}
                    onChange={e => setQualifications(e.target.value)}
                    placeholder="e.g. MBBS, MD, DM"
                    style={{
                      padding: '12px 16px', borderRadius: 12, border: '1px solid var(--line)',
                      fontSize: '0.92rem', outline: 'none'
                    }}
                  />
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
                <button
                  type="button"
                  onClick={onClose}
                  style={{
                    padding: '11px 22px', borderRadius: 12, border: '1px solid var(--line)',
                    background: 'white', color: 'var(--text-soft)', fontWeight: 700,
                    fontSize: '0.9rem', cursor: 'pointer', transition: 'all 0.2s'
                  }}
                  onMouseOver={e => e.currentTarget.style.background = '#f8fafc'}
                  onMouseOut={e => e.currentTarget.style.background = 'white'}
                >Cancel</button>
                <button
                  type="submit"
                  style={{
                    padding: '11px 26px', borderRadius: 12, border: 'none',
                    background: 'var(--gradient)', color: 'white', fontWeight: 700,
                    fontSize: '0.9rem', cursor: 'pointer', boxShadow: '0 4px 12px rgba(2, 132, 199, 0.25)',
                    transition: 'transform 0.2s'
                  }}
                  onMouseOver={e => e.currentTarget.style.transform = 'translateY(-1px)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'none'}
                >Save Specialist</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
