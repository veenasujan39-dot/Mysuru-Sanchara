export default function Dashboard() {
  const junctions = [
    { name: 'Rajiv Gandhi Square', vehicles: 342, wait: '20 min', status: 'Critical', color: '#ef4444' },
    { name: 'University Gate', vehicles: 289, wait: '18 min', status: 'Critical', color: '#ef4444' },
    { name: 'Hunsur Road', vehicles: 198, wait: '12 min', status: 'Moderate', color: '#eab308' },
    { name: 'Vijayanagar Circle', vehicles: 156, wait: '8 min', status: 'Moderate', color: '#eab308' },
    { name: 'NH-275 Entry', vehicles: 87, wait: '2 min', status: 'Clear', color: '#22c55e' },
    { name: 'Bogadi Road', vehicles: 64, wait: '1 min', status: 'Clear', color: '#22c55e' },
  ]

  const stats = [
    { label: 'Total Vehicles', value: '12,847', icon: '🚗', color: '#f97316' },
    { label: 'Active Junctions', value: '24', icon: '🚦', color: '#22c55e' },
    { label: 'Incidents Today', value: '7', icon: '⚠️', color: '#ef4444' },
    { label: 'Avg Wait Time', value: '14 min', icon: '⏱️', color: '#eab308' },
  ]

  const incidents = [
    { type: 'Accident', location: 'Rajiv Gandhi Square', time: '08:12 AM', status: 'Active', color: '#ef4444' },
    { type: 'Signal Down', location: 'Hunsur Rd KEB Circle', time: '09:45 AM', status: 'Under Review', color: '#eab308' },
    { type: 'Road Block', location: 'Hebbal Circle', time: '10:30 AM', status: 'Resolved', color: '#22c55e' },
    { type: 'Accident', location: 'NH-275 km 4', time: '11:15 AM', status: 'Active', color: '#ef4444' },
  ]

  return (
    <div style={{ background: '#0a0f1e', minHeight: '100vh', color: 'white', padding: '24px 40px' }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: 900, marginBottom: '4px' }}>
            <span style={{ color: '#f97316' }}>Mysuru</span> Traffic Authority Dashboard
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '13px' }}>Real-time city traffic monitoring — Sunday, March 15, 2026</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)', padding: '8px 16px', borderRadius: '10px' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e' }}></div>
          <span style={{ color: '#22c55e', fontSize: '13px', fontWeight: 600 }}>LIVE MONITORING</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '40px' }}>
        {stats.map((s, i) => (
          <div key={i} style={{ background: '#111827', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '16px', padding: '24px' }}>
            <div style={{ fontSize: '28px', marginBottom: '12px' }}>{s.icon}</div>
            <div style={{ color: '#94a3b8', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>{s.label}</div>
            <div style={{ color: s.color, fontSize: '28px', fontWeight: 900 }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Junction Status + Incidents */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '40px' }}>

        {/* Junction Table */}
        <div style={{ background: '#111827', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '20px', overflow: 'hidden' }}>
          <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
            <h3 style={{ color: 'white', fontWeight: 700 }}>🚦 Junction Status</h3>
          </div>
          <div style={{ padding: '8px 0' }}>
            {junctions.map((j, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 24px', borderBottom: i < junctions.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
                <div>
                  <div style={{ color: 'white', fontSize: '13px', fontWeight: 600 }}>{j.name}</div>
                  <div style={{ color: '#94a3b8', fontSize: '11px' }}>{j.vehicles} vehicles</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ color: j.color, fontSize: '12px', fontWeight: 700 }}>{j.status}</div>
                  <div style={{ color: '#94a3b8', fontSize: '11px' }}>{j.wait} wait</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Incidents */}
        <div style={{ background: '#111827', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '20px', overflow: 'hidden' }}>
          <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
            <h3 style={{ color: 'white', fontWeight: 700 }}>⚠️ Active Incidents</h3>
          </div>
          <div style={{ padding: '8px 0' }}>
            {incidents.map((inc, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 24px', borderBottom: i < incidents.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
                <div>
                  <div style={{ color: 'white', fontSize: '13px', fontWeight: 600 }}>{inc.type}</div>
                  <div style={{ color: '#94a3b8', fontSize: '11px' }}>📍 {inc.location}</div>
                  <div style={{ color: '#94a3b8', fontSize: '11px' }}>🕐 {inc.time}</div>
                </div>
                <span style={{ background: `rgba(${inc.color === '#ef4444' ? '239,68,68' : inc.color === '#eab308' ? '234,179,8' : '34,197,94'},0.15)`, color: inc.color, padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 700 }}>
                  {inc.status}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Congestion Chart */}
      <div style={{ background: '#111827', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '20px', padding: '28px' }}>
        <h3 style={{ color: 'white', fontWeight: 700, marginBottom: '24px' }}>📈 Today's Congestion Level by Hour</h3>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '120px' }}>
          {[
            { hour: '6AM', height: '20%', color: '#22c55e' },
            { hour: '7AM', height: '50%', color: '#eab308' },
            { hour: '8AM', height: '95%', color: '#ef4444' },
            { hour: '9AM', height: '80%', color: '#ef4444' },
            { hour: '10AM', height: '45%', color: '#eab308' },
            { hour: '11AM', height: '30%', color: '#22c55e' },
            { hour: '12PM', height: '28%', color: '#22c55e' },
            { hour: '1PM', height: '25%', color: '#22c55e' },
            { hour: '2PM', height: '30%', color: '#22c55e' },
            { hour: '3PM', height: '35%', color: '#22c55e' },
            { hour: '4PM', height: '55%', color: '#eab308' },
            { hour: '5PM', height: '88%', color: '#ef4444' },
            { hour: '6PM', height: '95%', color: '#ef4444' },
            { hour: '7PM', height: '60%', color: '#eab308' },
            { hour: '8PM', height: '35%', color: '#22c55e' },
          ].map((bar, i) => (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', height: '100%', justifyContent: 'flex-end' }}>
              <div style={{ width: '100%', height: bar.height, background: bar.color, borderRadius: '4px 4px 0 0', opacity: 0.8 }}></div>
              <span style={{ color: '#94a3b8', fontSize: '10px' }}>{bar.hour}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}