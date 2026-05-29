import GlassCard from '../components/GlassCard'

export default function AboutHospital() {
  return (
    <section className="section page-top">
      <div className="about-hero">
        <div>
          <span className="eyebrow">About ClarityCare</span>
          <h1>A premium hospital network built for human-centered medicine.</h1>
          <p>We combine high-touch clinical care with calm digital operations, giving patients and providers a more thoughtful healthcare experience.</p>
        </div>
        <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80" alt="Modern hospital interior" />
      </div>
      <div className="grid three">
        {['Mission', 'Vision', 'Promise'].map((item) => (
          <GlassCard key={item}>
            <h3>{item}</h3>
            <p>Deliver precise, compassionate, and beautifully coordinated care for every patient journey.</p>
          </GlassCard>
        ))}
      </div>
      <div className="grid three">
        {['Clinical Excellence', 'Patient Experience', 'Digital Health'].map((item) => (
          <GlassCard key={item} className="team-card">
            <div className="avatar">{item.slice(0, 1)}</div>
            <h3>{item}</h3>
            <p>Specialized teams keeping every detail clear, timely, and clinically sound.</p>
          </GlassCard>
        ))}
      </div>
    </section>
  )
}
