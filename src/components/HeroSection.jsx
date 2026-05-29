import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { doctors } from '../data/healthcareData'

const hospitalImage = 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=2200&q=85'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
}

export default function HeroSection() {
  return (
    <section
      className="relative isolate -mt-24 min-h-screen overflow-hidden bg-cover bg-center px-4 pb-12 pt-36 text-white sm:px-6 lg:px-8"
      style={{
        backgroundImage: `linear-gradient(rgba(10,20,30,0.45), rgba(10,20,30,0.25)), url(${hospitalImage})`,
      }}
    >
      <div className="absolute left-[-10rem] top-24 h-80 w-80 rounded-full bg-healthcare-primary/30 blur-3xl" />
      <div className="absolute bottom-16 right-[-8rem] h-96 w-96 rounded-full bg-healthcare-secondary/25 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(121,215,227,0.18),transparent_34rem)]" />

      <motion.div
        className="relative z-10 mx-auto grid min-h-[calc(100vh-12rem)] w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.02fr_0.78fr]"
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.12 }}
      >
        <div className="max-w-3xl text-center lg:text-left">
          <motion.span
            variants={fadeUp}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="mb-5 inline-flex rounded-full border border-white/25 bg-white/15 px-5 py-2 font-body text-xs font-extrabold uppercase tracking-[0.18em] text-healthcare-secondary shadow-premium backdrop-blur-xl"
          >
            Luxury medical care
          </motion.span>

          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="font-heading text-[clamp(3.4rem,9vw,7.8rem)] font-black leading-[0.88] tracking-normal text-white drop-shadow-[0_18px_45px_rgba(0,0,0,0.24)]"
          >
            Your Health, Our Priority
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="mx-auto mt-7 max-w-2xl font-body text-lg leading-8 text-white/88 sm:text-xl lg:mx-0"
          >
            Advanced medical care with trusted specialists and modern healthcare technology.
          </motion.p>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="mt-10 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start"
          >
            <motion.div whileHover={{ scale: 1.035, y: -3 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/booking"
                className="inline-flex min-h-14 w-full items-center justify-center rounded-full bg-gradient-to-br from-healthcare-primary to-healthcare-accent px-8 font-body text-sm font-bold tracking-wide text-white shadow-glow transition sm:w-auto"
              >
                Book Appointment
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.035, y: -3 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/doctors"
                className="inline-flex min-h-14 w-full items-center justify-center rounded-full border border-white/35 bg-white/15 px-8 font-body text-sm font-bold tracking-wide text-white shadow-premium backdrop-blur-xl transition hover:bg-white/22 sm:w-auto"
              >
                Explore Doctors
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <motion.aside
          variants={fadeUp}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mx-auto w-full max-w-md animate-floatSoft rounded-3xl border border-white/25 bg-white/[0.15] p-6 shadow-premium backdrop-blur-xl sm:p-7 lg:ml-auto"
          aria-label="Appointment booking"
        >
          <div className="mb-7">
            <span className="font-body text-xs font-extrabold uppercase tracking-[0.16em] text-healthcare-secondary">
              Quick appointment
            </span>
            <h2 className="mt-3 font-heading text-4xl font-extrabold leading-none text-white">
              Book your visit
            </h2>
            <p className="mt-3 font-body text-sm leading-6 text-white/75">
              Choose a specialist and reserve a calm, coordinated care slot.
            </p>
          </div>

          <form className="grid gap-4">
            <label className="grid gap-2 font-body text-sm font-bold text-white/90">
              Department
              <select className="h-14 rounded-2xl border border-white/25 bg-white/20 px-4 text-white outline-none backdrop-blur-xl transition focus:border-healthcare-secondary">
                {[...new Set(doctors.map((doctor) => doctor.specialty))].map((specialty) => (
                  <option className="text-slate-900" key={specialty}>{specialty}</option>
                ))}
              </select>
            </label>

            <label className="grid gap-2 font-body text-sm font-bold text-white/90">
              Doctor
              <select className="h-14 rounded-2xl border border-white/25 bg-white/20 px-4 text-white outline-none backdrop-blur-xl transition focus:border-healthcare-secondary">
                {doctors.slice(0, 4).map((doctor) => (
                  <option className="text-slate-900" key={doctor.id}>{doctor.name}</option>
                ))}
              </select>
            </label>

            <label className="grid gap-2 font-body text-sm font-bold text-white/90">
              Date
              <input
                type="date"
                className="h-14 rounded-2xl border border-white/25 bg-white/20 px-4 text-white outline-none backdrop-blur-xl transition focus:border-healthcare-secondary"
              />
            </label>

            <motion.button
              type="button"
              whileHover={{ scale: 1.025, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="mt-2 h-14 rounded-full bg-gradient-to-br from-healthcare-primary to-healthcare-accent font-body text-sm font-extrabold tracking-wide text-white shadow-glow transition"
            >
              Book Now
            </motion.button>
          </form>
        </motion.aside>
      </motion.div>
    </section>
  )
}
