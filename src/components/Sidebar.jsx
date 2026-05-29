import { NavLink } from 'react-router-dom'

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>Clarity Admin</h2>
      {['Overview', 'Patients', 'Doctors', 'Appointments', 'Billing'].map((item) => (
        <NavLink key={item} to="/admin">{item}</NavLink>
      ))}
    </aside>
  )
}
