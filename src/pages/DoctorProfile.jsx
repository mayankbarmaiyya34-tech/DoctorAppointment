import { Link, useParams, useNavigate } from 'react-router-dom'
import GlassCard from '../components/GlassCard'
import AnimatedButton from '../components/AnimatedButton'
import { useHealthcare } from '../context/HealthcareContext'
import doctorImg from '../../image/doctor.jpg' // Default image

export default function DoctorProfile() {
  const { id } = useParams()
  const { doctors } = useHealthcare()
  const navigate = useNavigate()

  // Find doctor; fallback if not found
  const doctor = doctors.find(d => String(d.id) === String(id))

  if (!doctor) {
    return <div>Doctor not found</div>;
  }

  const imageUrl = doctor.image || doctorImg;

  return (
    <section className="section page-top profile-grid">
      <GlassCard className="profile-card">
        <img src={imageUrl} alt={`${doctor.name} portrait`} />
        <div>
          <span className="eyebrow">{doctor.specialty}</span>
          <h1>{doctor.name}</h1>
          <p>{doctor.about || 'A dedicated professional committed to delivering the highest standard of patient care.'}</p>
          <div className="doctor-meta wide">
            <strong>★ {doctor.rating || '4.8'} Patient Rating</strong>
            <strong>💼 {doctor.experience} Experience</strong>
          </div>
          <AnimatedButton as={Link} to="/booking" state={{ doctorId: doctor.id }}>Book appointment</AnimatedButton>
        </div>
      </GlassCard>
      <GlassCard>
        <h2>Availability</h2>
        <div className="schedule">{(doctor.availability || ['Mon 09:00 AM', 'Wed 02:00 PM']).map((time) => <span key={time}>{time}</span>)}</div>
        <h2>Experience</h2>
        <p>Leads multidisciplinary care plans, preventive health programs, and digital-first follow-ups for excellent continuity of care.</p>
      </GlassCard>
    </section>
  )
}
