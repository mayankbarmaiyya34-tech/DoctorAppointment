import GlassCard from '../components/GlassCard'
import { motion } from 'framer-motion'
import about1 from '../../image/about1.jpg'
import about2 from '../../image/about2.jpg'
import about3 from '../../image/about3.jpg'

const pillars = [
  {
    title: 'Mission',
    color: 'var(--primary)',
    body: 'Deliver precise, compassionate, and beautifully coordinated care for every patient journey — making healthcare accessible, human, and trustworthy.'
  },
  {
    title: 'Vision',
    color: 'var(--teal)',
    body: 'To become the most patient-centric digital healthcare network, where every visit — virtual or in-person — feels calm, clear, and clinically excellent.'
  },
  {
    title: 'Promise',
    color: '#8b5cf6',
    body: 'We never treat patients as cases. Every interaction is a relationship, guided by empathy, evidence, and a commitment to your long-term wellbeing.'
  }
]

const pillarsOfCare = [
  {
    label: 'Clinical Excellence',
    description: 'Specialized teams keeping every detail clear, timely, and clinically sound with evidence-based protocols.',
    icon: 'C'
  },
  {
    label: 'Patient Experience',
    description: 'Thoughtful care pathways designed to reduce friction, anxiety, and complexity at every touchpoint.',
    icon: 'P'
  },
  {
    label: 'Digital Health',
    description: 'Modern, secure health records, messaging, and scheduling built for today\'s connected patients and providers.',
    icon: 'D'
  }
]

export default function AboutHospital() {
  return (
    <section className="section page-top">
      {/* Hero Banner */}
      <div className="about-hero">
        <div>
          <span className="eyebrow" style={{ marginBottom: '20px', display: 'inline-block' }}>About ClarityCare</span>
          <h1 style={{ marginTop: '16px' }}>A premium hospital network built for human-centered medicine.</h1>
          <p style={{ fontSize: '1.05rem', lineHeight: 1.7, maxWidth: '440px' }}>
            We combine high-touch clinical care with calm digital operations, giving patients and providers a more thoughtful healthcare experience.
          </p>
          <div style={{ display: 'flex', gap: '32px', marginTop: '32px', flexWrap: 'wrap' }}>
            {[['Founded', '2018'], ['Specialists', '48+'], ['Patients Served', '12,000+'], ['Rating', '4.9 / 5']].map(([label, value]) => (
              <div key={label}>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary)' }}>{value}</div>
                <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--muted)', fontWeight: 600 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
        <img 
          src={about1}
          alt="Modern hospital operation theatre" 
        />
      </div>

      {/* Mission / Vision / Promise */}
      <div style={{ marginBottom: '16px' }}>
        <span className="eyebrow" style={{ marginBottom: '16px', display: 'inline-block' }}>Our values</span>
        <h2 style={{ margin: '12px 0 36px' }}>What guides every decision we make.</h2>
      </div>
      <div className="about-card-grid">
        {pillars.map((pillar, i) => (
          <motion.div
            key={pillar.title}
            className="about-mission-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: i * 0.12 }}
          >
            <div style={{
              width: 40, height: 40, borderRadius: 10,
              background: `${pillar.color}18`,
              border: `1.5px solid ${pillar.color}44`,
              display: 'grid', placeItems: 'center',
              color: pillar.color, fontWeight: 800,
              fontSize: '1rem', marginBottom: 20
            }}>
              {pillar.title.slice(0, 1)}
            </div>
            <h3 style={{ margin: '0 0 12px', color: 'var(--text-soft)' }}>{pillar.title}</h3>
            <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.65 }}>{pillar.body}</p>
          </motion.div>
        ))}
      </div>

      {/* Facility Image Gallery */}
      <div style={{ marginTop: '64px', marginBottom: '16px' }}>
        <span className="eyebrow" style={{ marginBottom: '16px', display: 'inline-block' }}>Our facility</span>
        <h2 style={{ margin: '12px 0 36px' }}>State-of-the-art infrastructure.</h2>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '64px' }}>
        {[
          { src: about1, label: 'Operation Theatre', caption: 'Advanced surgical suites equipped with cutting-edge anaesthesia & monitoring systems.' },
          { src: about2, label: 'Diagnostic Imaging', caption: 'High-precision radiology & imaging centre with blue-light guided diagnostics.' },
          { src: about3, label: 'Hybrid OR', caption: 'Siemens-powered hybrid operating rooms for minimally invasive procedures.' },
        ].map((img, i) => (
          <motion.div
            key={img.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: i * 0.14 }}
            style={{
              borderRadius: '16px',
              overflow: 'hidden',
              position: 'relative',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.32)',
              cursor: 'pointer',
              background: 'var(--surface)',
            }}
          >
            <div style={{ overflow: 'hidden', height: '220px' }}>
              <img
                src={img.src}
                alt={img.label}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  transition: 'transform 0.55s cubic-bezier(0.16,1,0.3,1)',
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.07)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              />
            </div>
            <div style={{ padding: '16px 18px 18px' }}>
              <div style={{
                fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase',
                letterSpacing: '0.07em', color: 'var(--primary)', marginBottom: '6px'
              }}>{img.label}</div>
              <p style={{ margin: 0, fontSize: '0.85rem', lineHeight: 1.6, color: 'var(--muted)' }}>
                {img.caption}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Pillars of Care */}
      <div style={{ marginTop: '56px', marginBottom: '16px' }}>
        <span className="eyebrow" style={{ marginBottom: '16px', display: 'inline-block' }}>Our teams</span>
        <h2 style={{ margin: '12px 0 36px' }}>Departments built around your care.</h2>
      </div>
      <div className="grid three">
        {pillarsOfCare.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: i * 0.12 }}
          >
            <GlassCard className="team-card" style={{ height: '100%' }}>
              <div className="avatar">{item.icon}</div>
              <h3 style={{ margin: '0 0 12px' }}>{item.label}</h3>
              <p style={{ margin: 0, fontSize: '0.92rem' }}>{item.description}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
