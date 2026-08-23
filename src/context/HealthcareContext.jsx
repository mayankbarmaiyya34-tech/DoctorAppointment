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

  const fetchDoctors = async () => {
    try {
      const response = await api.get('/doctors');
      if (response.data && Array.isArray(response.data) && response.data.length > 0) {
        // Map backend doctors, merging with initial front-end doctors details if matched by name or email
        const mergedDoctors = response.data.map(backDoc => {
          const frontDoc = initialDoctors.find(
            fd => fd.name.toLowerCase() === backDoc.name.toLowerCase() ||
                  (fd.email && fd.email.toLowerCase() === backDoc.email.toLowerCase())
          );
          if (frontDoc) {
            return {
              ...frontDoc,
              id: backDoc.id,
              name: backDoc.name,
              specialty: backDoc.specialty,
              experience: backDoc.experience,
              consultationFee: backDoc.consultationFee,
              qualifications: backDoc.qualifications
            };
          } else {
            // New dynamic doctor registered from Admin Panel
            return {
              id: backDoc.id,
              name: backDoc.name,
              specialty: backDoc.specialty,
              rating: 4.8,
              experience: backDoc.experience || '5 years',
              image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400', // Default high-quality online specialist portrait
              about: 'A dedicated specialist committed to delivering the highest standard of clinical care.',
              availability: ['Mon 09:00 AM', 'Wed 02:00 PM', 'Fri 11:30 AM'],
              consultationFee: backDoc.consultationFee,
              qualifications: backDoc.qualifications
            };
          }
        });
        setDoctors(mergedDoctors);
      }
    } catch (error) {
      console.error('Error fetching doctors:', error);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);


  useEffect(() => {
    const fetchAppointments = async () => {
      if (currentUser && currentUser.token) {
        setIsLoading(true);
        try {
          const endpoint = currentUser.role?.toUpperCase() === 'ADMIN'
            ? '/appointments'
            : (currentUser.role?.toUpperCase() === 'DOCTOR' ? '/appointments/doctor' : '/appointments/patient');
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

  const login = async (email, password, requiredRole = null) => {
    setIsLoading(true)
    try {
      const response = await api.post('/auth/login', { email, password })
      const data = response.data
      
      if (requiredRole && data.role?.toUpperCase() !== requiredRole.toUpperCase()) {
        setIsLoading(false)
        const errMsg = 'Access Denied: Invalid Administrative Credentials.'
        return { success: false, error: errMsg }
      }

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
  const addDoctor = async (doctorData) => {
    setIsLoading(true);
    try {
      const response = await api.post('/admin/doctors', doctorData);
      addToast(`Dr. ${doctorData.name} registered successfully.`, 'success');
      await fetchDoctors(); // reload doctor list
      setIsLoading(false);
      return { success: true, doctor: response.data };
    } catch (error) {
      setIsLoading(false);
      const msg = error.response?.data?.message || 'Failed to register doctor';
      addToast(msg, 'error');
      return { success: false, error: msg };
    }
  };

  const updateDoctor = async (id, doctorData) => {
    setIsLoading(true);
    try {
      const response = await api.put(`/admin/doctors/${id}`, doctorData);
      addToast(`Dr. ${doctorData.name} profile updated.`, 'success');
      await fetchDoctors(); // reload doctor list
      setIsLoading(false);
      return { success: true, doctor: response.data };
    } catch (error) {
      setIsLoading(false);
      const msg = error.response?.data?.message || 'Failed to update doctor';
      addToast(msg, 'error');
      return { success: false, error: msg };
    }
  };

  const deleteDoctor = async (id) => {
    setIsLoading(true);
    try {
      await api.delete(`/admin/doctors/${id}`);
      addToast(`Doctor record deleted successfully.`, 'success');
      await fetchDoctors(); // reload doctor list
      setIsLoading(false);
      return { success: true };
    } catch (error) {
      setIsLoading(false);
      const msg = error.response?.data?.message || 'Failed to delete doctor';
      addToast(msg, 'error');
      return { success: false, error: msg };
    }
  };

  const fetchAdminStats = async () => {
    try {
      const res = await api.get('/admin/stats');
      return res.data;
    } catch (error) {
      console.error('Error fetching admin stats:', error);
      addToast('Failed to fetch dashboard stats', 'error');
      return null;
    }
  };

  const fetchAdminPatients = async () => {
    try {
      const res = await api.get('/admin/patients');
      return res.data;
    } catch (error) {
      console.error('Error fetching registered patients:', error);
      addToast('Failed to fetch patient records', 'error');
      return [];
    }
  };

  const fetchAdminPayments = async () => {
    try {
      const res = await api.get('/admin/payments');
      return res.data;
    } catch (error) {
      console.error('Error fetching admin payments:', error);
      addToast('Failed to fetch payment transactions', 'error');
      return [];
    }
  };

  const fetchPendingDoctors = async () => {
    try {
      const res = await api.get('/admin/pending-doctors');
      return res.data;
    } catch (error) {
      console.error('Error fetching pending doctors:', error);
      return [];
    }
  };

  const approveDoctorApp = async (email) => {
    setIsLoading(true);
    try {
      const res = await api.post(`/admin/pending-doctors/approve?email=${encodeURIComponent(email)}`);
      addToast('Specialist credentialed and added to roster.', 'success');
      await fetchDoctors(); // refresh active roster
      setIsLoading(false);
      return { success: true, data: res.data };
    } catch (error) {
      setIsLoading(false);
      const msg = error.response?.data?.message || 'Failed to approve doctor';
      addToast(msg, 'error');
      return { success: false, error: msg };
    }
  };

  const rejectDoctorApp = async (email) => {
    setIsLoading(true);
    try {
      await api.post(`/admin/pending-doctors/reject?email=${encodeURIComponent(email)}`);
      addToast('Application rejected.', 'info');
      setIsLoading(false);
      return { success: true };
    } catch (error) {
      setIsLoading(false);
      const msg = error.response?.data?.message || 'Failed to reject doctor';
      addToast(msg, 'error');
      return { success: false, error: msg };
    }
  };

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
      removeToast,
      addDoctor,
      updateDoctor,
      deleteDoctor,
      fetchAdminStats,
      fetchAdminPatients,
      fetchDoctors,
      fetchAdminPayments,
      fetchPendingDoctors,
      approveDoctorApp,
      rejectDoctorApp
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
