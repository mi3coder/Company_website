import Home from './pages/Home'
import AdminDashboard from './pages/AdminDashboard'
import { ThemeProvider } from './context/ThemeContext'

export default function App() { return <ThemeProvider>{window.location.pathname === '/admin' ? <AdminDashboard /> : <Home />}</ThemeProvider> }
