import { useState } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useHealthcare } from '../context/HealthcareContext'
import AnimatedButton from './AnimatedButton'
import logoImg from '../../image/logo1.png'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { currentUser, logout } = useHealthcare()
  const navigate = useNavigate()

  const links = [
    ['/', 'Home'],
    ['/doctors', 'Doctors'],
    ['/about', 'About'],
    ['/contact', 'Contact'],
  ]

  if (currentUser) {
    if (currentUser.role?.toUpperCase() === 'ADMIN') {
      links.push(['/admin', 'Admin'])
    } else {
      links.push(['/appointments', 'Appointments'])
      links.push(['/profile', 'Profile'])
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
    setIsOpen(false)
  }

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="navbar"
    >
      <Link className="brand" to="/" aria-label="ClarityCare home" style={{ zIndex: 60, display: 'flex', alignItems: 'center', gap: '10px' }}>
        <img src={logoImg} alt="ClarityCare Logo" style={{ width: '100px', height: '50px' }} />
      </Link>

      <nav aria-label="Primary navigation">
        {links.map(([to, label]) => (
          <NavLink
            key={to}
            to={to}
            style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="activeNavbarIndicator"
                    className="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 2 }}>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="navbar-actions-desktop">
        {currentUser ? (
          <>
            {currentUser.role?.toUpperCase() === 'PATIENT' && (
              <AnimatedButton as={Link} to="/booking" className="btn-small">Book Visit</AnimatedButton>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button
                type="button"
                onClick={handleLogout}
                className="btn btn-small btn-ghost"
                style={{
                  background: 'none',
                  border: '1px solid rgba(0,0,0,0.1)',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '0.85rem',
                  fontWeight: '500'
                }}
              >
                Log Out
              </button>
            </div>
          </>
        ) : (
          <>
            <AnimatedButton as={Link} to="/booking" className="btn-small">Book Visit</AnimatedButton>
            <Link to="/login" className="btn btn-small btn-ghost" style={{ border: '1px solid rgba(0,0,0,0.1)', padding: '6px 12px', borderRadius: '8px' }}>Log In</Link>
          </>
        )}
      </div>

      {/* Hamburger button for responsive navigation */}
      <button
        className="navbar-hamburger"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={isOpen}
      >
        <motion.span animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 7 : 0 }} />
        <motion.span animate={{ opacity: isOpen ? 0 : 1 }} />
        <motion.span animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -7 : 0 }} />
      </button>

      {/* Mobile drawer panel overlay */}
      {isOpen && (
        <div className="navbar-mobile-drawer">
          <nav className="navbar-mobile-links">
            {links.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                {label}
              </NavLink>
            ))}

            {currentUser ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px', alignItems: 'center' }}>
                {currentUser.role?.toUpperCase() === 'PATIENT' && (
                  <Link
                    to="/booking"
                    onClick={() => setIsOpen(false)}
                    className="btn btn-small"
                    style={{ width: '100%', display: 'flex', justifyContent: 'center' }}
                  >
                    Book Visit
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="btn btn-small btn-ghost"
                  style={{ width: '100%', display: 'flex', justifyContent: 'center', border: '1px solid rgba(0,0,0,0.1)' }}
                >
                  Log Out
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px' }}>
                <Link
                  to="/booking"
                  onClick={() => setIsOpen(false)}
                  className="btn btn-small"
                  style={{ display: 'flex', justifyContent: 'center' }}
                >
                  Book Visit
                </Link>
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="btn btn-small btn-ghost"
                  style={{ display: 'flex', justifyContent: 'center', border: '1px solid rgba(0,0,0,0.1)' }}
                >
                  Log In
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </motion.header>
  )
}

