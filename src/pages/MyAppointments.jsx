import { useState } from 'react'
import AppointmentCard from '../components/AppointmentCard'
import { appointments } from '../data/healthcareData'

export default function MyAppointments() {
  const [tab, setTab] = useState('Upcoming')
  const visible = tab === 'Upcoming' ? appointments.filter((item) => item[4] === 'Confirmed') : appointments.filter((item) => item[4] !== 'Confirmed')

  return (
    <section className="section page-top">
      <div className="section-head row">
        <div>
          <span className="eyebrow">Care calendar</span>
          <h1>My Appointments</h1>
        </div>
        <div className="tabs">{['Upcoming', 'Past'].map((item) => <button className={tab === item ? 'active' : ''} onClick={() => setTab(item)} key={item}>{item}</button>)}</div>
      </div>
      <div className="stack">{visible.map((appointment) => <AppointmentCard key={appointment.join('-')} appointment={appointment} />)}</div>
    </section>
  )
}
