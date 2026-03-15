import { useState } from 'react'

export default function Planner() {
  const [result, setResult] = useState(null)

  function calculate() {
    const arrival = document.getElementById('arrival').value
    const mode = document.getElementById('mode').value
    const times = { 'Two-Wheeler': 18, 'Car': 28, 'Bus': 35, 'Auto': 22 }
    const travel = times[mode] || 22
    const [h, m] = arrival.split(':').map(Number)
    const total = h * 60 + m - travel - 10
    const lh = Math.floor(total / 60)
    const lm = total % 60
    const ampm = lh >= 12 ? 'PM' : 'AM'
    const dh = lh > 12 ? lh - 12 : lh
    const fuel = Math.floor(Math.random() * 20) + 20
    setResult({ leave: `${dh}:${String(lm).padStart(2,'0')} ${ampm}`, travel, fuel })
  }

  return (
    <div id="planner" style={{ padding: '80px 40px', background: '#0a0f1e' }}>
      <p style={{ color: '#f97316', fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em', marginBottom: '12px' }}>SMART ROUTE PLANNER</p>
      <h2 style={{ color: 'white', fontSize: '40px', fontWeight: 900, marginBottom: '40px' }}>Plan My Commute</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>

        {/* Input Card */}
        <div style={{ background: '#111827', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '20px', padding: '32px' }}>
          <h3 style={{ color: 'white', fontWeight: 700, fontSize: '18px', marginBottom: '24px' }}>🗺️ Enter Your Journey</h3>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', color: '#94a3b8', fontSize: '12px', fontWeight: 600, marginBottom: '8px' }}>STARTING FROM</label>
            <select id="from" style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', color: 'white' }}>
              <option>Vijayanagar</option>
              <option>Kuvempunagar</option>
              <option>Hebbal</option>
              <option>Bogadi</option>
              <option>Nazarbad</option>
            </select>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', color: '#94a3b8', fontSize: '12px', fontWeight: 600, marginBottom: '8px' }}>GOING TO</label>
            <select id="to" style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', color: 'white' }}>
              <option>City Center</option>
              <option>Railway Station</option>
              <option>Infosys Campus</option>
              <option>KSRTC Bus Stand</option>
              <option>University of Mysore</option>
            </select>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', color: '#94a3b8', fontSize: '12px', fontWeight: 600, marginBottom: '8px' }}>ARRIVAL TIME</label>
            <input id="arrival" type="time" defaultValue="09:00" style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', color: 'white' }} />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', color: '#94a3b8', fontSize: '12px', fontWeight: 600, marginBottom: '8px' }}>TRAVEL MODE</label>
            <select id="mode" style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', color: 'white' }}>
              <option>Two-Wheeler</option>
              <option>Car</option>
              <option>Bus</option>
              <option>Auto</option>
            </select>
          </div>

          <button onClick={calculate} style={{ width: '100%', padding: '14px', background: 'linear-gradient(135deg, #f97316, #fbbf24)', border: 'none', borderRadius: '12px', color: '#000', fontWeight: 700, fontSize: '15px', cursor: 'pointer' }}>
            Calculate Best Route →
          </button>
        </div>

        {/* Result Card */}
        <div style={{ background: '#111827', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '20px', padding: '32px' }}>
          <h3 style={{ color: 'white', fontWeight: 700, fontSize: '18px', marginBottom: '24px' }}>📊 Your Route Summary</h3>

          {result ? (
            <>
              <div style={{ background: '#1a2438', borderRadius: '14px', padding: '20px', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{ fontSize: '24px' }}>⏰</div>
                <div>
                  <div style={{ color: '#94a3b8', fontSize: '13px' }}>Leave By</div>
                  <div style={{ color: 'white', fontSize: '22px', fontWeight: 700 }}>{result.leave}</div>
                </div>
              </div>
              <div style={{ background: '#1a2438', borderRadius: '14px', padding: '20px', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{ fontSize: '24px' }}>🛣️</div>
                <div>
                  <div style={{ color: '#94a3b8', fontSize: '13px' }}>Best Route</div>
                  <div style={{ color: 'white', fontSize: '16px', fontWeight: 700 }}>Bogadi Rd → Ring Rd</div>
                </div>
              </div>
              <div style={{ background: '#1a2438', borderRadius: '14px', padding: '20px', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{ fontSize: '24px' }}>⛽</div>
                <div>
                  <div style={{ color: '#94a3b8', fontSize: '13px' }}>Fuel Saving</div>
                  <div style={{ color: 'white', fontSize: '22px', fontWeight: 700 }}>₹{result.fuel} saved</div>
                </div>
              </div>
              <div style={{ background: '#1a2438', borderRadius: '14px', padding: '20px', display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{ fontSize: '24px' }}>🕐</div>
                <div>
                  <div style={{ color: '#94a3b8', fontSize: '13px' }}>Travel Time</div>
                  <div style={{ color: 'white', fontSize: '22px', fontWeight: 700 }}>{result.travel} min</div>
                </div>
              </div>
            </>
          ) : (
            <div style={{ color: '#94a3b8', textAlign: 'center', marginTop: '60px', fontSize: '15px' }}>
              👆 Fill the form and click Calculate to see your best route!
            </div>
          )}
        </div>

      </div>
    </div>
  )
}