import { useMemo, useState } from 'react'
import DoctorCard from '../components/DoctorCard'
import GlassCard from '../components/GlassCard'
import { doctors } from '../data/healthcareData'

export default function Doctors() {
  const [query, setQuery] = useState('')
  const [specialty, setSpecialty] = useState('All')
  const specialties = ['All', ...new Set(doctors.map((doctor) => doctor.specialty))]
  const filtered = useMemo(() => doctors.filter((doctor) => {
    const text = `${doctor.name} ${doctor.specialty}`.toLowerCase()
    return text.includes(query.toLowerCase()) && (specialty === 'All' || doctor.specialty === specialty)
  }), [query, specialty])

  return (
    <section className="section page-top">
      <div className="section-head">
        <span className="eyebrow">Find care</span>
        <h1>All Doctors</h1>
      </div>
      <GlassCard className="toolbar">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search doctors or departments" aria-label="Search doctors" />
        <select value={specialty} onChange={(event) => setSpecialty(event.target.value)} aria-label="Filter by specialization">
          {specialties.map((item) => <option key={item}>{item}</option>)}
        </select>
      </GlassCard>
      <div className="grid three">{filtered.map((doctor) => <DoctorCard key={doctor.id} doctor={doctor} />)}</div>
    </section>
  )
}
