export default function Hero() {
  return (
    <div style={{
      minHeight: '100vh', background: '#0a0f1e',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      textAlign: 'center', padding: '120px 40px 80px'
    }}>
      <div style={{
        border: '1px solid rgba(249,115,22,0.4)', color: '#f97316',
        fontSize: '12px', fontWeight: 700, letterSpacing: '0.1em',
        padding: '6px 16px', borderRadius: '20px', marginBottom: '28px'
      }}>
        🚦 MYSURU SMART TRAFFIC SYSTEM
      </div>
      <h1 style={{
        fontSize: 'clamp(42px, 7vw, 84px)', fontWeight: 900,
        lineHeight: 1.0, color: 'white', marginBottom: '24px'
      }}>
        Know Before <br />
        <span style={{color: '#f97316'}}>You Go.</span>
      </h1>
      <p style={{color: '#94a3b8', fontSize: '17px', maxWidth: '520px', marginBottom: '36px'}}>
        Real-time traffic insights, smarter routes, and live alerts for daily commuters in Mysuru city.
      </p>
      <div style={{
        display: 'flex', alignItems: 'center', gap: '12px',
        background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
        borderRadius: '12px', padding: '12px 20px'
      }}>
        <div style={{
          width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444'
        }}></div>
        <span style={{color: '#94a3b8', fontSize: '13px'}}>
          Morning peak hour is <strong style={{color: '#ef4444'}}>ACTIVE</strong> — Heavy congestion on NH-275
        </span>
      </div>
    </div>
  )
}