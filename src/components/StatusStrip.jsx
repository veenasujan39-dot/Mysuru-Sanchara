const roads = [
  { name: 'NH-275 (Bengaluru Rd)', status: 'Heavy — 35 min delay', color: '#ef4444' },
  { name: 'Hunsur Road', status: 'Moderate — 12 min delay', color: '#eab308' },
  { name: 'Bogadi Road', status: 'Clear — Moving well', color: '#22c55e' },
  { name: 'Rajiv Gandhi Square', status: 'Congested — 20 min wait', color: '#ef4444' },
  { name: 'Vijayanagar Circle', status: 'Moderate — Slow moving', color: '#eab308' },
]

export default function StatusStrip() {
  return (
    <div style={{
      background: '#0a0f1e',
      padding: '20px 40px',
      paddingBottom: '40px'
    }}>
      <div style={{
        display: 'flex',
        gap: '16px',
        overflowX: 'auto',
        paddingBottom: '10px'
      }}>
        {roads.map((road, i) => (
          <div key={i} style={{
            flexShrink: 0,
            background: '#111827',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: '14px',
            padding: '16px 20px',
            minWidth: '200px'
          }}>
            <div style={{ fontSize: '13px', fontWeight: 600, color: 'white', marginBottom: '6px' }}>
              {road.name}
            </div>
            <div style={{ fontSize: '12px', color: road.color }}>
              ● {road.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}