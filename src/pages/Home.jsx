import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import HeroSection from '../components/HeroSection'
import GlassCard from '../components/GlassCard'
import DoctorCard from '../components/DoctorCard'
import AnimatedButton from '../components/AnimatedButton'
import StatsCard from '../components/StatsCard'
import { services, testimonials } from '../data/healthcareData'
import { useHealthcare } from '../context/HealthcareContext'

const serviceIcons = {
  'Heart Care': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  ),
  'Pediatric Clinic': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 16.5c-1.5 1.26-2.5 3.19-2.5 5.5h20c0-2.31-1-4.24-2.5-5.5" />
      <circle cx="12" cy="6" r="3" />
      <circle cx="6" cy="7" r="2" />
      <circle cx="18" cy="7" r="2" />
      <path d="M12 11c-2 0-3.5 1.5-3.5 3.5h7c0-2-1.5-3.5-3.5-3.5z" />
    </svg>
  ),
  'Diagnostics': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  ),
  'Virtual Care': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 7l-7 5 7 5V7z" />
      <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
      <path d="M8 9v6" />
      <path d="M6 12h4" />
    </svg>
  )
}

const faqs = [
  {
    question: "How do I book an appointment with a specialist?",
    answer: "You can book an appointment easily by clicking the 'Book Appointment' button on the navigation bar or hero section. Select a specialist, choose an available date and time, enter patient details, and confirm. Your booking will appear in your 'My Appointments' tab instantly."
  },
  {
    question: "Can I consult with a doctor online?",
    answer: "Yes, we support virtual video consultations under our 'Virtual Care' specialty. You can join the secure video room directly from your dashboard at the scheduled time using any smartphone, tablet, or computer."
  },
  {
    question: "How do I access my medical records and prescriptions?",
    answer: "After your consultation is completed, the consulting doctor uploads your digital summary, treatment plan, and prescription. You can view, print, or download these documents anytime from your secure Patient Profile dashboard."
  },
  {
    question: "What insurance providers do you accept?",
    answer: "We partner with a wide range of national and local premium health insurance providers. You can input your provider and member ID number during booking to check coverage rates automatically."
  }
]

export default function Home() {
  const navigate = useNavigate()
  const { doctors } = useHealthcare()
  const [openFaqIndex, setOpenFaqIndex] = useState(null)

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index)
  }

  return (
    <>
      <HeroSection />

      <section className="section stats-section">
        <div className="grid three">
          <StatsCard label="Active Specialists" value="48+" detail="Certified medical professionals ready to assist." />
          <StatsCard label="Happy Patients" value="12k+" detail="Receiving premium care and coordinate health profiles." />
          <StatsCard label="Clinic Rating" value="4.9 ★" detail="Top-rated patient satisfaction across all departments." />
        </div>
      </section>

      <section className="section" style={{ position: 'relative', overflow: 'hidden' }}>
        {/* Subtle Background Motion Blobs */}
        <motion.div
          animate={{
            scale: [1, 1.08, 0.95, 1],
            x: [0, 20, -15, 0],
            y: [0, -15, 10, 0]
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            position: 'absolute',
            top: '15%',
            left: '5%',
            width: '350px',
            height: '350px',
            background: 'radial-gradient(circle, rgba(2, 132, 199, 0.04) 0%, rgba(14, 165, 233, 0.01) 60%, transparent 80%)',
            zIndex: 0,
            filter: 'blur(45px)',
            pointerEvents: 'none'
          }}
        />
        <motion.div
          animate={{
            scale: [1, 0.92, 1.06, 1],
            x: [0, -15, 20, 0],
            y: [0, 20, -10, 0]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            position: 'absolute',
            bottom: '10%',
            right: '5%',
            width: '400px',
            height: '400px',
            background: 'radial-gradient(circle, rgba(14, 165, 233, 0.03) 0%, rgba(2, 132, 199, 0.005) 60%, transparent 80%)',
            zIndex: 0,
            filter: 'blur(50px)',
            pointerEvents: 'none'
          }}
        />

        <motion.div 
          className="section-head" 
          style={{ marginBottom: '40px', position: 'relative', zIndex: 2 }}
          initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
        >
          <span className="eyebrow">Clinical services</span>
          <h2 style={{ textShadow: '0 2px 10px rgba(15, 23, 42, 0.04)' }}>Designed around modern patient journeys.</h2>
        </motion.div>

        <div className="clinical-service-grid" style={{ position: 'relative', zIndex: 2 }}>
          {services.map(([title, text], index) => (
            <motion.div
              key={title}
              className="clinical-service-card"
              initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.12 }}
            >
              <div className="service-card-meta">
                <span className="service-card-tag">Department</span>
                <span className="service-card-index">0{index + 1}</span>
              </div>
              <h3 className="service-card-title">{title}</h3>
              <p style={{ margin: 0 }} className="service-card-text">{text}</p>
              <span className="service-card-footer-link">
                Explore services →
              </span>
            </motion.div>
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
        <div className="section-head">
          <span className="eyebrow">Patient Stories</span>
          <h2>A healthcare experience people love.</h2>
        </div>
        <div className="grid three">
          {testimonials.map(([name, quote]) => (
            <GlassCard key={name} className="testimonial">
              <span className="testimonial-quote-icon">“</span>
              <div>
                <div className="testimonial-stars">
                  <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                </div>
                <p style={{ fontStyle: 'italic', fontSize: '1.02rem', margin: '0 0 16px', position: 'relative', zIndex: 1 }}>"{quote}"</p>
              </div>
              <strong style={{ color: '#112529', fontWeight: 700 }}>{name}</strong>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="section faq-section">
        <div className="section-head" style={{ margin: '0 auto 28px', textAlign: 'center' }}>
          <span className="eyebrow">Common Queries</span>
          <h2>Frequently Asked Questions</h2>
        </div>
        <div className="faq-accordion">
          {faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index
            return (
              <div key={index} className="faq-item">
                <button
                  className="faq-trigger"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={isOpen}
                >
                  <h3>{faq.question}</h3>
                  <span className={`faq-chevron ${isOpen ? 'open' : ''}`}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="faq-answer"
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.24, ease: 'easeInOut' }}
                    >
                      <div className="faq-answer-content">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
