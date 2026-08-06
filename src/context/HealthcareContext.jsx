import { createContext, useContext, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import api from '../config/api'
import { doctors as initialDoctors } from '../data/healthcareData'

const HealthcareContext = createContext(null)

export function HealthcareProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('cc_user')
    return saved ? JSON.parse(saved) : null
  })

  const [appointments, setAppointments] = useState([])
  const [doctors, setDoctors] = useState(initialDoctors)
  const [toasts, setToasts] = useState([])
  const [isLoading, setIsLoading] = useState(false)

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
    const fetchDoctors = async () => {
      try {
        const response = await api.get('/doctors');
        if (response.data && response.data.length > 0) {
          const mergedDoctors = initialDoctors.map(frontDoc => {
            const backDoc = response.data.find(d => d.name === frontDoc.name);
            if (backDoc) {
              return { ...frontDoc, id: backDoc.id };
            }
            return frontDoc;
          }).filter(d => typeof d.id === 'number'); // Only keep doctors that exist in the backend
          
          setDoctors(mergedDoctors);
        }
      } catch (error) {
        console.error('Error fetching doctors:', error);
      }
    };
    fetchDoctors();
  }, []);

  useEffect(() => {
    const fetchAppointments = async () => {
      if (currentUser && currentUser.token) {
        setIsLoading(true);
        try {
          const endpoint = currentUser.role === 'DOCTOR' ? '/appointments/doctor' : '/appointments/patient';
          const response = await api.get(endpoint);
          setAppointments(response.data);
        } catch (error) {
          console.error('Error fetching appointments:', error);
          addToast('Failed to fetch appointments', 'error');
        } finally {
          setIsLoading(false);
        }
      } else {
        setAppointments([]);
      }
    };
    fetchAppointments();
  }, [currentUser]);

  const login = async (email, password) => {
    setIsLoading(true)
    try {
      const response = await api.post('/auth/login', { email, password })
      const data = response.data
      const user = {
        name: data.name,
        email: data.email,
        role: data.role,
        token: data.token
      }
      setCurrentUser(user)
      addToast(`Welcome back, ${data.name}!`, 'success')
      setIsLoading(false)
      return { success: true, user }
    } catch (error) {
      setIsLoading(false)
      const msg = error.response?.data?.message || 'Invalid credentials'
      addToast(msg, 'error')
      return { success: false, error: msg }
    }
  }

  const logout = () => {
    setCurrentUser(null)
    setAppointments([])
    addToast('Logged out successfully.', 'info')
  }

  const register = async (email, name, password) => {
    setIsLoading(true)
    try {
      const response = await api.post('/auth/register', { email, name, password, role: 'PATIENT' })
      addToast(`Account created! Please log in.`, 'success')
      setIsLoading(false)
      return { success: true, user: response.data }
    } catch (error) {
      setIsLoading(false)
      const msg = error.response?.data?.message || 'Registration failed'
      addToast(msg, 'error')
      return { success: false, error: msg }
    }
  }

  /**
   * Step 1 of Razorpay flow: creates an order on the backend.
   * paymentMethod: 'upi' | 'credit_card' | 'debit_card' | 'net_banking' | 'wallet'
   */
  const createPaymentOrder = async (appointmentId, amountPaise, currency = 'INR', paymentMethod = null) => {
    try {
      const response = await api.post('/payments/create-order', {
        appointmentId,
        amount: amountPaise,
        currency,
        paymentMethod,
      })
      return { success: true, data: response.data }
    } catch (error) {
      const msg = error.response?.data?.error || 'Failed to create payment order'
      addToast(msg, 'error')
      return { success: false, error: msg }
    }
  }

  /**
   * Cash on Visit: records a CASH payment in the backend and confirms the appointment.
   * No payment gateway is involved.
   */
  const cashBooking = async (appointmentId, amountPaise, currency = 'INR') => {
    try {
      const response = await api.post('/payments/cash-booking', {
        appointmentId,
        amount: amountPaise,
        currency,
      })
      addToast('Appointment confirmed! Please pay at the clinic.', 'success')
      // Refresh appointments list to show CONFIRMED status
      const endpoint = currentUser?.role === 'DOCTOR' ? '/appointments/doctor' : '/appointments/patient'
      const fresh = await api.get(endpoint)
      setAppointments(fresh.data)
      return { success: true, data: response.data }
    } catch (error) {
      const msg = error.response?.data?.error || 'Failed to confirm cash booking'
      addToast(msg, 'error')
      return { success: false, error: msg }
    }
  }

  /**
   * Step 2 of Razorpay flow: verifies the payment signature on the backend.
   * On success, the backend confirms the appointment.
   */
  const verifyPayment = async (verifyRequest) => {
    try {
      const response = await api.post('/payments/verify', verifyRequest)
      addToast('Payment successful! Appointment confirmed.', 'success')
      // Refresh appointments list to reflect CONFIRMED status
      const endpoint = currentUser?.role === 'DOCTOR' ? '/appointments/doctor' : '/appointments/patient'
      const fresh = await api.get(endpoint)
      setAppointments(fresh.data)
      return { success: true, data: response.data }
    } catch (error) {
      const msg = error.response?.data?.error || 'Payment verification failed'
      addToast(msg, 'error')
      return { success: false, error: msg }
    }
  }


  const bookAppointment = async (details) => {
    setIsLoading(true)
    try {
      const response = await api.post('/appointments', details)
      setAppointments(prev => [response.data, ...prev])
      addToast(`Appointment scheduled successfully.`, 'success')
      setIsLoading(false)
      return response.data
    } catch (error) {
      setIsLoading(false)
      const msg = error.response?.data?.message || 'Failed to book appointment'
      addToast(msg, 'error')
      throw new Error(msg)
    }
  }

  const cancelAppointment = async (id, reason = '') => {
    setIsLoading(true)
    try {
      await api.post(`/appointments/${id}/cancel`, { reason: reason || null })
      // Update local state: mark as CANCELLED so it moves to the Past tab
      setAppointments(prev =>
        prev.map(apt => apt.id === id ? { ...apt, status: 'CANCELLED' } : apt)
      )
      addToast('Appointment cancelled successfully.', 'success')
      setIsLoading(false)
    } catch (error) {
      setIsLoading(false)
      const msg = error.response?.data?.message || error.response?.data || 'Failed to cancel appointment'
      addToast(typeof msg === 'string' ? msg : 'Failed to cancel appointment', 'error')
      throw error  // re-throw so MyAppointments can keep dialog open on error
    }
  }


  const updateAppointmentStatus = async (id, newStatus) => {
    setIsLoading(true)
    try {
      await api.put(`/appointments/${id}/status?status=${newStatus}`)
      setAppointments(prev =>
        prev.map(apt => apt.id === id ? { ...apt, status: newStatus } : apt)
      )
      addToast(`Appointment status updated to ${newStatus}.`, 'info')
      setIsLoading(false)
    } catch (error) {
      setIsLoading(false)
      const msg = error.response?.data?.message || 'Failed to update status'
      addToast(msg, 'error')
    }
  }

  const loginWithGoogle = async (googleUser, token) => {
    setIsLoading(true)
    try {
      const res = await api.post('/auth/google', {
        email: googleUser.email,
        name: googleUser.name,
        picture: googleUser.picture,
        accessToken: token
      });
      const userData = res.data;
      const user = {
        email: userData.email,
        name: userData.name,
        role: userData.role,
        token: userData.token,
        image: googleUser.picture // Keep Google picture
      };
      setCurrentUser(user)
      addToast(`Welcome, ${googleUser.name}!`, 'success')
      setIsLoading(false)
      return { success: true, user }
    } catch (error) {
      setIsLoading(false)
      addToast('Google login failed', 'error')
      return { success: false, error: 'Google login failed' }
    }
  }

  return (
    <HealthcareContext.Provider value={{
      currentUser,
      appointments,
      doctors,
      isLoading,
      login,
      loginWithGoogle,
      logout,
      register,
      createPaymentOrder,
      verifyPayment,
      cashBooking,
      bookAppointment,
      cancelAppointment,
      updateAppointmentStatus,
      toasts,
      addToast,
      removeToast
    }}>


      {children}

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
                    : toast.type === 'error'
                      ? 'rgba(220, 38, 38, 0.18)'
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
                      : toast.type === 'error'
                        ? '#dc2626'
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
