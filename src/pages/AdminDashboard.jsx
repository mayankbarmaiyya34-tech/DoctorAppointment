import { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useHealthcare } from '../context/HealthcareContext'
import Sidebar from '../components/Sidebar'
import StatsCard from '../components/StatsCard'
import GlassCard from '../components/GlassCard'
import DoctorCrudModal from '../components/DoctorCrudModal'
import { 
  HiUser, 
  HiMail, 
  HiShieldCheck, 
  HiClipboardList, 
  HiCalendar, 
  HiCheckCircle, 
  HiXCircle, 
  HiCurrencyRupee, 
  HiUserGroup, 
  HiOutlinePlus,
  HiTrendingUp,
  HiOutlineTrash,
  HiOutlinePencilAlt,
  HiFilter,
  HiSearch,
  HiChevronRight
} from 'react-icons/hi'
import { FaUserMd, FaReceipt, FaCheckCircle, FaTimesCircle, FaBan } from 'react-icons/fa'

// ── Custom Animated Responsive SVG Line Chart ──
function RevenueLineChart({ data }) {
  if (!data || Object.keys(data).length === 0) return null;
  const entries = Object.entries(data);
  const values = entries.map(e => e[1]);
  const maxValue = Math.max(...values, 1000);

  const width = 600;
  const height = 220;
  const paddingLeft = 60;
  const paddingRight = 30;
  const paddingTop = 20;
  const paddingBottom = 40;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const points = entries.map((entry, index) => {
    const x = paddingLeft + (index / (entries.length - 1)) * chartWidth;
    const y = height - paddingBottom - (entry[1] / maxValue) * chartHeight;
    return { x, y, label: entry[0], value: entry[1] };
  });

  let pathD = "";
  if (points.length > 0) {
    pathD = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      pathD += ` L ${points[i].x} ${points[i].y}`;
    }
  }

  let areaD = "";
  if (points.length > 0) {
    areaD = `${pathD} L ${points[points.length - 1].x} ${height - paddingBottom} L ${points[0].x} ${height - paddingBottom} Z`;
  }

  const [hoveredPoint, setHoveredPoint] = useState(null);

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height} style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Y Axis lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => {
          const y = height - paddingBottom - ratio * chartHeight;
          const labelVal = Math.round(ratio * maxValue);
          return (
            <g key={index}>
              <line 
                x1={paddingLeft} 
                y1={y} 
                x2={width - paddingRight} 
                y2={y} 
                stroke="var(--line)" 
                strokeWidth={1} 
                strokeDasharray="4 4"
              />
              <text 
                x={paddingLeft - 12} 
                y={y + 4} 
                textAnchor="end" 
                fill="var(--muted)" 
                style={{ fontSize: '0.72rem', fontWeight: 600, fontFamily: 'monospace' }}
              >
                ₹{labelVal >= 1000 ? `${(labelVal/1000).toFixed(1)}k` : labelVal}
              </text>
            </g>
          )
        })}

        {/* X Axis Labels */}
        {points.map((pt, index) => (
          <text 
            key={index}
            x={pt.x} 
            y={height - paddingBottom + 20} 
            textAnchor="middle" 
            fill="var(--muted)"
            style={{ fontSize: '0.78rem', fontWeight: 700 }}
          >
            {pt.label}
          </text>
        ))}

        {/* Gradient fill area */}
        {areaD && <path d={areaD} fill="url(#chartGrad)" style={{ animation: 'fadeIn 1s ease' }} />}

        {/* Path line */}
        {pathD && (
          <path 
            d={pathD} 
            fill="none" 
            stroke="var(--primary)" 
            strokeWidth={3} 
            strokeLinecap="round" 
            strokeLinejoin="round"
            style={{ strokeDasharray: 1000, strokeDashoffset: 1000, animation: 'drawPath 2s ease forwards' }}
          />
        )}

        {/* Point markers */}
        {points.map((pt, index) => (
          <g key={index}>
            <circle 
              cx={pt.x} 
              cy={pt.y} 
              r={hoveredPoint?.label === pt.label ? 6 : 4} 
              fill="white" 
              stroke="var(--primary)" 
              strokeWidth={2}
              style={{ transition: 'all 0.2s', cursor: 'pointer' }}
              onMouseOver={() => setHoveredPoint(pt)}
              onMouseOut={() => setHoveredPoint(null)}
            />
          </g>
        ))}
      </svg>

      {hoveredPoint && (
        <div style={{
          position: 'absolute',
          left: `${((hoveredPoint.x - paddingLeft) / chartWidth) * 82 + 10}%`,
          top: `${hoveredPoint.y - 45}px`,
          transform: 'translateX(-50%)',
          background: 'rgba(15, 23, 42, 0.95)',
          color: 'white',
          padding: '6px 12px',
          borderRadius: 8,
          fontSize: '0.78rem',
          fontWeight: 700,
          pointerEvents: 'none',
          boxShadow: '0 8px 20px rgba(15, 23, 42, 0.2)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          whiteSpace: 'nowrap'
        }}>
          {hoveredPoint.label}: <strong>₹{hoveredPoint.value.toLocaleString('en-IN')}</strong>
        </div>
      )}
    </div>
  )
}

// ── Custom Animated Responsive SVG Bar Chart for Weekly Traffic ──
function WeeklyTrafficBarChart({ data }) {
  if (!data || data.length === 0) return null;
  const maxVal = Math.max(...data.map(d => d.count), 5);

  const width = 600;
  const height = 220;
  const paddingLeft = 40;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 40;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;
  const barWidth = 36;
  const spacing = chartWidth / data.length;

  const [hoveredBar, setHoveredBar] = useState(null);

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height} style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--secondary)" />
            <stop offset="100%" stopColor="var(--primary)" />
          </linearGradient>
        </defs>

        {/* Y Axis Gridlines & Labels */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => {
          const y = height - paddingBottom - ratio * chartHeight;
          const labelVal = Math.round(ratio * maxVal);
          return (
            <g key={index}>
              <line 
                x1={paddingLeft} 
                y1={y} 
                x2={width - paddingRight} 
                y2={y} 
                stroke="var(--line)" 
                strokeWidth={1} 
                strokeDasharray="4 4"
              />
              <text 
                x={paddingLeft - 12} 
                y={y + 4} 
                textAnchor="end" 
                fill="var(--muted)" 
                style={{ fontSize: '0.72rem', fontWeight: 600, fontFamily: 'monospace' }}
              >
                {labelVal}
              </text>
            </g>
          )
        })}

        {/* Bars */}
        {data.map((item, index) => {
          const x = paddingLeft + index * spacing + (spacing - barWidth) / 2;
          const barHeight = (item.count / maxVal) * chartHeight;
          const y = height - paddingBottom - barHeight;
          const isHovered = hoveredBar?.day === item.day;

          return (
            <g key={item.day}>
              {/* Actual Bar */}
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={Math.max(barHeight, 2)}
                fill="url(#barGrad)"
                rx={6}
                ry={6}
                style={{ 
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  opacity: hoveredBar ? (isHovered ? 1 : 0.7) : 1
                }}
                onMouseOver={() => setHoveredBar(item)}
                onMouseOut={() => setHoveredBar(null)}
              />
              
              {/* Day Label */}
              <text
                x={x + barWidth / 2}
                y={height - paddingBottom + 20}
                textAnchor="middle"
                fill="var(--muted)"
                style={{ fontSize: '0.78rem', fontWeight: 700 }}
              >
                {item.day}
              </text>
            </g>
          )
        })}
      </svg>

      {/* Floating Hover Tooltip */}
      {hoveredBar && (
        <div style={{
          position: 'absolute',
          top: 10,
          right: 10,
          background: 'var(--bg-card)',
          border: '1px solid var(--line)',
          borderRadius: '8px',
          padding: '8px 12px',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
          pointerEvents: 'none',
          fontSize: '0.8rem',
          fontWeight: 700,
          color: 'var(--text-soft)',
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          animation: 'fadeIn 0.2s ease forwards'
        }}>
          <div style={{ color: 'var(--muted)', fontSize: '0.72rem' }}>{hoveredBar.day} Traffic</div>
          <div style={{ fontSize: '0.9rem', color: 'var(--primary)' }}>{hoveredBar.count} Appointments</div>
        </div>
      )}
    </div>
  )
}

