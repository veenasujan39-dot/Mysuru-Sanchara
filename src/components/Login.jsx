import { useState } from 'react'
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'

export default function Login({ onLogin }) {
  const [role, setRole] = useState(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSignup, setIsSignup] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit() {
    setLoading(true)
    setError('')
    try {
      if (isSignup) {
        await createUserWithEmailAndPassword(auth, email, password)
      } else {
        await signInWithEmailAndPassword(auth, email, password)
      }
      onLogin(role)
    } catch (err) {
      setError(err.message)
    }
    setLoading(false)
  }

  // Role Selection Screen
  if (!role) return (
    <div style={{ background: '#0a0f1e', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px' }}>
      <h1 style={{ fontSize: '36px', fontWeight: 900, marginBottom: '8px' }}>
        <span style={{ color: '#f97316' }}>Mysuru</span>
        <span style={{ color: 'white' }}>Sanchara</span>
      </h1>
      <p style={{ color: '#94a3b8', fontSize: '15px', marginBottom: '48px' }}>
        Who are you?
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', maxWidth: '500px', width: '100%' }}>
        <button onClick={() => setRole('commuter')} style={{
          background: '#111827', border: '2px solid rgba(255,255,255,0.1)',
          borderRadius: '20px', padding: '40px 20px', cursor: 'pointer',
          color: 'white', textAlign: 'center', transition: 'all 0.2s'
        }}
        onMouseOver={e => e.currentTarget.style.borderColor = '#f97316'}
        onMouseOut={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}
        >
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>👤</div>
          <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>Commuter</h3>
          <p style={{ color: '#94a3b8', fontSize: '13px' }}>Daily traveller in Mysuru</p>
        </button>
        <button onClick={() => setRole('authority')} style={{
          background: '#111827', border: '2px solid rgba(255,255,255,0.1)',
          borderRadius: '20px', padding: '40px 20px', cursor: 'pointer',
          color: 'white', textAlign: 'center'
        }}
        onMouseOver={e => e.currentTarget.style.borderColor = '#f97316'}
        onMouseOut={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}
        >
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🏛️</div>
          <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>Authority</h3>
          <p style={{ color: '#94a3b8', fontSize: '13px' }}>Traffic / MUDA official</p>
        </button>
      </div>
    </div>
  )

  // Login Form
  return (
    <div style={{ background: '#0a0f1e', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ background: '#111827', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '20px', padding: '48px', width: '100%', maxWidth: '420px' }}>

        <button onClick={() => setRole(null)} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '13px', marginBottom: '24px', padding: 0 }}>
          ← Back
        </button>

        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ fontSize: '40px', marginBottom: '12px' }}>
            {role === 'commuter' ? '👤' : '🏛️'}
          </div>
          <h1 style={{ fontSize: '24px', fontWeight: 900 }}>
            <span style={{ color: '#f97316' }}>Mysuru</span>
            <span style={{ color: 'white' }}>Sanchara</span>
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '14px', marginTop: '8px' }}>
            {role === 'commuter' ? '🚗 Commuter Login' : '🏛️ Authority Login'}
          </p>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', color: '#94a3b8', fontSize: '12px', fontWeight: 600, marginBottom: '8px' }}>EMAIL</label>
          <input
            type="email" value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="your@email.com"
            style={{ width: '100%', padding: '12px 16px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', color: 'white', fontSize: '14px', outline: 'none', fontFamily: 'sans-serif', boxSizing: 'border-box' }}
          />
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', color: '#94a3b8', fontSize: '12px', fontWeight: 600, marginBottom: '8px' }}>PASSWORD</label>
          <input
            type="password" value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="••••••••"
            style={{ width: '100%', padding: '12px 16px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', color: 'white', fontSize: '14px', outline: 'none', fontFamily: 'sans-serif', boxSizing: 'border-box' }}
          />
        </div>

        {error && (
          <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '10px', padding: '12px', marginBottom: '16px', color: '#ef4444', fontSize: '13px' }}>
            {error}
          </div>
        )}

        <button onClick={handleSubmit} disabled={loading} style={{ width: '100%', padding: '14px', background: 'linear-gradient(135deg, #f97316, #fbbf24)', border: 'none', borderRadius: '12px', color: '#000', fontWeight: 800, fontSize: '15px', cursor: 'pointer', marginBottom: '16px' }}>
          {loading ? 'Please wait...' : isSignup ? 'Create Account' : 'Sign In'}
        </button>

        <p style={{ color: '#94a3b8', fontSize: '13px', textAlign: 'center' }}>
          {isSignup ? 'Already have an account?' : "Don't have an account?"}
          <button onClick={() => setIsSignup(!isSignup)} style={{ background: 'none', border: 'none', color: '#f97316', cursor: 'pointer', fontWeight: 700, fontSize: '13px', marginLeft: '6px' }}>
            {isSignup ? 'Sign In' : 'Sign Up'}
          </button>
        </p>

      </div>
    </div>
  )
}