// ── Local doctor images (from /image folder) ──────────────────────────────────
import doctorImg  from '../../image/doctor.jpg'   // male, white coat, glasses
import doctor1Img from '../../image/doctor1.jpg'  // young male, white coat
import doctor2Img from '../../image/doctor2.jpg'  // male, scrubs, OR corridor
import doctor3Img from '../../image/doctor3.jpg'  // female, white coat, clinic
import doctor4Img from '../../image/doctor4.jpg'  // female, teal scrubs, OR
import leilaImg from '../../image/leila_hassan.png'

export const doctors = [
  {
    id: 'maya-chen',
    name: 'Dr. Maya Chen',
    specialty: 'Cardiology',
    rating: 4.9,
    experience: '14 years',
    image: doctor3Img,
    about: 'Board-certified cardiologist focused on preventive heart care, advanced diagnostics, and long-term cardiac wellness.',
    availability: ['Mon 09:00 AM', 'Wed 02:00 PM', 'Fri 11:30 AM'],
  },
  {
    id: 'aarav-mehta',
    name: 'Dr. Aarav Mehta',
    specialty: 'Neurology',
    rating: 4.8,
    experience: '12 years',
    image: doctorImg,
    about: 'Neurologist specializing in migraine care, movement disorders, stroke recovery, and precision treatment planning.',
    availability: ['Tue 10:30 AM', 'Thu 04:00 PM', 'Sat 09:30 AM'],
  },
  {
    id: 'sofia-rivera',
    name: 'Dr. Sofia Rivera',
    specialty: 'Pediatrics',
    rating: 4.9,
    experience: '10 years',
    image: doctor4Img,
    about: 'Pediatrician known for family-centered care, newborn wellness, immunization planning, and adolescent health.',
    availability: ['Mon 01:00 PM', 'Tue 03:30 PM', 'Fri 10:00 AM'],
  },
  {
    id: 'elena-kapoor',
    name: 'Dr. Elena Kapoor',
    specialty: 'Dermatology',
    rating: 4.7,
    experience: '9 years',
    image: doctor2Img,
    about: 'Dermatology consultant for clinical skin health, cosmetic dermatology, allergy care, and laser therapies.',
    availability: ['Wed 12:00 PM', 'Thu 11:00 AM', 'Sat 02:30 PM'],
  },
  {
    id: 'noah-williams',
    name: 'Dr. Noah Williams',
    specialty: 'Orthopedics',
    rating: 4.8,
    experience: '16 years',
    image: doctor1Img,
    about: 'Orthopedic surgeon helping patients recover mobility through sports medicine, joint care, and rehab programs.',
    availability: ['Mon 04:00 PM', 'Thu 09:00 AM', 'Fri 03:00 PM'],
  },
  {
    id: 'leila-hassan',
    name: 'Dr. Leila Hassan',
    specialty: 'General Medicine',
    rating: 4.9,
    experience: '11 years',
    image: leilaImg,
    about: 'Primary care physician focused on annual wellness, chronic care, preventive screenings, and lifestyle medicine.',
    availability: ['Tue 09:00 AM', 'Wed 05:00 PM', 'Sat 11:00 AM'],
  },
]

export const services = [
  ['Heart Care', 'Preventive screening, ECG, echo, and cardiac rehabilitation.'],
  ['Pediatric Clinic', 'Complete family care from newborn checks to teen wellness.'],
  ['Diagnostics', 'Premium lab, imaging, and same-day digital reports.'],
  ['Virtual Care', 'Secure video consults and follow-up care from home.'],
]

export const testimonials = [
  ['Priya S.', 'The experience felt calm, clear, and premium from booking through follow-up.'],
  ['Michael R.', 'Beautiful digital flow, kind staff, and doctors who explain everything simply.'],
  ['Anika D.', 'The dashboard makes appointments and prescriptions effortless to track.'],
]

export const appointments = [
  ['Dr. Maya Chen', 'Cardiology', 'June 04, 2026', '10:30 AM', 'Confirmed'],
  ['Dr. Sofia Rivera', 'Pediatrics', 'May 12, 2026', '02:00 PM', 'Completed'],
  ['Dr. Noah Williams', 'Orthopedics', 'April 28, 2026', '11:15 AM', 'Completed'],
]
