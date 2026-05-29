import { Link } from 'react-router-dom'
import HeroSection from '../components/HeroSection'
import GlassCard from '../components/GlassCard'
import DoctorCard from '../components/DoctorCard'
import AnimatedButton from '../components/AnimatedButton'
import { doctors, services, testimonials } from '../data/healthcareData'

export default function Home() {
  return (
    <>
      <HeroSection />
      <section className="section">
        <div className="section-head">
          <span className="eyebrow">Clinical services</span>
          <h2>Designed around modern patient journeys.</h2>
        </div>
        <div className="grid four">
          {services.map(([title, text], index) => (
            <GlassCard key={title} delay={index * 0.05}>
              <div className="service-icon">+</div>
              <h3>{title}</h3>
              <p>{text}</p>
            </GlassCard>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="section-head row">
          <div>
            <span className="eyebrow">Top doctors</span>
            <h2>Specialists patients trust.</h2>
          </div>
          <AnimatedButton as={Link} to="/doctors" className="btn-ghost">All Doctors</AnimatedButton>
        </div>
        <div className="grid three">{doctors.slice(0, 3).map((doctor) => <DoctorCard key={doctor.id} doctor={doctor} />)}</div>
      </section>
      <section className="section">
        <div className="grid three">
          {testimonials.map(([name, quote]) => (
            <GlassCard key={name} className="testimonial">
              <p>"{quote}"</p>
              <strong>{name}</strong>
            </GlassCard>
          ))}
        </div>
      </section>
    </>
  )
}
