import { createContext, useContext, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { doctors as initialDoctors } from '../data/healthcareData'

const HealthcareContext = createContext(null)

const defaultPatient = {
  name: 'Avery Johnson',
  email: 'avery@example.com',
  phone: '+1 555 0198',
  insurance: 'Aetna Premium',
  address: '1200 Wellness Ave',
  role: 'Patient'
}

const initialAppointments = [
  {
    id: 'apt-1',
    doctorName: 'Dr. Maya Chen',
    department: 'Cardiology',
    date: '2026-06-04',
    time: '10:30 AM',
    status: 'Confirmed',
    patientName: 'Avery Johnson',
    patientEmail: 'avery@example.com',
    notes: 'Routine cardiovascular follow-up.'
  },
  {
    id: 'apt-2',
    doctorName: 'Dr. Sofia Rivera',
    department: 'Pediatrics',
    date: '2026-05-12',
    time: '02:00 PM',
    status: 'Completed',
    patientName: 'Avery Johnson',
    patientEmail: 'avery@example.com',
    notes: 'General checkup for vaccine schedules.'
  },
  {
    id: 'apt-3',
    doctorName: 'Dr. Noah Williams',
    department: 'Orthopedics',
    date: '2026-04-28',
    time: '11:15 AM',
    status: 'Completed',
    patientName: 'Avery Johnson',
    patientEmail: 'avery@example.com',
    notes: 'Post-injury knee check.'
  }
]

export function HealthcareProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('cc_user')
    return saved ? JSON.parse(saved) : defaultPatient
  })

  const [appointments, setAppointments] = useState(() => {
    const saved = localStorage.getItem('cc_appointments')
    return saved ? JSON.parse(saved) : initialAppointments
  })

  const [doctors, setDoctors] = useState(initialDoctors)

  const [toasts, setToasts] = useState([])

  const addToast = (message, type = 'info') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 3500)
  }

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('cc_user', JSON.stringify(currentUser))
    } else {
      localStorage.removeItem('cc_user')
    }
  }, [currentUser])

  useEffect(() => {
    localStorage.setItem('cc_appointments', JSON.stringify(appointments))
  }, [appointments])

  const login = (email, password) => {
    // Basic mock authentication routing
    if (email === 'admin@claritycare.com' && password === 'admin') {
      const adminUser = {
        name: 'Administrator',
        email: 'admin@claritycare.com',
        role: 'Admin'
      }
      setCurrentUser(adminUser)
      addToast('Welcome back, Administrator!', 'success')
      return { success: true, user: adminUser }
    } else {
      // Log in as standard patient
      const patientName = email.split('@')[0].split('.').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ') || 'Avery Johnson'
      const patientUser = {
        name: patientName,
        email: email,
        phone: '+1 555 0198',
        insurance: 'Aetna Premium',
        address: '1200 Wellness Ave',
        role: 'Patient'
      }
      setCurrentUser(patientUser)
      addToast(`Logged in as ${patientName}.`, 'success')
      return { success: true, user: patientUser }
    }
  }

  const logout = () => {
    setCurrentUser(null)
    addToast('Logged out successfully.', 'info')
  }

  const register = (email, name) => {
    const newUser = {
      name,
      email,
      phone: '',
      insurance: '',
      address: '',
      role: 'Patient'
    }
    setCurrentUser(newUser)
    addToast(`Account created! Welcome, ${name}.`, 'success')
    return { success: true, user: newUser }
  }

  const updateUserProfile = (updatedFields) => {
    setCurrentUser(prev => {
      if (!prev) return null
      return { ...prev, ...updatedFields }
    })
    addToast('Profile changes saved successfully.', 'success')
  }

  const bookAppointment = (details) => {
    const newAppointment = {
      id: `apt-${Date.now()}`,
      status: 'Confirmed', // Automatically confirm in our simulator
      ...details
    }
    setAppointments(prev => [newAppointment, ...prev])
    addToast(`Appointment scheduled with ${details.doctorName}.`, 'success')
    return newAppointment
  }

  const cancelAppointment = (id) => {
    setAppointments(prev =>
      prev.map(apt => apt.id === id ? { ...apt, status: 'Cancelled' } : apt)
    )
    addToast('Appointment cancelled successfully.', 'warning')
  }

  const updateAppointmentStatus = (id, newStatus) => {
    setAppointments(prev =>
      prev.map(apt => apt.id === id ? { ...apt, status: newStatus } : apt)
    )
    addToast(`Appointment status updated to ${newStatus}.`, 'info')
  }

  return (
    <HealthcareContext.Provider value={{
      currentUser,
      appointments,
      doctors,
      login,
      logout,
      register,
      updateUserProfile,
      bookAppointment,
      cancelAppointment,
      updateAppointmentStatus,
      toasts,
      addToast,
      removeToast
    }}>
      {children}

      {/* Dynamic Floating Toast Container */}
      <div 
        style={{
          position: 'fixed',
          top: '24px',
          right: '24px',
          zIndex: 99999,
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          width: '340px',
          maxWidth: 'calc(100vw - 48px)',
          pointerEvents: 'none'
        }}
      >
        <AnimatePresence>
          {toasts.map(toast => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -20, scale: 0.92, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, scale: 0.92, filter: 'blur(4px)' }}
              transition={{ type: 'spring', damping: 16, stiffness: 220 }}
              style={{
                pointerEvents: 'auto',
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(16px)',
                border: '1px solid',
                borderColor: toast.type === 'success' 
                  ? 'rgba(16, 185, 129, 0.18)' 
                  : toast.type === 'warning' 
                    ? 'rgba(245, 158, 11, 0.18)' 
                    : 'rgba(2, 132, 199, 0.18)',
                borderRadius: '16px',
                padding: '16px 20px',
                boxShadow: '0 10px 30px -5px rgba(15, 23, 42, 0.08), 0 4px 12px -2px rgba(15, 23, 42, 0.03)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '14px',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Left-edge status color tag */}
              <div 
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  bottom: 0,
                  width: '4px',
                  background: toast.type === 'success' 
                    ? '#10b981' 
                    : toast.type === 'warning' 
                      ? '#f59e0b' 
                      : '#0284c7'
                }}
              />
              
              <div style={{ flex: 1, paddingLeft: '6px' }}>
                <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: '600', color: '#1e293b', lineHeight: '1.4' }}>
                  {toast.message}
                </p>
              </div>
              
              <button 
                type="button"
                onClick={() => removeToast(toast.id)}
                style={{
                  border: 'none',
                  background: 'none',
                  color: '#94a3b8',
                  fontSize: '1.1rem',
                  cursor: 'pointer',
                  padding: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '50%',
                  transition: 'all 0.2s',
                  width: '24px',
                  height: '24px'
                }}
                onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.05)'; e.currentTarget.style.color = '#334155'; }}
                onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#94a3b8'; }}
              >
                ✕
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </HealthcareContext.Provider>
  )
}

export function useHealthcare() {
  const context = useContext(HealthcareContext)
  if (!context) {
    throw new Error('useHealthcare must be used within a HealthcareProvider')
  }
  return context
}
