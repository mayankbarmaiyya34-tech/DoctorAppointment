
import AppRoutes from './routes/AppRoutes'
import { HealthcareProvider } from './context/HealthcareContext'

function App() {
  return (
    <HealthcareProvider>
      <AppRoutes />
    </HealthcareProvider>
    
  )
}

export default App

