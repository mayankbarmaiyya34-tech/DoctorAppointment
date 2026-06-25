export default function StatsCard({ label, value, detail }) {
  return (
    <div className="stats-card">
      <span>{label}</span>
      <strong>{value}</strong>
      <p>{detail}</p>
    </div>
  )
}
