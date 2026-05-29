import { Link } from 'react-router-dom'
import GlassCard from './GlassCard'
import AnimatedButton from './AnimatedButton'

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow">Smart hospital care</span>
        <h1>Premium healthcare, beautifully coordinated.</h1>
        <p>Book trusted specialists, manage appointments, and access elegant digital care from one calm medical workspace.</p>
        <div className="hero-actions">
          <AnimatedButton as={Link} to="/booking">Book Appointment</AnimatedButton>
          <AnimatedButton as={Link} to="/doctors" className="btn-ghost">Explore Doctors</AnimatedButton>
        </div>
      </div>
      <div className="hero-visual" aria-label="Doctor consultation preview">
        <img src="https://images.unsplash.com/photo-1638202993928-7267aad84c31?auto=format&fit=crop&w=1200&q=80" alt="Doctor consulting with patient" />
        <GlassCard className="floating-form">
          <span className="eyebrow">Next available</span>
          <h3>Today, 4:30 PM</h3>
          <div className="mini-form">
            <input aria-label="Patient name" placeholder="Patient name" />
            <select aria-label="Department"><option>Cardiology</option><option>Neurology</option></select>
            <AnimatedButton as={Link} to="/booking" className="btn-small">Reserve</AnimatedButton>
          </div>
        </GlassCard>
      </div>
    </section>
  )
}
