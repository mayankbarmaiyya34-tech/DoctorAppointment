import { Link } from 'react-router-dom'
import AnimatedButton from './AnimatedButton'
import doctorImg from '../../image/doctor.jpg' // Default image

export default function DoctorCard({ doctor }) {
  const imageUrl = doctor.image || doctorImg;
  return (
    <div className="doctor-card">
      <img src={imageUrl} alt={`${doctor.name} portrait`} />
      <div className="doctor-card-body">
        <div className="doctor-meta">
          <span>{doctor.specialty}</span>
          <strong style={{ color: '#f59e0b' }}>★ {doctor.rating || '4.8'}</strong>
        </div>
        <h3 style={{ margin: '0 0 6px', fontSize: '1.1rem' }}>{doctor.name}</h3>
        <p style={{ margin: '0 0 20px', fontSize: '0.85rem' }}>{doctor.experience} experience</p>
        <AnimatedButton as={Link} to={`/doctor/${doctor.id}`} className="btn-small">
          View Profile
        </AnimatedButton>
      </div>
    </div>
  )
}
