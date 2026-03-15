export default function Navbar() {
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '16px 40px',
      background: 'rgba(10,15,30,0.95)',
      borderBottom: '1px solid rgba(255,255,255,0.1)'
    }}>
      <div style={{fontSize: '22px', fontWeight: 900}}>
        <span style={{color: '#f97316'}}>Mysuru</span>
        <span style={{color: 'white'}}>Sanchara</span>
      </div>
      <div style={{display: 'flex', gap: '28px'}}>
        <a href="#map" style={{color: '#94a3b8', textDecoration: 'none', fontSize: '14px'}}>Live Map</a>
        <a href="#planner" style={{color: '#94a3b8', textDecoration: 'none', fontSize: '14px'}}>Plan Route</a>
        <a href="#peak" style={{color: '#94a3b8', textDecoration: 'none', fontSize: '14px'}}>Peak Hours</a>
        <a href="#safety" style={{color: '#94a3b8', textDecoration: 'none', fontSize: '14px'}}>Safety</a>
        <a href="#report" style={{color: '#94a3b8', textDecoration: 'none', fontSize: '14px'}}>Report</a>
      </div>
      <div style={{
        background: '#22c55e', color: '#000',
        fontSize: '11px', fontWeight: 700,
        padding: '4px 12px', borderRadius: '20px'
      }}>
        ● LIVE
      </div>
    </nav>
  )
}