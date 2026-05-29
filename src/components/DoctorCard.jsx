import { Link } from 'react-router-dom'
import GlassCard from './GlassCard'
import AnimatedButton from './AnimatedButton'

export default function DoctorCard({ doctor }) {
  return (
    <GlassCard className="doctor-card">
      <img src={doctor.image} alt={`${doctor.name} portrait`} />
      <div className="doctor-meta">
        <span>{doctor.specialty}</span>
        <strong>{doctor.rating} rating</strong>
      </div>
      <h3>{doctor.name}</h3>
      <p>{doctor.experience} experience</p>
      <AnimatedButton as={Link} to={`/doctor/${doctor.id}`} className="btn-small">
        View Profile
      </AnimatedButton>
    </GlassCard>
  )
}
