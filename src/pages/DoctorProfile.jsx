import { Link, useParams } from 'react-router-dom'
import GlassCard from '../components/GlassCard'
import AnimatedButton from '../components/AnimatedButton'
import { doctors } from '../data/healthcareData'

export default function DoctorProfile() {
  const { id } = useParams()
  const doctor = doctors.find((item) => item.id === id) || doctors[0]

  return (
    <section className="section page-top profile-grid">
      <GlassCard className="profile-card">
        <img src={doctor.image} alt={`${doctor.name} portrait`} />
        <div>
          <span className="eyebrow">{doctor.specialty}</span>
          <h1>{doctor.name}</h1>
          <p>{doctor.about}</p>
          <div className="doctor-meta wide">
            <strong>★ {doctor.rating} Patient Rating</strong>
            <strong>💼 {doctor.experience} Experience</strong>
          </div>
          <AnimatedButton as={Link} to="/booking" state={{ doctorId: doctor.id }}>Book appointment</AnimatedButton>
        </div>
      </GlassCard>
      <GlassCard>
        <h2>Availability</h2>
        <div className="schedule">{doctor.availability.map((time) => <span key={time}>{time}</span>)}</div>
        <h2>Experience</h2>
        <p>Leads multidisciplinary care plans, preventive health programs, and digital-first follow-ups for excellent continuity of care.</p>
      </GlassCard>
    </section>
  )
}