export default function AdminDashboard() {
  const { 
    currentUser, 
    appointments, 
    doctors, 
    updateAppointmentStatus,
    addDoctor,
    updateDoctor,
    deleteDoctor,
    fetchAdminStats,
    fetchAdminPatients,
    fetchAdminPayments,
    fetchPendingDoctors,
    approveDoctorApp,
    rejectDoctorApp
  } = useHealthcare()
  
  const [activeTab, setActiveTab] = useState('Overview')
  
  // Search state for sub-pages
  const [patientSearch, setPatientSearch] = useState('')
  const [aptSearch, setAptSearch] = useState('')
  const [aptFilterStatus, setAptFilterStatus] = useState('All')

  // Payments filtering & sorting state
  const [paymentSearch, setPaymentSearch] = useState('')
  const [paymentFilterStatus, setPaymentFilterStatus] = useState('All')
  const [paymentFilterDate, setPaymentFilterDate] = useState('')
  const [paymentSortField, setPaymentSortField] = useState('date') // date or amount
  const [paymentSortOrder, setPaymentSortOrder] = useState('desc') // asc or desc
  const [selectedTransaction, setSelectedTransaction] = useState(null)

  // Backend API states
  const [stats, setStats] = useState(null)
  const [patients, setPatients] = useState([])
  const [transactions, setTransactions] = useState([])
  const [pendingDoctors, setPendingDoctors] = useState([])
  const [isStatsLoading, setIsStatsLoading] = useState(false)
  const [isPaymentsLoading, setIsPaymentsLoading] = useState(false)
  const [isPendingLoading, setIsPendingLoading] = useState(false)

  // Doctor CRUD Modal state
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingDoctor, setEditingDoctor] = useState(null)

  // Load stats, patients, transactions, and pending applications
  const loadStatsAndPatients = async () => {
    if (currentUser && currentUser.role?.toUpperCase() === 'ADMIN') {
      setIsStatsLoading(true)
      try {
        const statsData = await fetchAdminStats()
        if (statsData) setStats(statsData)
        
        const patientsData = await fetchAdminPatients()
        if (patientsData) setPatients(patientsData)
      } catch (err) {
        console.error("Failed to load admin dashboard stats:", err)
      } finally {
        setIsStatsLoading(false)
      }
    }
  }

  const loadTransactions = async () => {
    if (currentUser && currentUser.role?.toUpperCase() === 'ADMIN') {
      setIsPaymentsLoading(true)
      try {
        const list = await fetchAdminPayments()
        if (list) setTransactions(list)
      } catch (err) {
        console.error("Failed to load transactions:", err)
      } finally {
        setIsPaymentsLoading(false)
      }
    }
  }

  const loadPendingDoctors = async () => {
    if (currentUser && currentUser.role?.toUpperCase() === 'ADMIN') {
      setIsPendingLoading(true)
      try {
        const list = await fetchPendingDoctors()
        if (list) setPendingDoctors(list)
      } catch (err) {
        console.error("Failed to load pending doctors:", err)
      } finally {
        setIsPendingLoading(false)
      }
    }
  }

  useEffect(() => {
    loadStatsAndPatients()
    loadTransactions()
    loadPendingDoctors()
  }, [appointments, doctors, currentUser])

  // Approval handlers
  const handleApproveDoctor = async (email) => {
    const res = await approveDoctorApp(email)
    if (res.success) {
      await loadPendingDoctors()
      await loadStatsAndPatients()
    }
  }

  const handleRejectDoctor = async (email) => {
    const res = await rejectDoctorApp(email)
    if (res.success) {
      await loadPendingDoctors()
    }
  }

  // Access Control Check
  if (!currentUser || currentUser.role?.toUpperCase() !== 'ADMIN') {
    return (
      <section className="section page-top" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        <GlassCard style={{ padding: '56px 40px', borderRadius: 24, border: '1px solid var(--line)' }}>
          <div style={{
            width: 72, height: 72, borderRadius: '50%',
            background: 'rgba(239, 68, 68, 0.1)', border: '2px solid rgba(239, 68, 68, 0.25)',
            display: 'grid', placeItems: 'center', margin: '0 auto 20px', fontSize: '1.8rem',
            color: '#ef4444'
          }}>🔒</div>
          <h2 style={{ fontWeight: 800, color: 'var(--text-soft)', fontFamily: 'var(--font-heading)' }}>Access Denied</h2>
          <p style={{ margin: '12px 0 24px', color: 'var(--muted)', fontSize: '0.95rem' }}>Administrative credentials are required to view this page.</p>
          <Link to="/admin-login" className="btn" style={{ padding: '11px 28px', borderRadius: 10 }}>Log In as Admin</Link>
        </GlassCard>
      </section>
    )
  }

  // Dynamic statistics calculations
  const totalAppointments = stats?.totalAppointments || appointments.length
  const confirmedAppointments = stats?.confirmedAppointments || appointments.filter(a => ['CONFIRMED','Confirmed'].includes(a.status)).length
  const cancelledAppointments = stats?.cancelledAppointments || appointments.filter(a => ['CANCELLED','Cancelled'].includes(a.status)).length
  const totalPatientsCount = stats?.totalPatients || patients.length
  const totalDoctorsCount = stats?.activeDoctors || doctors.length
  const totalRevenueVal = stats?.grossRevenue || 0.0

  // Filtered Payments Transaction Memo
  const filteredTransactions = useMemo(() => {
    let result = [...transactions]

    // Search query check
    if (paymentSearch) {
      const searchLower = paymentSearch.toLowerCase().trim()
      result = result.filter(t => 
        t.patientName?.toLowerCase().includes(searchLower) ||
        t.patientEmail?.toLowerCase().includes(searchLower) ||
        String(t.transactionId).includes(searchLower) ||
        t.razorpayPaymentId?.toLowerCase().includes(searchLower)
      )
    }

    // Status filter
    if (paymentFilterStatus && paymentFilterStatus !== 'All') {
      result = result.filter(t => {
        const status = t.paymentStatus?.toUpperCase()
        if (paymentFilterStatus === 'SUCCESS') {
          return status === 'SUCCESS' || status === 'CASH'
        }
        return status === paymentFilterStatus
      })
    }

    // Date filter
    if (paymentFilterDate) {
      result = result.filter(t => {
        if (!t.transactionDate) return false
        const transDateStr = t.transactionDate.split('T')[0]
        return transDateStr === paymentFilterDate
      })
    }

    // Sort operations
    result.sort((a, b) => {
      let fieldA, fieldB
      if (paymentSortField === 'amount') {
        fieldA = a.amount
        fieldB = b.amount
      } else {
        fieldA = a.transactionDate ? new Date(a.transactionDate).getTime() : 0
        fieldB = b.transactionDate ? new Date(b.transactionDate).getTime() : 0
      }

      if (paymentSortOrder === 'asc') {
        return fieldA > fieldB ? 1 : -1
      } else {
        return fieldA < fieldB ? 1 : -1
      }
    })

    return result
  }, [transactions, paymentSearch, paymentFilterStatus, paymentFilterDate, paymentSortField, paymentSortOrder])

  // Payment section KPI aggregations
  const successTxCount = transactions.filter(t => t.paymentStatus === 'SUCCESS' || t.paymentStatus === 'CASH').length
  const failedTxCount = transactions.filter(t => t.paymentStatus === 'FAILED').length
  const refundedAmt = transactions.filter(t => t.paymentStatus === 'REFUNDED').reduce((acc, t) => acc + t.amount, 0.0)

  // Doctor CRUD saves
  const handleSaveDoctor = async (data) => {
    setIsModalOpen(false)
    if (editingDoctor) {
      await updateDoctor(editingDoctor.id, data)
    } else {
      await addDoctor(data)
    }
    setEditingDoctor(null)
    loadStatsAndPatients()
  }

  const handleEditDoctor = (doc) => {
    setEditingDoctor(doc)
    setIsModalOpen(true)
  }

  const handleDeleteDoctor = async (id) => {
    if (window.confirm("Are you sure you want to remove this specialist from the registry? This will delete their profile and appointments.")) {
      await deleteDoctor(id)
      loadStatsAndPatients()
    }
  }

  const handleAddDoctor = () => {
    setEditingDoctor(null)
    setIsModalOpen(true)
  }

  // Action handlers for appointments
  const handleApprove = (id) => updateAppointmentStatus(id, 'CONFIRMED')
  const handleComplete = (id) => updateAppointmentStatus(id, 'COMPLETED')
  const handleCancel = (id) => updateAppointmentStatus(id, 'CANCELLED')

  // Render Table Actions based on status
  const renderActions = (apt) => {
    const status = apt.status?.toUpperCase()
    return (
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {status === 'PENDING' && (
          <button 
            onClick={() => handleApprove(apt.id)}
            style={{ padding: '6px 12px', fontSize: '0.8rem', borderRadius: '8px', border: 'none', background: 'var(--primary)', color: 'white', cursor: 'pointer', fontWeight: '700', transition: 'all 0.2s' }}
            onMouseOver={e => e.currentTarget.style.filter = 'brightness(0.95)'}
            onMouseOut={e => e.currentTarget.style.filter = 'none'}
          >
            Confirm
          </button>
        )}
        {status === 'CONFIRMED' && (
          <button 
            onClick={() => handleComplete(apt.id)}
            style={{ padding: '6px 12px', fontSize: '0.8rem', borderRadius: '8px', border: 'none', background: '#10b981', color: 'white', cursor: 'pointer', fontWeight: '700', transition: 'all 0.2s' }}
            onMouseOver={e => e.currentTarget.style.filter = 'brightness(0.95)'}
            onMouseOut={e => e.currentTarget.style.filter = 'none'}
          >
            Complete
          </button>
        )}
        {(status === 'CONFIRMED' || status === 'PENDING') && (
          <button 
            onClick={() => handleCancel(apt.id)}
            style={{ padding: '6px 12px', fontSize: '0.8rem', borderRadius: '8px', border: '1px solid rgba(239, 68, 68, 0.2)', background: 'rgba(239, 68, 68, 0.05)', color: '#ef4444', cursor: 'pointer', fontWeight: '700', transition: 'all 0.2s' }}
            onMouseOver={e => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.12)'}
            onMouseOut={e => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.05)'}
          >
            Cancel
          </button>
        )}
        {(status === 'COMPLETED' || status === 'CANCELLED') && (
          <span style={{ fontSize: '0.82rem', color: 'var(--muted)', fontStyle: 'italic', fontWeight: 500 }}>No actions available</span>
        )}
      </div>
    )
  }

  // Patients list filter memo
  const patientsList = useMemo(() => {
    return patients.filter(p => 
      p.name?.toLowerCase().includes(patientSearch.toLowerCase()) || 
      p.email?.toLowerCase().includes(patientSearch.toLowerCase())
    )
  }, [patients, patientSearch])

  // Appointments sub-page list memo
  const filteredAppointments = useMemo(() => {
    return appointments.filter(apt => {
      const matchText = `${apt.patientName} ${apt.doctorName} ${apt.department}`.toLowerCase()
      const matchesSearch = matchText.includes(aptSearch.toLowerCase())
      const matchesStatus = aptFilterStatus === 'All' || apt.status?.toUpperCase() === aptFilterStatus.toUpperCase()
      return matchesSearch && matchesStatus
    })
  }, [appointments, aptSearch, aptFilterStatus])

  // Weekly traffic flow coordinates memo
  const trafficData = useMemo(() => {
    const defaultTraffic = [
      { day: 'Mon', count: 0 },
      { day: 'Tue', count: 0 },
      { day: 'Wed', count: 0 },
      { day: 'Thu', count: 0 },
      { day: 'Fri', count: 0 },
      { day: 'Sat', count: 0 },
      { day: 'Sun', count: 0 }
    ]
    if (!stats || !stats.weeklyTraffic) return defaultTraffic
    return Object.entries(stats.weeklyTraffic).map(([day, count]) => ({
      day,
      count: Number(count)
    }))
  }, [stats])

  const maxTrafficCount = useMemo(() => {
    return Math.max(...trafficData.map(d => d.count), 1)
  }, [trafficData])

  return (
    <section className="admin-shell page-top">
      {/* Dynamic injection of premium CSS elements */}
      <style>{`
        @keyframes drawPath {
          to { stroke-dashoffset: 0; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .admin-dashboard-container {
          animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .premium-kpi-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
          margin-bottom: 24px;
        }
        .premium-kpi-card {
          background: white;
          border: 1px solid var(--line);
          border-radius: 16px;
          padding: 24px;
          box-shadow: 0 4px 12px rgba(15, 23, 42, 0.02);
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .premium-kpi-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 24px rgba(15, 23, 42, 0.05);
          border-color: rgba(2, 132, 199, 0.2);
        }
        .premium-kpi-title {
          font-size: 0.8rem;
          color: var(--muted);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          margin: 0 0 8px 0;
        }
        .premium-kpi-value {
          font-size: 1.8rem;
          font-weight: 800;
          color: var(--text-soft);
          margin: 0;
        }
        .premium-kpi-detail {
          font-size: 0.78rem;
          color: var(--muted);
          margin: 6px 0 0 0;
          font-weight: 500;
        }
        .premium-badge {
          padding: 5px 10px;
          border-radius: 8px;
          font-size: 0.72rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.03em;
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }
        .premium-badge.success, .premium-badge.cash {
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
        }
        .premium-badge.pending, .premium-badge.created {
          background: rgba(245, 158, 11, 0.1);
          color: #f59e0b;
        }
        .premium-badge.failed {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
        }
        .premium-badge.refunded {
          background: rgba(59, 130, 246, 0.1);
          color: #3b82f6;
        }
        .modal-receipt-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.4);
          backdrop-filter: blur(8px);
          display: grid;
          place-items: center;
          z-index: 99999;
          animation: fadeIn 0.2s ease forwards;
        }
        .modal-receipt-container {
          background: white;
          width: 90%;
          max-width: 480px;
          border-radius: 24px;
          box-shadow: 0 24px 64px rgba(15, 23, 42, 0.15);
          overflow: hidden;
          border: 1px solid var(--line);
        }
        .modal-receipt-body {
          padding: 32px;
        }
        .receipt-entry {
          display: flex;
          justify-content: space-between;
          padding: 14px 0;
          border-bottom: 1px solid var(--line);
          font-size: 0.9rem;
        }
        .receipt-entry span {
          color: var(--muted);
          font-weight: 500;
        }
        .receipt-entry strong {
          color: var(--text-soft);
          font-weight: 700;
        }
        .interactive-row {
          transition: background-color 0.2s;
          cursor: pointer;
        }
        .interactive-row:hover {
          background-color: #f8fafc !important;
        }
      `}</style>

      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="admin-content admin-dashboard-container" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div className="section-head" style={{ margin: 0 }}>
            <span className="eyebrow">Hospital operations • {activeTab}</span>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, color: 'var(--text-soft)' }}>Admin Control Panel</h1>
          </div>
          {activeTab === 'Doctors' && (
            <button
              onClick={handleAddDoctor}
              style={{
                background: 'var(--gradient)', color: 'white', border: 'none',
                padding: '12px 24px', borderRadius: 12, fontWeight: 700,
                fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center',
                gap: 8, boxShadow: '0 4px 14px rgba(2, 132, 199, 0.25)', transition: 'transform 0.2s'
              }}
              onMouseOver={e => e.currentTarget.style.transform = 'translateY(-1px)'}
              onMouseOut={e => e.currentTarget.style.transform = 'none'}
            >
              <HiOutlinePlus style={{ fontSize: '1.1rem' }} /> Add Specialist
            </button>
          )}
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'Overview' && (
          <>
            {/* KPI Cards Grid */}
            <div className="premium-kpi-grid">
              <div className="premium-kpi-card">
                <p className="premium-kpi-title">Total Patients</p>
                <h3 className="premium-kpi-value">{totalPatientsCount}</h3>
                <p className="premium-kpi-detail">Active system accounts</p>
              </div>
              <div className="premium-kpi-card">
                <p className="premium-kpi-title">Active Doctors</p>
                <h3 className="premium-kpi-value">{totalDoctorsCount}</h3>
                <p className="premium-kpi-detail">Across clinical roster</p>
              </div>
              <div className="premium-kpi-card">
                <p className="premium-kpi-title">Total Bookings</p>
                <h3 className="premium-kpi-value">{totalAppointments}</h3>
                <p className="premium-kpi-detail">All scheduled calendars</p>
              </div>
              <div className="premium-kpi-card">
                <p className="premium-kpi-title">Confirmed visits</p>
                <h3 className="premium-kpi-value">{confirmedAppointments}</h3>
                <p className="premium-kpi-detail">Confirmed client bookings</p>
              </div>
              <div className="premium-kpi-card">
                <p className="premium-kpi-title">Cancelled visits</p>
                <h3 className="premium-kpi-value">{cancelledAppointments}</h3>
                <p className="premium-kpi-detail">Cancelled by patient/staff</p>
              </div>
              <div className="premium-kpi-card" style={{ borderLeft: '3px solid var(--primary)' }}>
                <p className="premium-kpi-title" style={{ color: 'var(--primary)' }}>Total Revenue</p>
                <h3 className="premium-kpi-value" style={{ color: 'var(--primary)' }}>₹{totalRevenueVal.toLocaleString('en-IN')}</h3>
                <p className="premium-kpi-detail">Realized successful billing</p>
              </div>
            </div>

            {/* Custom SVG Charts Section */}
            <div className="grid two" style={{ gap: '24px' }}>
              <GlassCard style={{ padding: '24px 28px', borderRadius: 20, border: '1px solid var(--line)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
                  <HiTrendingUp style={{ color: 'var(--primary)', fontSize: '1.25rem' }} />
                  <h2 style={{ fontSize: '1.05rem', fontWeight: 800, margin: 0, color: 'var(--text-soft)' }}>Realized Monthly Revenue Analytics</h2>
                </div>
                <RevenueLineChart data={stats?.monthlyRevenue || { "Jul": 150.0, "Aug": 350.0 }} />
              </GlassCard>

              <GlassCard style={{ padding: '24px 28px', borderRadius: 20, border: '1px solid var(--line)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
                  <HiUserGroup style={{ color: 'var(--primary)', fontSize: '1.25rem' }} />
                  <h2 style={{ fontSize: '1.05rem', fontWeight: 800, margin: 0, color: 'var(--text-soft)' }}>Weekly Patient Traffic Flow</h2>
                </div>
                <WeeklyTrafficBarChart data={trafficData} />
              </GlassCard>
            </div>

            {/* Approvals and Rosters */}
            <div className="grid two" style={{ gap: '24px', alignItems: 'start' }}>
              {/* Doctor Approvals */}
              <GlassCard style={{ padding: 0, borderRadius: 20, border: '1px solid var(--line)', overflow: 'hidden' }}>
                <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--line)', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <FaUserMd style={{ fontSize: '1.2rem', color: 'var(--primary)' }} />
                  <h2 style={{ fontSize: '1.05rem', fontWeight: 800, margin: 0, color: 'var(--text-soft)' }}>Pending Specialist Credentials</h2>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--line)', background: '#f8fafc', textAlign: 'left' }}>
                        <th style={{ padding: '14px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>Specialist</th>
                        <th style={{ padding: '14px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>Details</th>
                        <th style={{ padding: '14px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', textAlign: 'center' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pendingDoctors.map(doc => (
                        <tr key={doc.email} style={{ borderBottom: '1px solid var(--line)' }}>
                          <td style={{ padding: '14px 20px' }}>
                            <div style={{ fontWeight: 700, color: 'var(--text-soft)' }}>{doc.name}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{doc.email}</div>
                          </td>
                          <td style={{ padding: '14px 20px' }}>
                            <div style={{ fontWeight: 600 }}>{doc.specialty} • {doc.experience}</div>
                            <div style={{ fontSize: '0.78rem', color: 'var(--primary)', fontWeight: 600 }}>{doc.qualifications}</div>
                          </td>
                          <td style={{ padding: '14px 20px', textAlign: 'center' }}>
                            <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                              <button 
                                onClick={() => handleApproveDoctor(doc.email)}
                                style={{ border: 'none', background: '#10b981', color: 'white', padding: '6px 12px', borderRadius: 8, fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer', transition: 'opacity 0.2s' }}
                                onMouseOver={e => e.currentTarget.style.opacity = 0.9}
                                onMouseOut={e => e.currentTarget.style.opacity = 1}
                              >
                                Approve
                              </button>
                              <button 
                                onClick={() => handleRejectDoctor(doc.email)}
                                style={{ border: '1px solid #ef4444', background: 'transparent', color: '#ef4444', padding: '5px 12px', borderRadius: 8, fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer', transition: 'background 0.2s' }}
                                onMouseOver={e => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.05)'}
                                onMouseOut={e => e.currentTarget.style.background = 'transparent'}
                              >
                                Reject
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {pendingDoctors.length === 0 && (
                        <tr>
                          <td colSpan="3" style={{ padding: '32px 20px', textAlign: 'center', color: 'var(--muted)', fontStyle: 'italic' }}>
                            No pending specialist approvals found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </GlassCard>

              {/* Registered Patients */}
              <GlassCard style={{ padding: 0, borderRadius: 20, border: '1px solid var(--line)', overflow: 'hidden' }}>
                <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--line)', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <HiUserGroup style={{ fontSize: '1.2rem', color: 'var(--primary)' }} />
                  <h2 style={{ fontSize: '1.05rem', fontWeight: 800, margin: 0, color: 'var(--text-soft)' }}>Recently Registered Patients</h2>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--line)', background: '#f8fafc', textAlign: 'left' }}>
                        <th style={{ padding: '14px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>Patient Name</th>
                        <th style={{ padding: '14px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>Email Credentials</th>
                        <th style={{ padding: '14px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>Role Privilege</th>
                      </tr>
                    </thead>
                    <tbody>
                      {patients.slice(0, 4).map(p => (
                        <tr key={p.email} style={{ borderBottom: '1px solid var(--line)' }}>
                          <td style={{ padding: '14px 20px', fontWeight: 700, color: 'var(--text-soft)' }}>{p.name}</td>
                          <td style={{ padding: '14px 20px', color: 'var(--muted)' }}>{p.email}</td>
                          <td style={{ padding: '14px 20px' }}>
                            <span style={{ fontSize: '0.75rem', background: '#e0f2fe', color: '#0369a1', fontWeight: 700, padding: '4px 8px', borderRadius: 6 }}>PATIENT</span>
                          </td>
                        </tr>
                      ))}
                      {patients.length === 0 && (
                        <tr>
                          <td colSpan="3" style={{ padding: '32px 20px', textAlign: 'center', color: 'var(--muted)', fontStyle: 'italic' }}>
                            No registered patients recorded.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </GlassCard>
            </div>

            {/* Recent Appointments */}
            <GlassCard style={{ padding: 0, borderRadius: 20, border: '1px solid var(--line)', overflow: 'hidden' }}>
              <div style={{ padding: '22px 24px', borderBottom: '1px solid var(--line)', display: 'flex', alignItems: 'center', gap: 10 }}>
                <HiClipboardList style={{ fontSize: '1.25rem', color: 'var(--primary)' }} />
                <h2 style={{ fontSize: '1.1rem', fontWeight: 800, margin: 0, color: 'var(--text-soft)' }}>Recent Portal Bookings</h2>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '600px' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--line)', textAlign: 'left', background: '#f8fafc' }}>
                      <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Patient Details</th>
                      <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Consulting Specialist</th>
                      <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Schedule</th>
                      <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Status</th>
                      <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.slice(0, 5).map((apt) => (
                      <tr key={apt.id} style={{ borderBottom: '1px solid var(--line)' }} className="table-row">
                        <td style={{ padding: '16px 20px' }}>
                          <div style={{ fontWeight: 700, color: 'var(--text-soft)' }}>{apt.patientName}</div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: 2 }}>{apt.patientEmail}</div>
                        </td>
                        <td style={{ padding: '16px 20px' }}>
                          <div style={{ fontWeight: 700, color: 'var(--text-soft)' }}>{apt.doctorName}</div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--primary)', fontWeight: 600, marginTop: 2 }}>{apt.department}</div>
                        </td>
                        <td style={{ padding: '16px 20px' }}>
                          <div style={{ fontWeight: 600, color: 'var(--text-soft)' }}>{apt.date}</div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: 2 }}>{apt.time}</div>
                        </td>
                        <td style={{ padding: '16px 20px' }}>
                          <span className={`badge ${apt.status?.toLowerCase()}`} style={{ textTransform: 'uppercase', letterSpacing: '0.04em', fontSize: '0.72rem', fontWeight: 800 }}>
                            {apt.status}
                          </span>
                        </td>
                        <td style={{ padding: '16px 20px' }}>
                          {renderActions(apt)}
                        </td>
                      </tr>
                    ))}
                    {appointments.length === 0 && (
                      <tr>
                        <td colSpan="5" style={{ padding: '40px 20px', textAlign: 'center', color: 'var(--muted)', fontStyle: 'italic' }}>
                          No care bookings recorded yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </>
        )}

        {/* Tab 2: Patients */}
        {activeTab === 'Patients' && (
          <GlassCard style={{ padding: 0, borderRadius: 20, border: '1px solid var(--line)', overflow: 'hidden' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px', borderBottom: '1px solid var(--line)', flexWrap: 'wrap', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <HiUserGroup style={{ fontSize: '1.25rem', color: 'var(--primary)' }} />
                <h2 style={{ fontSize: '1.1rem', fontWeight: 800, margin: 0, color: 'var(--text-soft)' }}>Registered Portal Patients</h2>
              </div>
              <input 
                type="text" 
                placeholder="Search patient name or email" 
                value={patientSearch}
                onChange={(e) => setPatientSearch(e.target.value)}
                style={{ padding: '10px 18px', borderRadius: '10px', border: '1px solid var(--line)', fontSize: '0.88rem', minWidth: '260px', outline: 'none' }}
              />
            </div>
            
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '600px' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--line)', textAlign: 'left', background: '#f8fafc' }}>
                    <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>Patient Name</th>
                    <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>Email</th>
                    <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase', textAlign: 'center' }}>Visits</th>
                  </tr>
                </thead>
                <tbody>
                  {patientsList.map((p) => {
                    const patientApts = appointments.filter(a => a.patientEmail?.toLowerCase() === p.email?.toLowerCase())
                    return (
                      <tr key={p.email} style={{ borderBottom: '1px solid var(--line)' }} className="table-row">
                        <td style={{ padding: '16px 20px', fontWeight: 700, color: 'var(--text-soft)' }}>{p.name}</td>
                        <td style={{ padding: '16px 20px', color: 'var(--muted)' }}>{p.email}</td>
                        <td style={{ padding: '16px 20px', textAlign: 'center', fontWeight: 800, color: 'var(--primary)' }}>{patientApts.length}</td>
                      </tr>
                    )
                  })}
                  {patientsList.length === 0 && (
                    <tr>
                      <td colSpan="3" style={{ padding: '40px 20px', textAlign: 'center', color: 'var(--muted)', fontStyle: 'italic' }}>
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
              <h2 style={{ fontSize: '1.1rem', fontWeight: 800, margin: 0, color: 'var(--text-soft)' }}>Specialists Registry Directory</h2>
              <span style={{ fontSize: '0.85rem', color: 'var(--muted)', fontWeight: 600 }}>Total active specialists: {doctors.length}</span>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
              {doctors.map((doc) => (
                <GlassCard key={doc.id} style={{ display: 'flex', flexDirection: 'column', padding: 24, gap: 16, borderRadius: 20, border: '1px solid var(--line)' }}>
                  <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                    <img 
                      src={doc.image || 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400'} 
                      alt={doc.name} 
                      style={{ width: '72px', height: '72px', objectFit: 'cover', borderRadius: '50%', border: '2px solid var(--primary-mid)' }}
                    />
                    <div>
                      <span className="eyebrow" style={{ fontSize: '0.7rem' }}>{doc.specialty}</span>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 800, margin: '4px 0 2px', color: 'var(--text-soft)' }}>{doc.name}</h3>
                      <span style={{ fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 500 }}>{doc.qualifications || 'MBBS'}</span>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 14px', background: 'var(--bg)', borderRadius: 12, fontSize: '0.84rem' }}>
                    <div>
                      <div style={{ color: 'var(--muted)', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase' }}>Experience</div>
                      <div style={{ fontWeight: 700, color: 'var(--text-soft)', marginTop: 2 }}>{doc.experience}</div>
                    </div>
                    <div>
                      <div style={{ color: 'var(--muted)', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase' }}>Consultation Fee</div>
                      <div style={{ fontWeight: 700, color: 'var(--primary-deep)', marginTop: 2 }}>₹{(doc.consultationFee || 2000).toLocaleString('en-IN')}</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--line)', paddingTop: 14 }}>
                    <span style={{ color: '#f59e0b', fontSize: '0.85rem', fontWeight: 700 }}>★ {doc.rating || 4.8} Rating</span>
                    
                    {/* Management actions */}
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button
                        onClick={() => handleEditDoctor(doc)}
                        title="Edit Doctor"
                        style={{
                          border: '1px solid var(--line)', background: 'white', padding: '6px 10px',
                          borderRadius: 8, cursor: 'pointer', display: 'flex', alignItems: 'center',
                          color: 'var(--text-soft)', transition: 'all 0.2s'
                        }}
                        onMouseOver={e => e.currentTarget.style.background = 'var(--bg)'}
                        onMouseOut={e => e.currentTarget.style.background = 'white'}
                      >
                        <HiOutlinePencilAlt style={{ fontSize: '1.05rem' }} />
                      </button>
                      <button
                        onClick={() => handleDeleteDoctor(doc.id)}
                        title="Remove Doctor"
                        style={{
                          border: '1px solid rgba(239, 68, 68, 0.2)', background: 'rgba(239, 68, 68, 0.05)',
                          padding: '6px 10px', borderRadius: 8, cursor: 'pointer', display: 'flex',
                          alignItems: 'center', color: '#ef4444', transition: 'all 0.2s'
                        }}
                        onMouseOver={e => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.12)'}
                        onMouseOut={e => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.05)'}
                      >
                        <HiOutlineTrash style={{ fontSize: '1.05rem' }} />
                      </button>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Appointments */}
        {activeTab === 'Appointments' && (
          <GlassCard style={{ padding: 0, borderRadius: 20, border: '1px solid var(--line)', overflow: 'hidden' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px', borderBottom: '1px solid var(--line)', flexWrap: 'wrap', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <HiCalendar style={{ fontSize: '1.25rem', color: 'var(--primary)' }} />
                <h2 style={{ fontSize: '1.1rem', fontWeight: 800, margin: 0, color: 'var(--text-soft)' }}>Manage Appointments</h2>
              </div>
              
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <select 
                  value={aptFilterStatus} 
                  onChange={(e) => setAptFilterStatus(e.target.value)}
                  style={{ padding: '10px 14px', borderRadius: '10px', border: '1px solid var(--line)', fontSize: '0.88rem', outline: 'none', background: 'white' }}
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
                  style={{ padding: '10px 18px', borderRadius: '10px', border: '1px solid var(--line)', fontSize: '0.88rem', minWidth: '260px', outline: 'none' }}
                />
              </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '700px' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--line)', textAlign: 'left', background: '#f8fafc' }}>
                    <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>Patient</th>
                    <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>Doctor</th>
                    <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>Department</th>
                    <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>Scheduled Date</th>
                    <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>Slot</th>
                    <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>Status</th>
                    <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAppointments.map((apt) => (
                    <tr key={apt.id} style={{ borderBottom: '1px solid var(--line)' }} className="table-row">
                      <td style={{ padding: '16px 20px' }}>
                        <div style={{ fontWeight: 700, color: 'var(--text-soft)' }}>{apt.patientName}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: 2 }}>{apt.patientEmail}</div>
                      </td>
                      <td style={{ padding: '16px 20px', fontWeight: 700, color: 'var(--text-soft)' }}>{apt.doctorName}</td>
                      <td style={{ padding: '16px 20px', color: 'var(--primary)', fontWeight: 600 }}>{apt.department}</td>
                      <td style={{ padding: '16px 20px', color: 'var(--text-soft)', fontWeight: 500 }}>{apt.date}</td>
                      <td style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 500 }}>{apt.time}</td>
                      <td style={{ padding: '16px 20px' }}>
                        <span className={`badge ${apt.status?.toLowerCase()}`} style={{ textTransform: 'uppercase', letterSpacing: '0.04em', fontSize: '0.72rem', fontWeight: 800 }}>
                          {apt.status}
                        </span>
                      </td>
                      <td style={{ padding: '16px 20px' }}>
                        {renderActions(apt)}
                      </td>
                    </tr>
                  ))}
                  {filteredAppointments.length === 0 && (
                    <tr>
                      <td colSpan="7" style={{ padding: '40px 20px', textAlign: 'center', color: 'var(--muted)', fontStyle: 'italic' }}>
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
            <div className="premium-kpi-grid">
              <div className="premium-kpi-card" style={{ borderLeft: '3px solid var(--primary)' }}>
                <p className="premium-kpi-title" style={{ color: 'var(--primary)' }}>Estimated Billing</p>
                <h3 className="premium-kpi-value">₹{(appointments.filter(a => a.status !== 'CANCELLED').length * 3499).toLocaleString('en-IN')}</h3>
                <p className="premium-kpi-detail">Calculated active booking ledger</p>
              </div>
            </div>

            <GlassCard style={{ padding: 0, borderRadius: 20, border: '1px solid var(--line)', overflow: 'hidden' }}>
              <div style={{ padding: '22px 24px', borderBottom: '1px solid var(--line)', display: 'flex', alignItems: 'center', gap: 10 }}>
                <HiCurrencyRupee style={{ fontSize: '1.25rem', color: 'var(--primary)' }} />
                <h2 style={{ fontSize: '1.1rem', fontWeight: 800, margin: 0, color: 'var(--text-soft)' }}>Invoices Ledger</h2>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '600px' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--line)', textAlign: 'left', background: '#f8fafc' }}>
                      <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>Invoice ID</th>
                      <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>Patient Name</th>
                      <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>Consultant</th>
                      <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>Date Booked</th>
                      <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>Total Fee</th>
                      <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.filter(a => a.status !== 'CANCELLED').map((apt) => (
                      <tr key={apt.id} style={{ borderBottom: '1px solid var(--line)' }} className="table-row">
                        <td style={{ padding: '16px 20px', fontFamily: 'monospace', fontWeight: '700', color: 'var(--primary-deep)' }}>INV-{String(apt.id).split('-')[1] || apt.id}</td>
                        <td style={{ padding: '16px 20px', fontWeight: 700, color: 'var(--text-soft)' }}>{apt.patientName}</td>
                        <td style={{ padding: '16px 20px', color: 'var(--text-soft)' }}>{apt.doctorName}</td>
                        <td style={{ padding: '16px 20px', color: 'var(--muted)' }}>{apt.date}</td>
                        <td style={{ padding: '16px 20px', fontWeight: '800', color: 'var(--text-soft)' }}>₹3,499.00</td>
                        <td style={{ padding: '16px 20px' }}>
                          <span className={`badge ${['COMPLETED','Completed'].includes(apt.status) ? 'completed' : 'confirmed'}`}>
                            {['COMPLETED','Completed'].includes(apt.status) ? 'Paid' : 'Unpaid'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </>
        )}

        {/* Tab 6: Payments Transactions (NEW) */}
        {activeTab === 'Payments' && (
          <>
            {/* Payments KPIs */}
            <div className="premium-kpi-grid">
              <div className="premium-kpi-card" style={{ borderLeft: '3px solid var(--primary)' }}>
                <p className="premium-kpi-title" style={{ color: 'var(--primary)' }}>Realized Revenue</p>
                <h3 className="premium-kpi-value" style={{ color: 'var(--primary)' }}>₹{totalRevenueVal.toLocaleString('en-IN')}</h3>
                <p className="premium-kpi-detail">Successful gateway + Cash bookings</p>
              </div>
              <div className="premium-kpi-card">
                <p className="premium-kpi-title">Success payments</p>
                <h3 className="premium-kpi-value" style={{ color: '#10b981' }}>{successTxCount}</h3>
                <p className="premium-kpi-detail">Completed transactions</p>
              </div>
              <div className="premium-kpi-card">
                <p className="premium-kpi-title">Failed transactions</p>
                <h3 className="premium-kpi-value" style={{ color: '#ef4444' }}>{failedTxCount}</h3>
                <p className="premium-kpi-detail">Declined by gateway/user</p>
              </div>
              <div className="premium-kpi-card">
                <p className="premium-kpi-title">Refunded Amount</p>
                <h3 className="premium-kpi-value" style={{ color: '#3b82f6' }}>₹{refundedAmt.toLocaleString('en-IN')}</h3>
                <p className="premium-kpi-detail">From cancelled appointments</p>
              </div>
            </div>

            {/* Toolbar Filters */}
            <GlassCard style={{ padding: '20px 24px', borderRadius: 16, border: '1px solid var(--line)' }}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap', flex: 1 }}>
                  {/* Search bar */}
                  <div style={{ position: 'relative', minWidth: '260px', flex: 1 }}>
                    <HiSearch style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
                    <input 
                      type="text" 
                      placeholder="Search patient, email, transaction ID..."
                      value={paymentSearch}
                      onChange={e => setPaymentSearch(e.target.value)}
                      style={{ padding: '10px 14px 10px 36px', borderRadius: 10, border: '1px solid var(--line)', outline: 'none', width: '100%', fontSize: '0.88rem' }}
                    />
                  </div>

                  {/* Status filter */}
                  <select
                    value={paymentFilterStatus}
                    onChange={e => setPaymentFilterStatus(e.target.value)}
                    style={{ padding: '10px 14px', borderRadius: 10, border: '1px solid var(--line)', outline: 'none', background: 'white', fontSize: '0.88rem' }}
                  >
                    <option value="All">All Statuses</option>
                    <option value="SUCCESS">SUCCESS / CASH</option>
                    <option value="PENDING">PENDING</option>
                    <option value="FAILED">FAILED</option>
                    <option value="REFUNDED">REFUNDED</option>
                  </select>

                  {/* Date filter */}
                  <input 
                    type="date"
                    value={paymentFilterDate}
                    onChange={e => setPaymentFilterDate(e.target.value)}
                    style={{ padding: '9px 14px', borderRadius: 10, border: '1px solid var(--line)', outline: 'none', fontSize: '0.88rem' }}
                  />
                  {paymentFilterDate && (
                    <button 
                      onClick={() => setPaymentFilterDate('')}
                      style={{ background: 'none', border: 'none', color: '#ef4444', fontSize: '0.82rem', fontWeight: 700, cursor: 'pointer' }}
                    >
                      Clear Date
                    </button>
                  )}
                </div>

                {/* Sort control */}
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--muted)' }}>Sort:</span>
                  <button 
                    onClick={() => { setPaymentSortField('date'); setPaymentSortOrder(prev => prev === 'asc' ? 'desc' : 'asc'); }}
                    style={{ 
                      padding: '8px 12px', borderRadius: 8, border: '1px solid var(--line)', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer',
                      background: paymentSortField === 'date' ? 'rgba(2, 132, 199, 0.08)' : 'white',
                      borderColor: paymentSortField === 'date' ? 'var(--primary)' : 'var(--line)',
                      color: paymentSortField === 'date' ? 'var(--primary-deep)' : 'var(--text-soft)'
                    }}
                  >
                    Date {paymentSortField === 'date' && (paymentSortOrder === 'asc' ? '↑' : '↓')}
                  </button>
                  <button 
                    onClick={() => { setPaymentSortField('amount'); setPaymentSortOrder(prev => prev === 'asc' ? 'desc' : 'asc'); }}
                    style={{ 
                      padding: '8px 12px', borderRadius: 8, border: '1px solid var(--line)', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer',
                      background: paymentSortField === 'amount' ? 'rgba(2, 132, 199, 0.08)' : 'white',
                      borderColor: paymentSortField === 'amount' ? 'var(--primary)' : 'var(--line)',
                      color: paymentSortField === 'amount' ? 'var(--primary-deep)' : 'var(--text-soft)'
                    }}
                  >
                    Amount {paymentSortField === 'amount' && (paymentSortOrder === 'asc' ? '↑' : '↓')}
                  </button>
                </div>
              </div>
            </GlassCard>

            {/* Transactions Table */}
            <GlassCard style={{ padding: 0, borderRadius: 20, border: '1px solid var(--line)', overflow: 'hidden' }}>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '950px' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--line)', textAlign: 'left', background: '#f8fafc' }}>
                      <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>Transaction ID</th>
                      <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>Patient</th>
                      <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>Appt ID</th>
                      <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>Clinician</th>
                      <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>Amount</th>
                      <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>Method</th>
                      <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>Razorpay ID</th>
                      <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>Date</th>
                      <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>Status</th>
                      <th style={{ padding: '16px 20px', color: 'var(--muted)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase', textAlign: 'center' }}>Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTransactions.map((tx) => (
                      <tr 
                        key={tx.transactionId} 
                        style={{ borderBottom: '1px solid var(--line)' }} 
                        className="interactive-row"
                        onClick={() => setSelectedTransaction(tx)}
                      >
                        <td style={{ padding: '16px 20px', fontWeight: 700, color: 'var(--primary-deep)', fontFamily: 'monospace' }}>
                          #{tx.transactionId}
                        </td>
                        <td style={{ padding: '16px 20px' }}>
                          <div style={{ fontWeight: 700, color: 'var(--text-soft)' }}>{tx.patientName}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{tx.patientEmail}</div>
                        </td>
                        <td style={{ padding: '16px 20px', fontWeight: 600 }}>
                          #{tx.appointmentId}
                        </td>
                        <td style={{ padding: '16px 20px', fontWeight: 700, color: 'var(--text-soft)' }}>
                          {tx.doctorName}
                        </td>
                        <td style={{ padding: '16px 20px', fontWeight: 800, color: 'var(--text-soft)' }}>
                          ₹{tx.amount.toLocaleString('en-IN')}
                        </td>
                        <td style={{ padding: '16px 20px', fontWeight: 600, color: 'var(--muted)' }}>
                          {tx.paymentMethod}
                        </td>
                        <td style={{ padding: '16px 20px', fontSize: '0.85rem', color: 'var(--muted)', fontFamily: 'monospace' }}>
                          {tx.razorpayPaymentId}
                        </td>
                        <td style={{ padding: '16px 20px', color: 'var(--muted)', fontSize: '0.82rem', fontWeight: 600 }}>
                          {tx.transactionDate ? new Date(tx.transactionDate).toLocaleString('en-IN') : '—'}
                        </td>
                        <td style={{ padding: '16px 20px' }}>
                          <span className={`premium-badge ${tx.paymentStatus?.toLowerCase()}`}>
                            {tx.paymentStatus}
                          </span>
                        </td>
                        <td style={{ padding: '16px 20px', textAlign: 'center' }} onClick={e => e.stopPropagation()}>
                          <button 
                            onClick={() => setSelectedTransaction(tx)}
                            style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4, margin: '0 auto' }}
                          >
                            Receipt <HiChevronRight />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {filteredTransactions.length === 0 && (
                      <tr>
                        <td colSpan="10" style={{ padding: '48px 20px', textAlign: 'center', color: 'var(--muted)', fontStyle: 'italic' }}>
                          No transactions found matching the selected filters.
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

      {/* Transaction Details Modal */}
      {selectedTransaction && (
        <div className="modal-receipt-backdrop" onClick={() => setSelectedTransaction(null)}>
          <div className="modal-receipt-container" onClick={e => e.stopPropagation()}>
            <div style={{ background: 'var(--gradient)', padding: '24px 32px', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <FaReceipt style={{ fontSize: '1.4rem' }} />
                <h3 style={{ margin: 0, color: 'white', fontWeight: 800, fontSize: '1.15rem' }}>Transaction Details</h3>
              </div>
              <button 
                onClick={() => setSelectedTransaction(null)}
                style={{ background: 'none', border: 'none', color: 'white', fontSize: '1.3rem', cursor: 'pointer', fontWeight: 500 }}
              >
                ✕
              </button>
            </div>
            <div className="modal-receipt-body">
              <div style={{ textAlign: 'center', marginBottom: 24 }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Consultation Amount</div>
                <h2 style={{ fontSize: '2.2rem', fontWeight: 800, margin: '6px 0 8px', color: 'var(--text-soft)' }}>
                  ₹{selectedTransaction.amount.toLocaleString('en-IN')}
                </h2>
                <span className={`premium-badge ${selectedTransaction.paymentStatus?.toLowerCase()}`}>
                  {selectedTransaction.paymentStatus}
                </span>
              </div>

              <div style={{ background: '#f8fafc', padding: 20, borderRadius: 16, border: '1px solid var(--line)', display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="receipt-entry"><span>Transaction ID</span><strong>#{selectedTransaction.transactionId}</strong></div>
                <div className="receipt-entry"><span>Patient Name</span><strong>{selectedTransaction.patientName}</strong></div>
                <div className="receipt-entry"><span>Patient Email</span><strong>{selectedTransaction.patientEmail}</strong></div>
                <div className="receipt-entry"><span>Appointment ID</span><strong>#{selectedTransaction.appointmentId}</strong></div>
                <div className="receipt-entry"><span>Specialist</span><strong>{selectedTransaction.doctorName}</strong></div>
                <div className="receipt-entry"><span>Method Used</span><strong>{selectedTransaction.paymentMethod}</strong></div>
                <div className="receipt-entry"><span>Gateway Payment ID</span><strong>{selectedTransaction.razorpayPaymentId}</strong></div>
                <div className="receipt-entry"><span>Timestamp</span><strong>{selectedTransaction.transactionDate ? new Date(selectedTransaction.transactionDate).toLocaleString('en-IN') : '—'}</strong></div>
              </div>

              <button 
                onClick={() => setSelectedTransaction(null)}
                style={{
                  width: '100%', padding: 14, borderRadius: 12, border: 'none', background: 'var(--gradient)',
                  color: 'white', fontWeight: 700, cursor: 'pointer', marginTop: 24, boxShadow: '0 4px 12px rgba(2, 132, 199, 0.2)',
                  transition: 'opacity 0.2s'
                }}
                onMouseOver={e => e.currentTarget.style.opacity = 0.9}
                onMouseOut={e => e.currentTarget.style.opacity = 1}
              >
                Close Receipt
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CRUD MODAL */}
      <DoctorCrudModal 
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setEditingDoctor(null); }}
        onSave={handleSaveDoctor}
        doctor={editingDoctor}
      />
    </section>
  )
}
