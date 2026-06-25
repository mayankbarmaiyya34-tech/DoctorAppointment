import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useHealthcare } from '../context/HealthcareContext'
import Sidebar from '../components/Sidebar'
import StatsCard from '../components/StatsCard'
import GlassCard from '../components/GlassCard'

export default function AdminDashboard() {
  const { currentUser, appointments, doctors, updateAppointmentStatus } = useHealthcare()
  const [activeTab, setActiveTab] = useState('Overview')
  
  // Search state for sub-pages
  const [patientSearch, setPatientSearch] = useState('')
  const [aptSearch, setAptSearch] = useState('')
  const [aptFilterStatus, setAptFilterStatus] = useState('All')

  // Access Control Check
  if (!currentUser || currentUser.role !== 'Admin') {
    return (
      <section className="section page-top" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        <GlassCard style={{ padding: '40px 20px' }}>
          <h2>Access Denied</h2>
          <p style={{ margin: '12px 0 20px', opacity: 0.8 }}>Administrative credentials are required to view this page.</p>
          <Link to="/login" className="btn">Log In as Admin</Link>
        </GlassCard>
      </section>
    )
  }

  // Dynamic Statistics
  const totalAppointments = appointments.length
  const pendingAppointments = appointments.filter(a => a.status === 'Pending').length
  const completedAppointments = appointments.filter(a => a.status === 'Completed').length
  const cancelledAppointments = appointments.filter(a => a.status === 'Cancelled').length
  const uniquePatientsCount = new Set(appointments.map(a => a.patientEmail?.toLowerCase())).size
  
  // Calculate revenue: fee ₹9,999 + coordination ₹1,499 = ₹11,498 per non-cancelled appointment
  const activeBillingAppointments = appointments.filter(a => a.status !== 'Cancelled')
  const totalRevenue = activeBillingAppointments.length * 11498

  // Action handlers
  const handleApprove = (id) => updateAppointmentStatus(id, 'Confirmed')
  const handleComplete = (id) => updateAppointmentStatus(id, 'Completed')
  const handleCancel = (id) => updateAppointmentStatus(id, 'Cancelled')

  // Render Table Actions based on status
  const renderActions = (apt) => {
    return (
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {apt.status === 'Pending' && (
          <button 
            onClick={() => handleApprove(apt.id)}
            style={{ padding: '4px 8px', fontSize: '0.8rem', borderRadius: '4px', border: 'none', background: '#3b82f6', color: 'white', cursor: 'pointer', fontWeight: '600' }}
          >
            Confirm
          </button>
        )}
        {apt.status === 'Confirmed' && (
          <button 
            onClick={() => handleComplete(apt.id)}
            style={{ padding: '4px 8px', fontSize: '0.8rem', borderRadius: '4px', border: 'none', background: '#10b981', color: 'white', cursor: 'pointer', fontWeight: '600' }}
          >
            Complete
          </button>
        )}
        {(apt.status === 'Confirmed' || apt.status === 'Pending') && (
          <button 
            onClick={() => handleCancel(apt.id)}
            style={{ padding: '4px 8px', fontSize: '0.8rem', borderRadius: '4px', border: 'none', background: '#ef4444', color: 'white', cursor: 'pointer', fontWeight: '600' }}
          >
            Cancel
          </button>
        )}
        {(apt.status === 'Completed' || apt.status === 'Cancelled') && (
          <span style={{ fontSize: '0.82rem', color: '#888', fontStyle: 'italic' }}>No actions</span>
        )}
      </div>
    )
  }

  // Patients Sub-page logic
  const patientsList = useMemo(() => {
    const patientMap = {}
    appointments.forEach(apt => {
      const email = apt.patientEmail?.toLowerCase()
      if (!email) return
      if (!patientMap[email]) {
        patientMap[email] = {
          name: apt.patientName,
          email: apt.patientEmail,
          appointmentsCount: 0,
          lastVisitDate: apt.date,
          lastDoctor: apt.doctorName
        }
      }
      patientMap[email].appointmentsCount += 1
    })
    
    return Object.values(patientMap).filter(p => 
      p.name?.toLowerCase().includes(patientSearch.toLowerCase()) || 
      p.email?.toLowerCase().includes(patientSearch.toLowerCase())
    )
  }, [appointments, patientSearch])

  // Appointments Sub-page filtering
  const filteredAppointments = useMemo(() => {
    return appointments.filter(apt => {
      const matchText = `${apt.patientName} ${apt.doctorName} ${apt.department}`.toLowerCase()
      const matchesSearch = matchText.includes(aptSearch.toLowerCase())
      const matchesStatus = aptFilterStatus === 'All' || apt.status === aptFilterStatus
      return matchesSearch && matchesStatus
    })
  }, [appointments, aptSearch, aptFilterStatus])

  return (
    <section className="admin-shell page-top">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="admin-content" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <div className="section-head" style={{ margin: 0 }}>
          <span className="eyebrow">Hospital operations • {activeTab}</span>
          <h1>Admin Dashboard</h1>
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'Overview' && (
          <>
            <div className="grid three">
              <StatsCard label="Total Patients" value={uniquePatientsCount + 18230} detail={`+${uniquePatientsCount} active in portal`} />
              <StatsCard label="Active Specialists" value={doctors.length} detail="Across 6 departments" />
              <StatsCard label="Active Appointments" value={appointments.filter(a => a.status === 'Confirmed' || a.status === 'Pending').length} detail={`${pendingAppointments} pending review`} />
            </div>

            <GlassCard className="chart-card">
              <h2>Weekly Patient Traffic Flow</h2>
              <div className="bars" style={{ minHeight: '180px' }}>
                {[
                  { day: 'Mon', h: 42 },
                  { day: 'Tue', h: 66 },
                  { day: 'Wed', h: 58 },
                  { day: 'Thu', h: 82 },
                  { day: 'Fri', h: 74 },
                  { day: 'Sat', h: 93 },
                  { day: 'Sun', h: 30 + (appointments.length * 5) } // Make Sunday dynamic to show new additions!
                ].map((item) => (
                  <div key={item.day} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', height: '100%', justifyContent: 'flex-end' }}>
                    <span 
                      style={{ 
                        height: `${Math.min(item.h, 100)}%`, 
                        width: '100%', 
                        background: 'var(--gradient)', 
                        borderRadius: '6px 6px 0 0',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }} 
                      title={`${Math.round(item.h * 1.5)} visits`}
                    />
                    <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '600' }}>{item.day}</span>
                  </div>
                ))}
              </div>
            </GlassCard>

            <GlassCard>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '20px' }}>Recent Portal Bookings</h2>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '600px' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid rgba(0,0,0,0.06)', textAlign: 'left' }}>
                      <th style={{ padding: '12px 8px', color: '#4b5563' }}>Patient</th>
                      <th style={{ padding: '12px 8px', color: '#4b5563' }}>Specialist</th>
                      <th style={{ padding: '12px 8px', color: '#4b5563' }}>Schedule</th>
                      <th style={{ padding: '12px 8px', color: '#4b5563' }}>Status</th>
                      <th style={{ padding: '12px 8px', color: '#4b5563' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.slice(0, 5).map((apt) => (
                      <tr key={apt.id} style={{ borderBottom: '1px solid rgba(0,0,0,0.04)' }}>
                        <td style={{ padding: '12px 8px', fontWeight: '500' }}>
                          <div>{apt.patientName}</div>
                          <div style={{ fontSize: '0.75rem', color: '#666', fontWeight: '400' }}>{apt.patientEmail}</div>
                        </td>
                        <td style={{ padding: '12px 8px' }}>
                          <div>{apt.doctorName}</div>
                          <div style={{ fontSize: '0.75rem', color: '#0284c7' }}>{apt.department}</div>
                        </td>
                        <td style={{ padding: '12px 8px' }}>
                          <div>{apt.date}</div>
                          <div style={{ fontSize: '0.75rem', color: '#666' }}>{apt.time}</div>
                        </td>
                        <td style={{ padding: '12px 8px' }}>
                          <span className={`badge ${apt.status.toLowerCase()}`}>{apt.status}</span>
                        </td>
                        <td style={{ padding: '12px 8px' }}>
                          {renderActions(apt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </>
        )}

        {/* Tab 2: Patients */}
        {activeTab === 'Patients' && (
          <GlassCard>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
              <h2 style={{ fontSize: '1.25rem', margin: 0 }}>Registered Portal Patients</h2>
              <input 
                type="text" 
                placeholder="Search patient name or email" 
                value={patientSearch}
                onChange={(e) => setPatientSearch(e.target.value)}
                style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--line)', fontSize: '0.9rem', minWidth: '240px' }}
              />
            </div>
            
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '600px' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid rgba(0,0,0,0.06)', textAlign: 'left' }}>
                    <th style={{ padding: '12px 8px', color: '#4b5563' }}>Patient Name</th>
                    <th style={{ padding: '12px 8px', color: '#4b5563' }}>Email</th>
                    <th style={{ padding: '12px 8px', color: '#4b5563' }}>Appointments Booked</th>
                    <th style={{ padding: '12px 8px', color: '#4b5563' }}>Last Doctor</th>
                    <th style={{ padding: '12px 8px', color: '#4b5563' }}>Last Scheduled Date</th>
                  </tr>
                </thead>
                <tbody>
                  {patientsList.map((p) => (
                    <tr key={p.email} style={{ borderBottom: '1px solid rgba(0,0,0,0.04)' }}>
                      <td style={{ padding: '12px 8px', fontWeight: '600' }}>{p.name}</td>
                      <td style={{ padding: '12px 8px' }}>{p.email}</td>
                      <td style={{ padding: '12px 8px', textAlign: 'center', fontWeight: '700' }}>{p.appointmentsCount}</td>
                      <td style={{ padding: '12px 8px' }}>{p.lastDoctor}</td>
                      <td style={{ padding: '12px 8px' }}>{p.lastVisitDate}</td>
                    </tr>
                  ))}
                  {patientsList.length === 0 && (
                    <tr>
                      <td colSpan="5" style={{ padding: '24px', textAlign: 'center', color: '#666', fontStyle: 'italic' }}>
                        No patients matching search criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </GlassCard>
        )}

        {/* Tab 3: Doctors */}
        {activeTab === 'Doctors' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '1.25rem', margin: 0 }}>Specialists Directory</h2>
              <span style={{ fontSize: '0.9rem', color: '#666' }}>Total active specialists: {doctors.length}</span>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
              {doctors.map((doc) => (
                <GlassCard key={doc.id} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <img 
                    src={doc.image} 
                    alt={doc.name} 
                    style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '12px' }}
                  />
                  <div>
                    <span className="eyebrow">{doc.specialty}</span>
                    <h3 style={{ fontSize: '1.15rem', margin: '4px 0 8px' }}>{doc.name}</h3>
                    <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: '8px' }}>{doc.experience} experience</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', fontWeight: '600' }}>
                      <span style={{ color: '#f59e0b' }}>★ {doc.rating} Rating</span>
                      <span style={{ color: '#0ea5e9' }}>{doc.availability.length} active slots</span>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Appointments */}
        {activeTab === 'Appointments' && (
          <GlassCard>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
              <h2 style={{ fontSize: '1.25rem', margin: 0 }}>Manage Appointments</h2>
              
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <select 
                  value={aptFilterStatus} 
                  onChange={(e) => setAptFilterStatus(e.target.value)}
                  style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--line)', fontSize: '0.9rem', outline: 'none' }}
                >
                  <option value="All">All Statuses</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Pending">Pending</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>

                <input 
                  type="text" 
                  placeholder="Search by name, doctor, specialty..." 
                  value={aptSearch}
                  onChange={(e) => setAptSearch(e.target.value)}
                  style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--line)', fontSize: '0.9rem', minWidth: '240px' }}
                />
              </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '700px' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid rgba(0,0,0,0.06)', textAlign: 'left' }}>
                    <th style={{ padding: '12px 8px', color: '#4b5563' }}>Patient</th>
                    <th style={{ padding: '12px 8px', color: '#4b5563' }}>Doctor</th>
                    <th style={{ padding: '12px 8px', color: '#4b5563' }}>Department</th>
                    <th style={{ padding: '12px 8px', color: '#4b5563' }}>Scheduled Date</th>
                    <th style={{ padding: '12px 8px', color: '#4b5563' }}>Slot</th>
                    <th style={{ padding: '12px 8px', color: '#4b5563' }}>Status</th>
                    <th style={{ padding: '12px 8px', color: '#4b5563' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAppointments.map((apt) => (
                    <tr key={apt.id} style={{ borderBottom: '1px solid rgba(0,0,0,0.04)' }}>
                      <td style={{ padding: '12px 8px', fontWeight: '500' }}>
                        <div>{apt.patientName}</div>
                        <div style={{ fontSize: '0.75rem', color: '#666', fontWeight: '400' }}>{apt.patientEmail}</div>
                      </td>
                      <td style={{ padding: '12px 8px', fontWeight: '500' }}>{apt.doctorName}</td>
                      <td style={{ padding: '12px 8px', color: '#0284c7' }}>{apt.department}</td>
                      <td style={{ padding: '12px 8px' }}>{apt.date}</td>
                      <td style={{ padding: '12px 8px' }}>{apt.time}</td>
                      <td style={{ padding: '12px 8px' }}>
                        <span className={`badge ${apt.status.toLowerCase()}`}>{apt.status}</span>
                      </td>
                      <td style={{ padding: '12px 8px' }}>
                        {renderActions(apt)}
                      </td>
                    </tr>
                  ))}
                  {filteredAppointments.length === 0 && (
                    <tr>
                      <td colSpan="7" style={{ padding: '24px', textAlign: 'center', color: '#666', fontStyle: 'italic' }}>
                        No appointments found matching filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </GlassCard>
        )}

        {/* Tab 5: Billing */}
        {activeTab === 'Billing' && (
          <>
            <div className="grid three">
              <StatsCard label="Gross Revenue" value={`₹${totalRevenue.toLocaleString('en-IN')}`} detail="All confirmed/completed visits" />
              <StatsCard label="Consultations Count" value={activeBillingAppointments.length} detail={`Total of ${appointments.length} overall`} />
              <StatsCard label="Unrealized Revenue" value={`₹${(cancelledAppointments * 11498).toLocaleString('en-IN')}`} detail={`From ${cancelledAppointments} cancelled bookings`} />
            </div>

            <GlassCard>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '20px' }}>Invoices Ledger</h2>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '600px' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid rgba(0,0,0,0.06)', textAlign: 'left' }}>
                      <th style={{ padding: '12px 8px', color: '#4b5563' }}>Invoice ID</th>
                      <th style={{ padding: '12px 8px', color: '#4b5563' }}>Patient Name</th>
                      <th style={{ padding: '12px 8px', color: '#4b5563' }}>Consultant</th>
                      <th style={{ padding: '12px 8px', color: '#4b5563' }}>Date Booked</th>
                      <th style={{ padding: '12px 8px', color: '#4b5563' }}>Base Consultation</th>
                      <th style={{ padding: '12px 8px', color: '#4b5563' }}>Total Fee</th>
                      <th style={{ padding: '12px 8px', color: '#4b5563' }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeBillingAppointments.map((apt) => (
                      <tr key={apt.id} style={{ borderBottom: '1px solid rgba(0,0,0,0.04)' }}>
                        <td style={{ padding: '12px 8px', fontFamily: 'monospace', fontWeight: '600' }}>INV-{apt.id.split('-')[1] || apt.id}</td>
                        <td style={{ padding: '12px 8px' }}>{apt.patientName}</td>
                        <td style={{ padding: '12px 8px' }}>{apt.doctorName}</td>
                        <td style={{ padding: '12px 8px' }}>{apt.date}</td>
                        <td style={{ padding: '12px 8px' }}>₹9,999.00</td>
                        <td style={{ padding: '12px 8px', fontWeight: '700' }}>₹11,498.00</td>
                        <td style={{ padding: '12px 8px' }}>
                          <span className={`badge ${apt.status === 'Completed' ? 'completed' : 'confirmed'}`}>
                            {apt.status === 'Completed' ? 'Paid' : 'Unpaid'}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {activeBillingAppointments.length === 0 && (
                      <tr>
                        <td colSpan="7" style={{ padding: '24px', textAlign: 'center', color: '#666', fontStyle: 'italic' }}>
                          No invoices ledger available.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </>
        )}
      </div>
    </section>
  )
}
