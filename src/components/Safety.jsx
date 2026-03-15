const alerts = [
  { icon: '⚠️', title: 'Accident-Prone Zones', desc: 'Rajiv Gandhi Square, Hunsur Road near KEB Circle, and NH-275 km 4–7 have highest incident rates.', badge: 'High Risk', color: '#ef4444' },
  { icon: '🚧', title: 'Active Road Work', desc: 'MUDA road widening on Hunsur Road near Hebbal Circle. Single-lane traffic 8 AM to 6 PM.', badge: 'Ongoing', color: '#eab308' },
  { icon: '🌤️', title: 'Weather', desc: 'No rain expected today. Roads are dry and visibility is clear.', badge: 'All Clear', color: '#22c55e' },
  { icon: '🚑', title: 'Emergency Corridor', desc: 'Ambulance corridor active on JLB Road toward Columbia Asia Hospital.', badge: 'Active', color: '#ef4444' },
  { icon: '📞', title: 'Emergency Contacts', desc: 'Traffic Police: 0821-2441111 | Police: 100 | Ambulance: 108 | Road Helpline: 1033', badge: '24/7', color: '#818cf8' },
  { icon: '🏍️', title: 'Two-Wheeler Advisory', desc: 'Helmet checks active near Rajiv Gandhi Square during peak hours.', badge: 'Advisory', color: '#eab308' },
]

export default function Safety() {
  return (
    <div id="safety" style={{ padding: '80px 40px', background: '#0a0f1e' }}>
      <p style={{ color: '#f97316', fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em', marginBottom: '12px' }}>ROAD SAFETY</p>
      <h2 style={{ color: 'white', fontSize: '40px', fontWeight: 900, marginBottom: '40px' }}>Safety Alerts</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        {alerts.map((a, i) => (
          <div key={i} style={{ background: '#111827', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '16px', padding: '24px' }}>
            <div style={{ fontSize: '28px', marginBottom: '14px' }}>{a.icon}</div>
            <h4 style={{ color: 'white', fontWeight: 700, marginBottom: '8px' }}>{a.title}</h4>
            <p style={{ color: '#94a3b8', fontSize: '13px', lineHeight: 1.6, marginBottom: '12px' }}>{a.desc}</p>
            <span style={{ background: `rgba(${a.color === '#ef4444' ? '239,68,68' : a.color === '#eab308' ? '234,179,8' : a.color === '#22c55e' ? '34,197,94' : '129,140,248'},0.15)`, color: a.color, padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 700 }}>{a.badge}</span>
          </div>
        ))}
      </div>
    </div>
  )
}