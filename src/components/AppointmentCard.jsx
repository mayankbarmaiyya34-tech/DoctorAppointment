import GlassCard from './GlassCard'

export default function AppointmentCard({ appointment }) {
  const [doctor, department, date, time, status] = appointment
  return (
    <GlassCard className="appointment-card">
      <div>
        <span className="eyebrow">{department}</span>
        <h3>{doctor}</h3>
        <p>{date} at {time}</p>
      </div>
      <span className={`badge ${status.toLowerCase()}`}>{status}</span>
    </GlassCard>
  )
}
