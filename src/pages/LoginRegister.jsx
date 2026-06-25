import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useHealthcare } from '../context/HealthcareContext'
import AnimatedButton from '../components/AnimatedButton'
import GlassCard from '../components/GlassCard'

export default function LoginRegister() {
  const { login, register } = useHealthcare()
  const navigate = useNavigate()
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    
    if (!email) {
      setError('Email is required')
      return
    }

    if (isLogin) {
      if (!password) {
        setError('Password is required')
        return
      }
      const res = login(email, password)
      if (res.success) {
        if (res.user.role === 'Admin') {
          navigate('/admin')
        } else {
          navigate('/profile')
        }
      } else {
        setError('Invalid credentials')
      }
    } else {
      if (!name) {
        setError('Name is required')
        return
      }
      const res = register(email, name)
      if (res.success) {
        navigate('/profile')
      } else {
        setError('Registration failed')
      }
    }
  }

  return (
    <section className="auth-page page-top">
      {/* Left accent panel */}
      <div className="auth-accent">
        <span className="eyebrow" style={{ marginBottom: '24px', display: 'inline-block' }}>Member portal</span>
        <h1>{isLogin ? 'Welcome back to ClarityCare.' : 'Begin your journey to calmer care.'}</h1>
        <p>Access appointments, care plans, payments, and clinician messages in one secure portal.</p>
        <div className="auth-trust-row">
          <div className="auth-trust-item">
            <strong>48+</strong>
            <span>Specialists</span>
          </div>
          <div className="auth-trust-item">
            <strong>12k+</strong>
            <span>Patients</span>
          </div>
          <div className="auth-trust-item">
            <strong>4.9 ★</strong>
            <span>Avg. Rating</span>
          </div>
        </div>
      </div>

      {/* Right form card */}
      <GlassCard className="form-card auth-card">
        <span className="eyebrow" style={{ marginBottom: '20px', display: 'inline-block' }}>
          {isLogin ? 'Sign in' : 'Create account'}
        </span>
        <h2 style={{ fontSize: '1.6rem', margin: '0 0 24px', color: 'var(--text-soft)' }}>
          {isLogin ? 'Login to your account' : 'Join ClarityCare today'}
        </h2>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px', width: '100%' }}>
          {error && (
            <div style={{
              color: 'var(--danger)',
              fontSize: '0.88rem',
              fontWeight: '600',
              padding: '10px 16px',
              borderRadius: '10px',
              background: 'var(--danger-light)',
              border: '1px solid #fecaca'
            }}>
              {error}
            </div>
          )}
          
          {!isLogin && (
            <label>
              Full Name
              <input 
                type="text" 
                placeholder="Your full name" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                required 
              />
            </label>
          )}
          
          <label>
            Email address
            <input 
              type="email" 
              placeholder="you@example.com" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </label>
          
          {isLogin && (
            <label>
              Password
              <input 
                type="password" 
                placeholder="Enter your password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
              />
            </label>
          )}

          <AnimatedButton type="submit" style={{ marginTop: '8px', width: '100%' }}>
            {isLogin ? 'Login to Portal' : 'Create Account'}
          </AnimatedButton>
        </form>
        
        <p style={{ marginTop: '20px', fontSize: '0.9rem', textAlign: 'center' }}>
          {isLogin ? 'New patient? ' : 'Already have an account? '}
          <button 
            type="button"
            onClick={() => {
              setIsLogin(!isLogin)
              setError('')
            }}
            style={{ 
              background: 'none', 
              border: 'none', 
              color: 'var(--primary)', 
              cursor: 'pointer', 
              fontWeight: '700',
              padding: 0,
              font: 'inherit'
            }}
          >
            {isLogin ? 'Create your account →' : 'Log in here →'}
          </button>
        </p>

        <div style={{
          marginTop: '28px',
          paddingTop: '20px',
          borderTop: '1px solid var(--line)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          justifyContent: 'center'
        }}>
          <span style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>
            🔒 Secure, HIPAA-compliant patient portal
          </span>
        </div>
      </GlassCard>
    </section>
  )
}
