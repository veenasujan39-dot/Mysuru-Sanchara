import { useState, useEffect } from 'react'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from './firebase'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StatusStrip from './components/StatusStrip'
import TrafficMap from './components/TrafficMap'
import Planner from './components/Planner'
import PeakHours from './components/Peakhours'
import Safety from './components/Safety'
import Report from './components/Report'
import Dashboard from './components/Dashboard'
import Team from './components/Team'
import Login from './components/Login'

export default function App() {
  const [user, setUser] = useState(null)
  const [role, setRole] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    onAuthStateChanged(auth, (u) => {
      setUser(u)
      setLoading(false)
    })
  }, [])

  if (loading) return (
    <div style={{ background: '#0a0f1e', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ color: '#f97316', fontSize: '20px', fontWeight: 700 }}>Loading...</p>
    </div>
  )

  if (!user) return <Login onLogin={(selectedRole) => { setUser(auth.currentUser); setRole(selectedRole) }} />

  return (
    <div style={{ background: '#0a0f1e', minHeight: '100vh', color: 'white' }}>

      {/* Logout button */}
      <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 999 }}>
        <button onClick={() => { signOut(auth); setRole(null) }} style={{ padding: '10px 20px', background: '#ef4444', border: 'none', borderRadius: '10px', color: 'white', cursor: 'pointer', fontWeight: 700, fontSize: '13px' }}>
          🚪 Logout
        </button>
      </div>

      {role === 'commuter' && (
        <>
          <Navbar />
          <Hero />
          <StatusStrip />
          <TrafficMap />
          <Planner />
          <PeakHours />
          <Safety />
          <Report />
        </>
      )}
      {role === 'authority' && <Dashboard />}
      {!role && <Team onVisit={() => setRole('commuter')} />}

    </div>
  )
}