export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="sidebar">
      <h2>Clarity Admin</h2>
      {['Overview', 'Patients', 'Doctors', 'Appointments', 'Billing'].map((item) => (
        <a 
          href="#" 
          key={item} 
          className={activeTab === item ? 'active' : ''} 
          onClick={(e) => {
            e.preventDefault()
            setActiveTab(item)
          }}
        >
          {item}
        </a>
      ))}
    </aside>
  )
}

