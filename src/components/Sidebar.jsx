import { 
  HiTrendingUp, 
  HiUserGroup, 
  HiUser, 
  HiCalendar, 
  HiClipboardList, 
  HiCurrencyRupee 
} from 'react-icons/hi'

export default function Sidebar({ activeTab, setActiveTab }) {
  const navItems = [
    { label: 'Overview', icon: <HiTrendingUp /> },
    { label: 'Patients', icon: <HiUserGroup /> },
    { label: 'Doctors', icon: <HiUser /> },
    { label: 'Appointments', icon: <HiCalendar /> },
    { label: 'Billing', icon: <HiClipboardList /> },
    { label: 'Payments', icon: <HiCurrencyRupee /> }
  ]

  return (
    <aside className="sidebar">
      <h2>MedConnect</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {navItems.map((item) => (
          <a 
            href="#" 
            key={item.label} 
            className={activeTab === item.label ? 'active' : ''} 
            onClick={(e) => {
              e.preventDefault()
              setActiveTab(item.label)
            }}
            style={{ display: 'flex', alignItems: 'center', gap: 12 }}
          >
            <span style={{ fontSize: '1.15rem', display: 'flex', alignItems: 'center', opacity: 0.85 }}>
              {item.icon}
            </span>
            {item.label}
          </a>
        ))}
      </div>
    </aside>
  )
}

