import { NavLink, Link } from 'react-router-dom'
import AnimatedButton from './AnimatedButton'

const links = [
  ['/', 'Home'],
  ['/doctors', 'Doctors'],
  ['/appointments', 'Appointments'],
  ['/about', 'About'],
  ['/admin', 'Admin'],
]

export default function Navbar() {
  return (
    <header className="navbar">
      <Link className="brand" to="/" aria-label="ClarityCare home">
        <span>+</span> ClarityCare
      </Link>
      <nav aria-label="Primary navigation">
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'active' : '')}>
            {label}
          </NavLink>
        ))}
      </nav>
      <AnimatedButton as={Link} to="/booking" className="btn-small">Book Visit</AnimatedButton>
    </header>
  )
}
