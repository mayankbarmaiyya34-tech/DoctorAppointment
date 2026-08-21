import { Link } from 'react-router-dom'
import AnimatedButton from './AnimatedButton'
import logoImg from '../../image/logo1.png'

export default function Footer() {
  const handleSubscribe = (e) => {
    e.preventDefault()
    alert('Thank you for subscribing to ClarityCare Wellness Newsletter!')
  }

  return (
    <footer className="footer-wrapper">
      <div className="footer-rich footer">
        <div className="footer-col">
          <h3 style={{ margin: 0, fontSize: '1.45rem', color: '#ffffff', fontFamily: 'var(--font-heading)', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src={logoImg} alt="ClarityCare Logo" style={{ width: '150px', height: 'auto' }} />
          </h3>
          <p style={{ margin: '8px 0 16px' }}>Premium connected care for modern families and clinical teams.</p>
          <div>
            <span style={{ fontSize: '0.8rem', color: '#64748b', display: 'block', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.05em' }}>24/7 Care Desk</span>
            <strong style={{ fontSize: '1.18rem', color: '#38bdf8' }}>+91 98765 43210</strong>
          </div>
        </div>

        <div className="footer-col">
          <h4>Navigation</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/doctors">Doctors</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/booking">Book Appointment</Link></li>
            <li><Link to="/appointments">My Appointments</Link></li>
            <li><Link to="/admin-login">Admin Login</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Specialties</h4>
          <ul>
            <li><Link to="/doctors">Heart Care</Link></li>
            <li><Link to="/doctors">Pediatric Clinic</Link></li>
            <li><Link to="/doctors">Diagnostics</Link></li>
            <li><Link to="/doctors">Virtual Care</Link></li>
          </ul>
        </div>

        <div className="footer-col footer-newsletter">
          <h4>Wellness Updates</h4>
          <p>Subscribe for premium heart tips, diagnostic reports, and wellness coordinates.</p>
          <form onSubmit={handleSubscribe} className="footer-newsletter-form">
            <input required type="email" placeholder="Email address" aria-label="Email address" />
            <AnimatedButton type="submit" className="btn-small">Subscribe</AnimatedButton>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <span>&copy; {new Date().getFullYear()} ClarityCare. All rights reserved.</span>
        <span>Premium Patient Connected Operations</span>
      </div>
    </footer>
  )
}

