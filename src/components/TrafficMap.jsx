const junctions = [
  { name: 'Rajiv Gandhi Square', delay: '+20 min delay', width: '90%', color: '#ef4444' },
  { name: 'University Gate', delay: '+18 min delay', width: '80%', color: '#ef4444' },
  { name: 'Hunsur Road', delay: '+12 min delay', width: '55%', color: '#eab308' },
  { name: 'Vijayanagar Circle', delay: '+8 min delay', width: '45%', color: '#eab308' },
  { name: 'NH-275 Entry', delay: 'Clear road', width: '20%', color: '#22c55e' },
]

export default function TrafficMap() {
  return (
    <div id="map" style={{ padding: '80px 40px', background: '#0a0f1e' }}>
      <p style={{ color: '#f97316', fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em', marginBottom: '12px' }}>
        LIVE TRAFFIC
      </p>
      <h2 style={{ color: 'white', fontSize: '40px', fontWeight: 900, marginBottom: '40px' }}>
        Mysuru Traffic Map
      </h2>
      <div style={{ background: '#111827', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '20px', overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <h3 style={{ color: 'white', fontWeight: 700 }}>🗺️ Junction Congestion Status</h3>
        </div>
        <div style={{ padding: '24px' }}>
          {junctions.map((j, i) => (
            <div key={i} style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: 'white', fontSize: '14px', fontWeight: 600 }}>{j.name}</span>
                <span style={{ color: j.color, fontSize: '12px' }}>{j.delay}</span>
              </div>
              <div style={{ height: '8px', background: 'rgba(255,255,255,0.07)', borderRadius: '4px' }}>
                <div style={{ height: '100%', width: j.width, background: j.color, borderRadius: '4px' }}></div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ padding: '16px 24px', borderTop: '1px solid rgba(255,255,255,0.07)', display: 'flex', gap: '24px' }}>
          <span style={{ color: '#ef4444', fontSize: '12px' }}>🔴 Heavy</span>
          <span style={{ color: '#eab308', fontSize: '12px' }}>🟡 Moderate</span>
          <span style={{ color: '#22c55e', fontSize: '12px' }}>🟢 Clear</span>
        </div>
      </div>
    </div>
  )
}
