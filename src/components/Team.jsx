export default function Team({ onVisit }) {
  const members = [
    { name: 'Sujan Kumar T S', role: 'Web Developer', photo: new URL('../p22.jpeg', import.meta.url).href },
    { name: 'Suhas M G', role: 'Hardware Engineer', photo: new URL('../suhas.jpeg', import.meta.url).href },
    { name: 'Shreenivasa H J', role: 'UI Designer', photo: new URL('../shreenivasa.jpg', import.meta.url).href },
    { name: 'Shreya K P', role: 'Analyst', photo: new URL('../shreya.jpg', import.meta.url).href },
    { name: 'Shubha M G', role: 'Researcher', photo: new URL('../shubha.jpg', import.meta.url).href },
    { name: 'Srujan S Ijari', role: 'Project Simulator', photo: new URL('../srujan s ijari.jpeg', import.meta.url).href },
  ]

  return (
    <div style={{ background: '#0a0f1e', minHeight: '100vh', color: 'white', padding: '80px 40px', textAlign: 'center' }}>

      {/* Team Name */}
      <p style={{ color: '#f97316', fontSize: '12px', fontWeight: 700, letterSpacing: '0.2em', marginBottom: '16px' }}>
        DESIGN THINKING PROJECT
      </p>
      <h1 style={{ fontSize: 'clamp(48px, 8vw, 96px)', fontWeight: 900, lineHeight: 1.0, marginBottom: '40px' }}>
        Team <span style={{ color: '#f97316' }}>Titans</span>
      </h1>

      {/* Problem Statement */}
      <div style={{
        background: '#111827', border: '1px solid rgba(249,115,22,0.2)',
        borderRadius: '20px', padding: '32px', maxWidth: '700px',
        margin: '0 auto 48px'
      }}>
        <h3 style={{ color: 'white', fontWeight: 700, fontSize: '16px', marginBottom: '12px' }}>
          📌 Our Problem Statement
        </h3>
        <p style={{ color: '#94a3b8', fontSize: '14px', lineHeight: 1.8, fontStyle: 'italic' }}>
          "Traffic congestion in Mysuru during peak hours causes delays, increases 
          fuel consumption, and leads to road safety issues for daily commuters."
        </p>
      </div>

      {/* Team Members */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', maxWidth: '900px', margin: '0 auto 48px' }}>
        {members.map((m, i) => (
          <div key={i} style={{
            background: '#111827', border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: '20px', padding: '28px 24px',
          }}>
            <img
              src={m.photo}
              alt={m.name}
              style={{
                width: '90px', height: '90px', borderRadius: '50%',
                objectFit: 'cover', border: '3px solid #f97316',
                margin: '0 auto 16px', display: 'block'
              }}
            />
            <h3 style={{ color: 'white', fontWeight: 700, fontSize: '15px', marginBottom: '6px' }}>{m.name}</h3>
            <p style={{ color: '#f97316', fontSize: '12px', fontWeight: 600 }}>{m.role}</p>
          </div>
        ))}
      </div>

      {/* Visit Button */}
      <button
        onClick={onVisit}
        style={{
          padding: '16px 40px',
          background: 'linear-gradient(135deg, #f97316, #fbbf24)',
          border: 'none', borderRadius: '14px',
          color: '#000', fontWeight: 800, fontSize: '16px',
          cursor: 'pointer'
        }}>
        🚦 Visit MysureSanchara Website →
      </button>

    </div>
  )
}