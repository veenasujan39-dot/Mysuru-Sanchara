import { useState } from 'react'

export default function Report() {
  const [selected, setSelected] = useState('Accident')
  const [reports, setReports] = useState([
    { icon: '🚗', title: 'Minor accident', loc: 'Rajiv Gandhi Square', time: '8 min ago', votes: 12, color: '#ef4444' },
    { icon: '🚦', title: 'Signal malfunction', loc: 'Hunsur Rd KEB Circle', time: '22 min ago', votes: 7, color: '#eab308' },
    { icon: '🚧', title: 'Road blocked (MUDA work)', loc: 'Hebbal Circle', time: '1 hr ago', votes: 31, color: '#818cf8' },
  ])

  const types = ['Accident', 'Road Block', 'Signal Down', 'Waterlogging']

  function upvote(i) {
    const updated = [...reports]
    updated[i].votes += 1
    setReports(updated)
  }

  return (
    <div id="report" style={{ padding: '80px 40px', background: '#0a0f1e' }}>
      <p style={{ color: '#f97316', fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em', marginBottom: '12px' }}>COMMUNITY</p>
      <h2 style={{ color: 'white', fontSize: '40px', fontWeight: 900, marginBottom: '40px' }}>Report an Issue</h2>

      <div style={{ background: '#111827', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '20px', padding: '40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>

          {/* Form */}
          <div>
            <h3 style={{ color: 'white', fontWeight: 700, fontSize: '18px', marginBottom: '20px' }}>📍 What's happening?</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
              {types.map((t, i) => (
                <button key={i} onClick={() => setSelected(t)} style={{ padding: '14px', borderRadius: '12px', border: `2px solid ${selected === t ? '#f97316' : 'rgba(255,255,255,0.07)'}`, background: selected === t ? 'rgba(249,115,22,0.08)' : 'transparent', color: 'white', cursor: 'pointer', fontSize: '13px', fontWeight: 500 }}>
                  {t}
                </button>
              ))}
            </div>
            <select style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', color: 'white', marginBottom: '16px' }}>
              <option>Rajiv Gandhi Square</option>
              <option>Hunsur Road Junction</option>
              <option>NH-275 Entry</option>
              <option>Vijayanagar Circle</option>
            </select>
            <input type="text" placeholder="Brief description..." style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', color: 'white', marginBottom: '16px' }} />
            <button style={{ width: '100%', padding: '14px', background: '#1a2438', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: 'white', fontWeight: 700, cursor: 'pointer' }}>
              📤 Submit Report
            </button>
          </div>

          {/* Recent Reports */}
          <div>
            <h4 style={{ color: 'white', fontWeight: 700, fontSize: '16px', marginBottom: '20px' }}>📋 Recent Reports</h4>
            {reports.map((r, i) => (
              <div key={i} style={{ display: 'flex', gap: '14px', padding: '14px 0', borderBottom: i < reports.length - 1 ? '1px solid rgba(255,255,255,0.07)' : 'none' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: `rgba(${r.color === '#ef4444' ? '239,68,68' : r.color === '#eab308' ? '234,179,8' : '129,140,248'},0.15)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: 0 }}>{r.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ color: 'white', fontSize: '13px', fontWeight: 600 }}>{r.title}</div>
                  <div style={{ color: '#94a3b8', fontSize: '12px' }}>📍 {r.loc}</div>
                  <button onClick={() => upvote(i)} style={{ marginTop: '6px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px', padding: '3px 8px', color: '#94a3b8', fontSize: '11px', cursor: 'pointer' }}>
                    👍 {r.votes} confirmed
                  </button>
                </div>
                <div style={{ color: '#94a3b8', fontSize: '11px', whiteSpace: 'nowrap' }}>{r.time}</div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}