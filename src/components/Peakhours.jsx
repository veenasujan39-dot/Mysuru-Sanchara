const slots = [
  { time: '6:00 – 7:30 AM', level: 'Low', color: '#22c55e' },
  { time: '7:30 – 9:30 AM', level: 'HIGH — PEAK', color: '#ef4444' },
  { time: '9:30 – 11:00 AM', level: 'Moderate', color: '#eab308' },
  { time: '11:00 AM – 4:30 PM', level: 'Low', color: '#22c55e' },
  { time: '5:00 – 7:30 PM', level: 'HIGH — PEAK', color: '#ef4444' },
  { time: '7:30 – 9:00 PM', level: 'Moderate', color: '#eab308' },
]

export default function PeakHours() {
  return (
    <div id="peak" style={{ padding: '80px 40px', background: '#0a0f1e' }}>
      <p style={{ color: '#f97316', fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em', marginBottom: '12px' }}>PEAK HOUR GUIDE</p>
      <h2 style={{ color: 'white', fontSize: '40px', fontWeight: 900, marginBottom: '40px' }}>When to Travel</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>

        <div style={{ background: '#111827', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '20px', padding: '28px' }}>
          <h3 style={{ color: 'white', fontWeight: 700, marginBottom: '20px' }}>🌅 Traffic Windows</h3>
          {slots.map((s, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: i < slots.length - 1 ? '1px solid rgba(255,255,255,0.07)' : 'none' }}>
              <span style={{ color: 'white', fontSize: '14px', fontWeight: 600 }}>{s.time}</span>
              <span style={{ color: s.color, fontSize: '12px', fontWeight: 700 }}>● {s.level}</span>
            </div>
          ))}
        </div>

        <div style={{ background: '#111827', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '20px', padding: '28px' }}>
          <h3 style={{ color: 'white', fontWeight: 700, marginBottom: '20px' }}>💡 Commuter Tips</h3>
          {[
            'Leave before 7:30 AM or after 9:30 AM to avoid morning peak',
            'Use Bogadi Road or Ring Road to bypass Rajiv Gandhi Square',
            'KSRTC Route 7 & 12 bypass city center junctions',
            'Cycle lanes on Hunsur Road now active',
            'Check carpool groups in Vijayanagar & Kuvempunagar',
          ].map((tip, i) => (
            <div key={i} style={{ display: 'flex', gap: '10px', padding: '10px 0', borderBottom: i < 4 ? '1px solid rgba(255,255,255,0.07)' : 'none', fontSize: '13px', color: '#94a3b8' }}>
              <span style={{ color: '#f97316' }}>→</span>{tip}
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}