import { useMemo, useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import DoctorCard from '../components/DoctorCard'
import { useHealthcare } from '../context/HealthcareContext'

// Specialty accent colours
const PILL_COLORS = {
  All:             { bg: '#e0f2fe', border: '#38bdf8', text: '#0369a1', dot: '#0ea5e9' },
  Cardiology:      { bg: '#fce7f3', border: '#f472b6', text: '#9d174d', dot: '#ec4899' },
  Neurology:       { bg: '#ede9fe', border: '#a78bfa', text: '#5b21b6', dot: '#8b5cf6' },
  Pediatrics:      { bg: '#d1fae5', border: '#34d399', text: '#065f46', dot: '#10b981' },
  Dermatology:     { bg: '#fef3c7', border: '#fbbf24', text: '#92400e', dot: '#f59e0b' },
  Orthopedics:     { bg: '#ffedd5', border: '#fb923c', text: '#9a3412', dot: '#f97316' },
  'General Medicine': { bg: '#e0f2fe', border: '#38bdf8', text: '#0369a1', dot: '#0ea5e9' },
}

const getColor = (s) => PILL_COLORS[s] || PILL_COLORS['All']

// ── animation variants ────────────────────────────────────────────────────────
const pageVariants = {
  header: {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  },
  searchBar: {
    hidden: { opacity: 0, y: 24, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.12 } },
  },
  grid: {
    hidden: {},
    visible: { transition: { staggerChildren: 0.07 } },
  },
  card: {
    hidden: { opacity: 0, y: 28, scale: 0.96 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
    exit:   { opacity: 0, scale: 0.94, y: -10, transition: { duration: 0.25 } },
  },
}

// ── Animated stat counter ─────────────────────────────────────────────────────
function CountBadge({ count, accent }) {
  return (
    <motion.span
      key={count}
      className="ds-result-pill"
      style={{ background: accent.bg, borderColor: accent.border, color: accent.text }}
      initial={{ opacity: 0, scale: 0.6, y: -6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: 6 }}
      transition={{ type: 'spring', stiffness: 420, damping: 26 }}
    >
      {count} found
    </motion.span>
  )
}

export default function Doctors() {
  const { doctors } = useHealthcare()
  const [query, setQuery]       = useState('')
  const [specialty, setSpecialty] = useState('All')
  const [focused, setFocused]   = useState(false)
  const inputRef  = useRef(null)
  const gridRef   = useRef(null)
  const gridInView = useInView(gridRef, { once: false, margin: '-60px' })

  const specialties = useMemo(() => ['All', ...new Set(doctors.map((d) => d.specialty))], [doctors])

  const filtered = useMemo(() =>
    doctors.filter((d) => {
      const text = `${d.name} ${d.specialty}`.toLowerCase()
      return text.includes(query.toLowerCase()) &&
        (specialty === 'All' || d.specialty === specialty)
    }), [query, specialty, doctors])

  const accent = getColor(specialty)
  const clearAll = () => { setQuery(''); setSpecialty('All') }

  return (
    <section className="section page-top">

      {/* ── Page Header ─────────────────────────────────────────────────── */}
      <motion.div
        className="section-head ds-page-head"
        variants={pageVariants.header}
        initial="hidden"
        animate="visible"
      >
        <motion.span
          className="eyebrow"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
        >
          Find care
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          Our Specialist Doctors
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18 }}
          style={{ maxWidth: '480px' }}
        >
          Browse our team of certified specialists and book your visit in minutes.
          Filter by department or search by name.
        </motion.p>


      </motion.div>

      {/* ── Premium Search Bar ──────────────────────────────────────────── */}
      <motion.div
        className={`ds-search-wrap ${focused ? 'focused' : ''}`}
        variants={pageVariants.searchBar}
        initial="hidden"
        animate="visible"
        style={{ '--accent-color': accent.border, '--accent-bg': accent.bg }}
      >
        {/* Search row */}
        <div className="ds-search-input-row">
          <motion.span
            className="ds-search-icon"
            animate={{ color: focused ? accent.border : 'var(--muted)', scale: focused ? 1.15 : 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </motion.span>

          <input
            ref={inputRef}
            className="ds-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Search by doctor name or specialty…"
            aria-label="Search doctors"
          />

          <AnimatePresence mode="wait">
            {(query || specialty !== 'All') && (
              <CountBadge key={filtered.length} count={filtered.length} accent={accent} />
            )}
          </AnimatePresence>

          <AnimatePresence>
            {query && (
              <motion.button
                className="ds-clear-btn"
                onClick={() => { setQuery(''); inputRef.current?.focus() }}
                aria-label="Clear search"
                initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.5, rotate: 90 }}
                transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                whileHover={{ scale: 1.15, backgroundColor: '#fee2e2', color: '#dc2626' }}
                whileTap={{ scale: 0.9 }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Animated accent line */}
        <div className="ds-search-divider">
          <motion.div
            className="ds-search-divider-fill"
            animate={{ scaleX: focused ? 1 : 0, backgroundColor: accent.border }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        {/* Specialty pills */}
        <div className="ds-specialty-pills" role="group" aria-label="Filter by specialty">
          {specialties.map((s, i) => {
            const c = getColor(s)
            const isActive = specialty === s
            return (
              <motion.button
                key={s}
                className={`ds-pill ${isActive ? 'active' : ''}`}
                onClick={() => setSpecialty(s)}
                aria-pressed={isActive}
                style={isActive ? { background: c.bg, borderColor: c.border, color: c.text } : {}}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18 + i * 0.05, duration: 0.3 }}
                whileHover={{ scale: 1.06, y: -2 }}
                whileTap={{ scale: 0.94 }}
              >
                <motion.span
                  className="ds-pill-dot"
                  style={{ background: c.dot }}
                  animate={{ scale: isActive ? [1, 1.5, 1] : 1 }}
                  transition={{ duration: 0.35 }}
                />
                {s}
                {isActive && (
                  <motion.span
                    className="ds-pill-check"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                  >
                    ✓
                  </motion.span>
                )}
              </motion.button>
            )
          })}
        </div>
      </motion.div>

      {/* ── Results info ──────────────────────────────────────────────────── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`info-${filtered.length}-${specialty}-${query}`}
          className="ds-results-info"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.25 }}
        >
          <span>
            Showing{' '}
            <motion.strong
              key={filtered.length}
              style={{ color: accent.text || 'var(--primary)' }}
              initial={{ scale: 1.4 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 22 }}
            >
              {filtered.length}
            </motion.strong>{' '}
            specialist{filtered.length !== 1 ? 's' : ''}
            {specialty !== 'All' && (
              <> in <span style={{ color: accent.text, fontWeight: 700 }}>{specialty}</span></>
            )}
            {query && (
              <> for "<span style={{ color: 'var(--text)', fontWeight: 600 }}>{query}</span>"</>
            )}
          </span>
          <AnimatePresence>
            {(query || specialty !== 'All') && (
              <motion.button
                className="ds-reset-btn"
                onClick={clearAll}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.2 }}
              >
                ✕ Reset filters
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>

      {/* ── Doctor Cards Grid ─────────────────────────────────────────────── */}
      <div ref={gridRef}>
        <AnimatePresence mode="wait">
          {filtered.length > 0 ? (
            <motion.div
              key={`grid-${specialty}-${query}`}
              className="grid three"
              variants={pageVariants.grid}
              initial="hidden"
              animate={gridInView ? 'visible' : 'hidden'}
            >
              {filtered.map((doctor, i) => (
                <motion.div
                  key={doctor.id}
                  variants={pageVariants.card}
                  layout
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                >
                  <DoctorCard doctor={doctor} index={i} accentColor={accent.border} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              className="ds-empty"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.div
                className="ds-empty-icon"
                animate={{ rotate: [0, -10, 10, -6, 6, 0] }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                🔍
              </motion.div>
              <h3>No doctors found</h3>
              <p>Try adjusting your search or selecting a different department.</p>
              <motion.button
                className="ds-reset-btn"
                style={{ marginTop: '20px' }}
                onClick={clearAll}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                ✕ Clear all filters
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
