import { Routes, Route } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import Home from '../pages/Home'
import Doctors from '../pages/Doctors'
import DoctorProfile from '../pages/DoctorProfile'
import Booking from '../pages/Booking'
import MyAppointments from '../pages/MyAppointments'
import AdminDashboard from '../pages/AdminDashboard'
import LoginRegister from '../pages/LoginRegister'
import Contact from '../pages/Contact'
import AboutHospital from '../pages/AboutHospital'
import UserProfile from '../pages/UserProfile'
import AdminLogin from '../pages/AdminLogin'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/doctor/:id" element={<DoctorProfile />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/appointments" element={<MyAppointments />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/login" element={<LoginRegister />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<AboutHospital />} />
      </Route>
    </Routes>
  )
}
