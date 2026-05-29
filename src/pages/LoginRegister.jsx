import AnimatedButton from '../components/AnimatedButton'
import GlassCard from '../components/GlassCard'

export default function LoginRegister() {
  return (
    <section className="auth-page page-top">
      <div>
        <span className="eyebrow">Member portal</span>
        <h1>Welcome back to calmer care.</h1>
        <p>Access appointments, care plans, payments, and clinician messages in one secure portal.</p>
      </div>
      <GlassCard className="form-card auth-card">
        <label>Email<input type="email" placeholder="you@example.com" /></label>
        <label>Password<input type="password" placeholder="Password" /></label>
        <AnimatedButton>Login</AnimatedButton>
        <p>New patient? Create your account in seconds.</p>
      </GlassCard>
    </section>
  )
}
