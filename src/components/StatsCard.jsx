import GlassCard from './GlassCard'

export default function StatsCard({ label, value, detail }) {
  return (
    <GlassCard className="stats-card">
      <span>{label}</span>
      <strong>{value}</strong>
      <p>{detail}</p>
    </GlassCard>
  )
}
