import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useHealthcare } from '../context/HealthcareContext'
import authImage from '../../image/hospitalimage.jpg'
import { GoogleLogin } from '@react-oauth/google'
import { jwtDecode } from 'jwt-decode'

export default function LoginRegister() {
  const { login, register, loginWithGoogle } = useHealthcare()
  const navigate = useNavigate()
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const handleGoogleSuccess = async (credentialResponse) => {
    setError('')
    try {
      const decoded = jwtDecode(credentialResponse.credential)
      const res = await loginWithGoogle({
        email: decoded.email,
        name: decoded.name,
        picture: decoded.picture
      }, credentialResponse.credential)

      if (res.success) {
        if (res.user?.role === 'ADMIN') {
          navigate('/admin')
        } else {
          navigate('/profile')
        }
      } else {
        setError(res.error || 'Google login failed')
      }
    } catch (err) {
      console.error(err)
      setError('Failed to process Google authentication response')
    }
  }

  const handleGoogleFailure = () => {
    setError('Google Sign-In was unsuccessful. Please try again.')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    
    if (!email) {
      setError('Email is required')
      return
    }
    if (!password) {
      setError('Password is required')
      return
    }

    if (isLogin) {
      const res = await login(email, password)
      if (res.success) {
        if (res.user?.role === 'ADMIN') {
          navigate('/admin')
        } else {
          navigate('/profile')
        }
      } else {
        setError(res.error || 'Invalid credentials')
      }
    } else {
      if (!name) {
        setError('Username is required')
        return
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match')
        return
      }
      const res = await register(email, name, password)
      if (res.success) {
        toggleMode() // Switch back to login mode after successful registration
      } else {
        setError(res.error || 'Registration failed')
      }
    }
  }

  const toggleMode = () => {
    setIsLogin(!isLogin)
    setError('')
    setPassword('')
    setConfirmPassword('')
  }

  return (
    <section className="modern-auth-wrapper page-top">
      <style>{`
        .modern-auth-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .modern-auth-container {
          display: flex;
          width: 100%;
          max-width: 1100px;
          min-height: 600px;
          background: #ffffff;
          border-radius: 24px;
          box-shadow: 0 20px 40px rgba(2, 132, 199, 0.08), 0 1px 3px rgba(0,0,0,0.05);
          overflow: hidden;
          opacity: 0;
          transform: translateY(20px);
          animation: fadeUp 0.6s ease forwards;
        }
        @keyframes fadeUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .auth-image-side {
          flex: 1.2;
          position: relative;
          display: none;
        }
        @media (min-width: 900px) {
          .auth-image-side {
            display: block;
          }
        }
        .auth-image-side img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          position: absolute;
          inset: 0;
        }
        .auth-image-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(2, 132, 199, 0.75) 0%, rgba(13, 148, 136, 0.85) 100%);
          mix-blend-mode: multiply;
        }
        .auth-image-content {
          position: relative;
          z-index: 2;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 60px;
          color: white;
        }
        .auth-image-content h2 {
          color: white;
          font-size: 2.5rem;
          margin-bottom: 16px;
          line-height: 1.2;
        }
        .auth-image-content p {
          color: rgba(255, 255, 255, 0.9);
          font-size: 1.1rem;
          max-width: 400px;
          margin-bottom: 0;
        }
        .auth-form-side {
          flex: 1;
          padding: 60px 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          background: #f8fafc;
        }
        .auth-form-wrapper {
          width: 100%;
          max-width: 380px;
          animation: slideIn 0.5s ease-out forwards;
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .auth-form-header {
          text-align: center;
          margin-bottom: 36px;
        }
        .auth-form-header h2 {
          font-size: 2rem;
          color: #0f172a;
          margin-bottom: 10px;
        }
        .auth-form-header p {
          color: #64748b;
          font-size: 0.95rem;
        }
        .modern-input-group {
          margin-bottom: 20px;
        }
        .modern-input-group label {
          display: block;
          font-size: 0.875rem;
          font-weight: 600;
          color: #334155;
          margin-bottom: 8px;
        }
        .modern-input {
          width: 100%;
          padding: 14px 16px;
          border-radius: 12px;
          border: 1px solid #cbd5e1;
          background: white;
          font-size: 1rem;
          transition: all 0.3s ease;
          color: #0f172a;
        }
        .modern-input:focus {
          border-color: #0284c7;
          box-shadow: 0 0 0 4px rgba(2, 132, 199, 0.15);
          outline: none;
        }
        .modern-btn {
          width: 100%;
          padding: 16px;
          border-radius: 12px;
          background: linear-gradient(135deg, #0284c7, #0d9488);
          color: white;
          font-size: 1.05rem;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-top: 10px;
          box-shadow: 0 4px 12px rgba(2, 132, 199, 0.25);
        }
        .modern-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(2, 132, 199, 0.35);
        }
        .google-btn {
          width: 100%;
          padding: 14px 16px;
          border-radius: 12px;
          background: #ffffff;
          color: #334155;
          font-size: 1.05rem;
          font-weight: 600;
          border: 1px solid #cbd5e1;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-top: 16px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.02);
        }
        .google-btn:hover {
          background: #f8fafc;
          border-color: #94a3b8;
          transform: translateY(-1px);
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
        }
        .google-icon {
          width: 22px;
          height: 22px;
        }
        .auth-divider {
          display: flex;
          align-items: center;
          text-align: center;
          margin: 24px 0 8px;
          color: #94a3b8;
          font-size: 0.875rem;
          font-weight: 500;
        }
        .auth-divider::before, .auth-divider::after {
          content: '';
          flex: 1;
          border-bottom: 1px solid #e2e8f0;
        }
        .auth-divider::before {
          margin-right: 12px;
        }
        .auth-divider::after {
          margin-left: 12px;
        }
        .google-btn-wrapper {
          display: flex;
          justify-content: center;
          width: 100%;
          margin: 16px 0;
        }
        .auth-toggle {
          margin-top: 24px;
          text-align: center;
          color: #64748b;
          font-size: 0.95rem;
        }
        .auth-toggle button {
          background: none;
          border: none;
          color: #0284c7;
          font-weight: 600;
          cursor: pointer;
          padding: 0 4px;
          font-size: 0.95rem;
        }
        .auth-toggle button:hover {
          text-decoration: underline;
        }
        .auth-error {
          background: #fef2f2;
          color: #ef4444;
          padding: 12px 16px;
          border-radius: 10px;
          border: 1px solid #fecaca;
          margin-bottom: 20px;
          font-size: 0.9rem;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 8px;
        }
      `}</style>
      
      <div className="modern-auth-container">
        <div className="auth-image-side">
          <img src={authImage} alt="Healthcare Facility" />
          <div className="auth-image-overlay"></div>
          <div className="auth-image-content">
            <h2>ClarityCare Portal</h2>
            <p>Experience seamless healthcare management with our modern patient portal. Your well-being, simplified.</p>
          </div>
        </div>

        <div className="auth-form-side">
          <div className="auth-form-wrapper" key={isLogin ? 'login' : 'register'}>
            <div className="auth-form-header">
              <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
              <p>{isLogin ? 'Sign in to access your healthcare dashboard' : 'Join us to manage your health journey'}</p>
            </div>

            <form onSubmit={handleSubmit}>
              {error && (
                <div className="auth-error">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="8" x2="12" y2="12"></line>
                    <line x1="12" y1="16" x2="12.01" y2="16"></line>
                  </svg>
                  {error}
                </div>
              )}

              {!isLogin && (
                <div className="modern-input-group" style={{ animation: 'slideIn 0.3s ease-out' }}>
                  <label>Username</label>
                  <input 
                    type="text" 
                    className="modern-input"
                    placeholder="Choose a username" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                  />
                </div>
              )}

              <div className="modern-input-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  className="modern-input"
                  placeholder="you@example.com" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                />
              </div>

              <div className="modern-input-group">
                <label>Password</label>
                <input 
                  type="password" 
                  className="modern-input"
                  placeholder="Enter your password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                />
              </div>

              {!isLogin && (
                <div className="modern-input-group" style={{ animation: 'slideIn 0.4s ease-out' }}>
                  <label>Confirm Password</label>
                  <input 
                    type="password" 
                    className="modern-input"
                    placeholder="Confirm your password" 
                    value={confirmPassword} 
                    onChange={(e) => setConfirmPassword(e.target.value)} 
                  />
                </div>
              )}

              <button type="submit" className="modern-btn">
                {isLogin ? 'Sign In' : 'Sign Up'}
              </button>
            </form>

            <div className="auth-divider">or</div>
            <div className="google-btn-wrapper">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={handleGoogleFailure}
                theme="filled_blue"
                shape="pill"
                text="continue_with"
                width="320"
              />
            </div>

            <div className="auth-toggle">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button type="button" onClick={toggleMode}>
                {isLogin ? 'Create one now' : 'Sign in instead'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
