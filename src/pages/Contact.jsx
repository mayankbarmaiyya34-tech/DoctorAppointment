import { useState } from 'react'
import { motion } from 'framer-motion'
import AnimatedButton from '../components/AnimatedButton'
import hospitalBg from '../../image/hospitalimage.jpg'
import { HiLocationMarker, HiPhone, HiMail, HiClock } from 'react-icons/hi'
import { MdLocalPhone, MdEmergency } from 'react-icons/md'
import { IoSend } from 'react-icons/io5'

const contactInfo = [
  {
    icon: HiLocationMarker,
    label: 'Address',
    value: '12, Medicity Lane, Sector 44\nGurugram, Haryana – 122003',
    color: 'var(--primary)',
  },
  {
    icon: HiPhone,
    label: 'Phone',
    value: '+91 98765 43210\n+91 11 4567 8900',
    color: 'var(--teal)',
  },
  {
    icon: HiMail,
    label: 'Email',
    value: 'care@claritycare.in\nsupport@claritycare.in',
    color: '#8b5cf6',
  },
  {
    icon: HiClock,
    label: 'Working Hours',
    value: 'Mon – Sat: 8:00 AM – 8:00 PM\nSunday: Emergency Only',
    color: '#f59e0b',
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setForm({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  return (
    <section className="section page-top" style={{ paddingTop: 0 }}>

      {/* Hero Banner with Hospital Background Image */}
      <div style={{
        position: 'relative',
        width: '100%',
        minHeight: '420px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '60px',
        overflow: 'hidden',
        borderRadius: '0 0 28px 28px',
      }}>
        {/* Background Image */}
        <img
          src={hospitalBg}
          alt="ClarityCare Hospital"
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%',
            objectFit: 'cover', objectPosition: 'center',
            zIndex: 0,
          }}
        />
        {/* Dark gradient overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(4,15,30,0.82) 0%, rgba(2,30,48,0.70) 100%)',
          zIndex: 1,
        }} />
        {/* Hero text content */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '72px 24px 64px' }}
        >
          <span className="eyebrow" style={{ marginBottom: '16px', display: 'inline-block' }}>Get in Touch</span>
          <h1 style={{ marginTop: '12px', marginBottom: '16px', color: '#ffffff', textShadow: '0 2px 16px rgba(0,0,0,0.4)' }}>
            We're here to help you.
          </h1>
          <p style={{ fontSize: '1.08rem', lineHeight: 1.75, color: 'rgba(255,255,255,0.78)', maxWidth: '520px', margin: '0 auto' }}>
            Reach out to ClarityCare for appointments, queries, or feedback. Our care team responds within 24 hours.
          </p>
        </motion.div>
      </div>

      {/* Info Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '60px' }}>
        {contactInfo.map((info, i) => (
          <motion.div
            key={info.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
            style={{
              background: 'var(--surface)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: '16px',
              padding: '24px 22px',
              boxShadow: '0 4px 24px rgba(0,0,0,0.18)',
            }}
          >
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: `${info.color}18`, border: `1.5px solid ${info.color}33`,
              display: 'grid', placeItems: 'center', marginBottom: '14px'
            }}>
              <info.icon size={22} color={info.color} />
            </div>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.07em', color: info.color, marginBottom: '6px' }}>
              {info.label}
            </div>
            <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.65, color: 'var(--muted)', whiteSpace: 'pre-line' }}>
              {info.value}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Form + Map Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '36px', alignItems: 'start' }}>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{
            background: 'var(--surface)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: '20px',
            padding: '36px 32px',
            boxShadow: '0 8px 40px rgba(0,0,0,0.22)',
          }}
        >
          <h2 style={{ margin: '0 0 6px', fontSize: '1.4rem' }}>Send us a message</h2>
          <p style={{ margin: '0 0 28px', fontSize: '0.88rem', color: 'var(--muted)' }}>
            Fill out the form and our team will get back to you shortly.
          </p>

          {submitted && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.3)',
                borderRadius: '10px', padding: '12px 16px', marginBottom: '20px',
                color: '#10b981', fontSize: '0.88rem', fontWeight: 600
              }}
            >
              ✅ Message sent! We'll respond within 24 hours.
            </motion.div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--muted)', marginBottom: '6px' }}>Full Name</label>
                <input
                  type="text" name="name" required placeholder="Rahul Sharma"
                  value={form.name} onChange={handleChange}
                  style={{ width: '100%', boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--muted)', marginBottom: '6px' }}>Phone</label>
                <input
                  type="tel" name="phone" placeholder="+91 98765 43210"
                  value={form.phone} onChange={handleChange}
                  style={{ width: '100%', boxSizing: 'border-box' }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--muted)', marginBottom: '6px' }}>Email</label>
              <input
                type="email" name="email" required placeholder="rahul@email.com"
                value={form.email} onChange={handleChange}
                style={{ width: '100%', boxSizing: 'border-box' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--muted)', marginBottom: '6px' }}>Subject</label>
              <input
                type="text" name="subject" placeholder="Appointment query / Feedback"
                value={form.subject} onChange={handleChange}
                style={{ width: '100%', boxSizing: 'border-box' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--muted)', marginBottom: '6px' }}>Message</label>
              <textarea
                name="message" required rows={5} placeholder="Write your message here..."
                value={form.message} onChange={handleChange}
                style={{ width: '100%', boxSizing: 'border-box', resize: 'vertical', fontFamily: 'inherit', fontSize: '0.92rem' }}
              />
            </div>

            <AnimatedButton type="submit" style={{ alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              Send Message <IoSend size={16} />
            </AnimatedButton>
          </form>
        </motion.div>

        {/* Map + Emergency */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
        >
          {/* Embedded Map */}
          <div style={{ borderRadius: '20px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.07)', boxShadow: '0 8px 40px rgba(0,0,0,0.22)', height: '320px' }}>
            <iframe
              title="ClarityCare Hospital Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.3128024604413!2d77.05834!3d28.4594965!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d18e4c3c6de25%3A0x87b30e41e85dc3b5!2sMedicity%2C%20Sector%2038%2C%20Gurugram!5e0!3m2!1sen!2sin!4v1680000000000"
              width="100%" height="100%" style={{ border: 0, display: 'block' }}
              allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Emergency Card */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(239,68,68,0.12) 0%, rgba(239,68,68,0.04) 100%)',
            border: '1px solid rgba(239,68,68,0.25)',
            borderRadius: '16px', padding: '24px 22px',
            boxShadow: '0 4px 20px rgba(239,68,68,0.08)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(239,68,68,0.15)', display: 'grid', placeItems: 'center' }}>
                <MdEmergency size={20} color="#ef4444" />
              </div>
              <span style={{ fontWeight: 800, fontSize: '1rem', color: '#ef4444' }}>Emergency / 24×7 Care</span>
            </div>
            <p style={{ margin: '0 0 14px', fontSize: '0.88rem', color: 'var(--muted)', lineHeight: 1.6 }}>
              For medical emergencies, call our dedicated emergency line immediately. Available round the clock, every day of the year.
            </p>
            <a
              href="tel:+911145678911"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: '#ef4444', color: '#fff',
                padding: '10px 20px', borderRadius: '10px',
                fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none',
                boxShadow: '0 4px 16px rgba(239,68,68,0.35)',
                transition: 'transform 0.2s, box-shadow 0.2s'
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(239,68,68,0.45)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 4px 16px rgba(239,68,68,0.35)' }}
            >
              <MdLocalPhone size={18} /> +91 11 4567 8911
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
