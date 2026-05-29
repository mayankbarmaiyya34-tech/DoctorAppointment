import Sidebar from '../components/Sidebar'
import StatsCard from '../components/StatsCard'
import GlassCard from '../components/GlassCard'

export default function AdminDashboard() {
  return (
    <section className="admin-shell page-top">
      <Sidebar />
      <div className="admin-content">
        <div className="section-head">
          <span className="eyebrow">Hospital operations</span>
          <h1>Admin Dashboard</h1>
        </div>
        <div className="grid three">
          <StatsCard label="Total patients" value="18,240" detail="+12.4% this month" />
          <StatsCard label="Doctors" value="86" detail="14 departments" />
          <StatsCard label="Appointments" value="1,428" detail="92% completion" />
        </div>
        <GlassCard className="chart-card">
          <h2>Patient Flow</h2>
          <div className="bars">{[42, 66, 58, 82, 74, 93, 70].map((height) => <span key={height} style={{ height: `${height}%` }} />)}</div>
        </GlassCard>
      </div>
    </section>
  )
}
