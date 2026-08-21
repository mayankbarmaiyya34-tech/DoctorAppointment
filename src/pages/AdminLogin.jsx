import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useHealthcare } from '../context/HealthcareContext'
import GlassCard from '../components/GlassCard'
import { HiLockClosed, HiMail, HiOutlineArrowLeft } from 'react-icons/hi'

export default function AdminLogin() {
  const { login, addToast } = useHealthcare()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')

    setIsLoading(true)
    const result = await login(email, password, 'ADMIN')
    setIsLoading(false)

    if (result.success) {
      addToast('Administrative session initialized.', 'success')
      navigate('/admin')
    } else {
      setError(result.error || 'Authentication failed.')
    }
  }

  return (
    <section className="section page-top" style={{ maxWidth: 460, margin: '0 auto', padding: '40px 20px' }}>
      {/* Back to home Link */}
      <Link to="/" style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        fontSize: '0.85rem', color: 'var(--muted)', fontWeight: 600,
        marginBottom: 20, transition: 'color 0.2s'
      }}
        onMouseOver={e => e.currentTarget.style.color = 'var(--primary)'}
        onMouseOut={e => e.currentTarget.style.color = 'var(--muted)'}
      >
        <HiOutlineArrowLeft style={{ fontSize: '1rem' }} /> Back to Patient Portal
      </Link>

      <GlassCard style={{ padding: '44px 36px', borderRadius: 24, border: '1px solid var(--line)', boxShadow: '0 20px 50px -12px rgba(2, 80, 150, 0.15)' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{
            width: 60, height: 60, borderRadius: '50%',
            background: 'var(--gradient)', color: 'white',
            display: 'grid', placeItems: 'center', margin: '0 auto 16px',
            fontSize: '1.6rem', boxShadow: '0 8px 24px -4px rgba(2, 132, 199, 0.3)'
          }}>
            <HiLockClosed />
          </div>
          <h2 style={{ margin: '0 0 6px', fontWeight: 800, color: 'var(--text-soft)', fontFamily: 'var(--font-heading)', fontSize: '1.45rem' }}>
            Admin Console Login
          </h2>
          <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--muted)', fontWeight: 500 }}>
            Enter your secure credentials to manage portal operations.
          </p>
        </div>



        {/* Error Callout */}
        {error && (
          <div style={{
            padding: '12px 16px', background: '#fef2f2', border: '1px solid #fecaca',
            borderRadius: 12, color: '#dc2626', fontSize: '0.82rem', fontWeight: 600,
            marginBottom: 20, textAlign: 'center', lineHeight: 1.4
          }}>
            ⚠️ {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Email */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-soft)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Admin Email
            </label>
            <div style={{ position: 'relative' }}>
              <HiMail style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)', fontSize: '1.15rem' }} />
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="email@example.com"
                style={{
                  padding: '12px 16px 12px 42px', borderRadius: 12, border: '1px solid var(--line)',
                  fontSize: '0.92rem', outline: 'none', width: '100%', transition: 'all 0.2s'
                }}
                onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                onBlur={e => e.target.style.borderColor = 'var(--line)'}
              />
            </div>
          </div>

          {/* Password */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-soft)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Console Password
            </label>
            <div style={{ position: 'relative' }}>
              <HiLockClosed style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)', fontSize: '1.15rem' }} />
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{
                  padding: '12px 16px 12px 42px', borderRadius: 12, border: '1px solid var(--line)',
                  fontSize: '0.92rem', outline: 'none', width: '100%', transition: 'all 0.2s'
                }}
                onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                onBlur={e => e.target.style.borderColor = 'var(--line)'}
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            style={{
              padding: '13px', borderRadius: 12, border: 'none',
              background: 'var(--gradient)', color: 'white', fontWeight: 700,
              fontSize: '0.92rem', cursor: 'pointer', display: 'flex',
              alignItems: 'center', justifyContent: 'center', gap: 8,
              boxShadow: '0 4px 14px rgba(2, 132, 199, 0.25)', transition: 'transform 0.2s, opacity 0.2s',
              marginTop: 10, opacity: isLoading ? 0.75 : 1
            }}
            onMouseOver={e => !isLoading && (e.currentTarget.style.transform = 'translateY(-1px)')}
            onMouseOut={e => !isLoading && (e.currentTarget.style.transform = 'none')}
          >
            {isLoading ? 'Verifying...' : 'Initialize Console →'}
          </button>
        </form>
      </GlassCard>
    </section>
  )
}
