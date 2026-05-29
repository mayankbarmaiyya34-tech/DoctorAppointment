import AppointmentCard from '../components/AppointmentCard'
import GlassCard from '../components/GlassCard'
import AnimatedButton from '../components/AnimatedButton'
import { appointments } from '../data/healthcareData'

export default function UserProfile() {
  return (
    <section className="section page-top profile-grid">
      <GlassCard>
        <span className="eyebrow">Patient profile</span>
        <h1>Avery Johnson</h1>
        <p>avery@example.com</p>
        <p>Member since 2023. Preferred clinic: Downtown Care Center</p>
        <AnimatedButton className="btn-small">Edit Profile</AnimatedButton>
      </GlassCard>
      <GlassCard className="form-card">
        <label>Phone<input placeholder="+1 555 0198" /></label>
        <label>Insurance<input placeholder="Aetna Premium" /></label>
        <label>Address<input placeholder="1200 Wellness Ave" /></label>
      </GlassCard>
      <div className="stack wide-section">{appointments.map((appointment) => <AppointmentCard key={appointment.join('-')} appointment={appointment} />)}</div>
    </section>
  )
}
