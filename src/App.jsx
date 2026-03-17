import { useState } from 'react'
import Globe from './components/Globe/Globe'
import Dashboard from './components/Dashboard/Dashboard'
import NewsFeed from './components/NewsFeed/NewsFeed'
import './index.css'

export default function App() {
  const [selectedCountry, setSelectedCountry] = useState(null)
  const [showDashboard, setShowDashboard] = useState(false)

  const handleCountryClick = (country) => {
    setSelectedCountry(country)
    setShowDashboard(false)
  }

  return (
    <div style={{
      width: '100vw', height: '100vh',
      background: '#050a14',
      display: 'flex', flexDirection: 'column',
      overflow: 'hidden',
      fontFamily: "'Rajdhani', sans-serif"
    }}>

      {/* Top HUD Bar */}
      <div style={{
        height: 52, flexShrink: 0,
        borderBottom: '1px solid #0d2a4a',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        background: 'rgba(5,10,20,0.95)'
      }}>
        <div>
          <span style={{ fontSize: 20, fontWeight: 700, color: '#e0f0ff', letterSpacing: 3 }}>GEOMARKET</span>
          <span style={{ fontSize: 11, color: '#1a5a9f', marginLeft: 12, letterSpacing: 2 }}>GLOBAL INTELLIGENCE TERMINAL</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#00e87a', boxShadow: '0 0 6px #00e87a', animation: 'pulse 2s infinite' }} />
            <span style={{ fontSize: 11, color: '#2a7a4f', letterSpacing: 1 }}>LIVE</span>
          </div>
          <Clock />
        </div>
      </div>

      {/* Main layout */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

        {/* Globe - center */}
        <div style={{ flex: 1, position: 'relative' }}>
          <Globe onCountryClick={handleCountryClick} />

          {/* Legend */}
          <div style={{
            position: 'absolute', bottom: 20, left: 20,
            fontFamily: 'monospace', fontSize: 11
          }}>
            {[['#00e87a', 'BUY SIGNAL'], ['#ffb400', 'HOLD SIGNAL'], ['#ff4a4a', 'SELL SIGNAL']].map(([color, label]) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: color, boxShadow: `0 0 5px ${color}` }} />
                <span style={{ color: '#2a5a8f' }}>{label}</span>
              </div>
            ))}
          </div>

          {/* Hint */}
          <div style={{
            position: 'absolute', bottom: 20, right: 20,
            fontFamily: 'monospace', fontSize: 11,
            color: '#1a3a60', textAlign: 'right', lineHeight: 1.8
          }}>
            DRAG TO ROTATE<br />
            SCROLL TO ZOOM<br />
            CLICK COUNTRY
          </div>
        </div>

        {/* Right panel - News */}
        <div style={{
          width: 300, flexShrink: 0,
          borderLeft: '1px solid #0d2a4a',
          background: 'rgba(5,10,20,0.95)',
          display: 'flex', flexDirection: 'column'
        }}>
          {/* Country quick info */}
          {selectedCountry && (
            <div style={{
              padding: '14px 16px',
              borderBottom: '1px solid #0d2a4a',
              background: 'rgba(10,25,50,0.6)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span style={{ fontSize: 22 }}>{selectedCountry.flag}</span>
                  <span style={{ fontSize: 15, fontWeight: 600, color: '#e0f0ff', marginLeft: 8 }}>{selectedCountry.name}</span>
                </div>
                <div style={{
                  padding: '3px 10px', borderRadius: 4, fontSize: 11,
                  fontWeight: 600, letterSpacing: 1,
                  color: selectedCountry.signal === 'BUY' ? '#00e87a' : selectedCountry.signal === 'SELL' ? '#ff4a4a' : '#ffb400',
                  border: `1px solid ${selectedCountry.signal === 'BUY' ? '#00e87a' : selectedCountry.signal === 'SELL' ? '#ff4a4a' : '#ffb400'}`,
                  background: selectedCountry.signal === 'BUY' ? 'rgba(0,232,122,0.08)' : selectedCountry.signal === 'SELL' ? 'rgba(255,74,74,0.08)' : 'rgba(255,180,0,0.08)'
                }}>{selectedCountry.signal}</div>
              </div>
              <div style={{ display: 'flex', gap: 16, marginTop: 10 }}>
                <div>
                  <div style={{ fontSize: 10, color: '#2a5a8f', letterSpacing: 1 }}>INDEX</div>
                  <div style={{ fontSize: 14, color: '#a0d0ff' }}>{selectedCountry.indexVal}</div>
                </div>
                <div>
                  <div style={{ fontSize: 10, color: '#2a5a8f', letterSpacing: 1 }}>CHANGE</div>
                  <div style={{ fontSize: 14, color: selectedCountry.changeNum > 0 ? '#00e87a' : '#ff4a4a' }}>{selectedCountry.change}</div>
                </div>
                <div>
                  <div style={{ fontSize: 10, color: '#2a5a8f', letterSpacing: 1 }}>GDP</div>
                  <div style={{ fontSize: 14, color: '#a0d0ff' }}>{selectedCountry.gdp}</div>
                </div>
              </div>
              <button
                onClick={() => setShowDashboard(true)}
                style={{
                  marginTop: 10, width: '100%', padding: '7px 0',
                  background: 'transparent', border: '1px solid #1a4a80',
                  borderRadius: 5, color: '#4a9adf', cursor: 'pointer',
                  fontSize: 12, letterSpacing: 1, fontFamily: 'monospace'
                }}
              >VIEW FULL DASHBOARD →</button>
            </div>
          )}

          <NewsFeed country={selectedCountry} />
        </div>
      </div>

      {/* Dashboard modal */}
      {showDashboard && (
        <Dashboard
          country={selectedCountry}
          onClose={() => setShowDashboard(false)}
        />
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;600;700&display=swap');
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #050a14; }
        ::-webkit-scrollbar-thumb { background: #0d2a4a; border-radius: 2px; }
      `}</style>
    </div>
  )
}

function Clock() {
  const [time, setTime] = useState(new Date())
  useState(() => {
    const id = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(id)
  })
  const pad = n => String(n).padStart(2, '0')
  return (
    <span style={{ fontFamily: 'monospace', fontSize: 12, color: '#2a5a8f', letterSpacing: 1 }}>
      {pad(time.getUTCHours())}:{pad(time.getUTCMinutes())}:{pad(time.getUTCSeconds())} UTC
    </span>
  )
}