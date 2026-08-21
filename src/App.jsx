
import AppRoutes from './routes/AppRoutes'
import { HealthcareProvider } from './context/HealthcareContext'
import { GoogleOAuthProvider } from '@react-oauth/google'

function App() {
  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  return (
    <GoogleOAuthProvider clientId={googleClientId}>
      <HealthcareProvider>
        <AppRoutes />
      </HealthcareProvider>
    </GoogleOAuthProvider>
  )
}

export default App

