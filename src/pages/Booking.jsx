import AnimatedButton from '../components/AnimatedButton'
import GlassCard from '../components/GlassCard'
import { doctors } from '../data/healthcareData'

export default function Booking() {
  return (
    <section className="section page-top booking-grid">
      <div className="section-head">
        <span className="eyebrow">Fast scheduling</span>
        <h1>Book Appointment</h1>
      </div>
      <GlassCard className="form-card">
        <label>Full name<input placeholder="Avery Johnson" /></label>
        <label>Email<input type="email" placeholder="avery@example.com" /></label>
        <label>Date<input type="date" /></label>
        <label>Department<select>{[...new Set(doctors.map((doctor) => doctor.specialty))].map((item) => <option key={item}>{item}</option>)}</select></label>
        <label>Doctor<select>{doctors.map((doctor) => <option key={doctor.id}>{doctor.name}</option>)}</select></label>
        <label>Notes<textarea placeholder="Symptoms or visit goals" /></label>
        <AnimatedButton>Confirm Booking</AnimatedButton>
      </GlassCard>
      <GlassCard className="summary">
        <h2>Payment Summary</h2>
        <p>Consultation fee <strong>$120</strong></p>
        <p>Care coordination <strong>$18</strong></p>
        <p className="total">Total <strong>$138</strong></p>
      </GlassCard>
    </section>
  )
}
