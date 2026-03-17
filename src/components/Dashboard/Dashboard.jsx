import { useEffect, useState } from 'react'
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { generateChartData, generateSectorData } from '../../services/api'
import { SIGNAL_COLORS } from '../../data/countries'

const SIGNAL_BG = { BUY: 'rgba(0,232,122,0.1)', HOLD: 'rgba(255,180,0,0.1)', SELL: 'rgba(255,74,74,0.1)' }
const SIGNAL_BORDER = { BUY: '#00e87a', HOLD: '#ffb400', SELL: '#ff4a4a' }

function StatCard({ label, value, sub }) {
  return (
    <div style={{ background: 'rgba(10,25,50,0.8)', border: '1px solid #0d2a4a', borderRadius: 8, padding: '12px 16px' }}>
      <div style={{ fontSize: 11, color: '#3a7abf', letterSpacing: 1, marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 20, fontWeight: 600, color: '#e0f0ff' }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: '#2a5a8f', marginTop: 2 }}>{sub}</div>}
    </div>
  )
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: '#050a14', border: '1px solid #1a4a80', borderRadius: 6, padding: '8px 12px' }}>
        <div style={{ fontSize: 11, color: '#4a7abf', marginBottom: 4 }}>{label}</div>
        <div style={{ fontSize: 14, color: '#e0f0ff', fontWeight: 600 }}>{payload[0].value?.toLocaleString()}</div>
      </div>
    )
  }
  return null
}

export default function Dashboard({ country, onClose }) {
  const [chartData, setChartData] = useState([])
  const [sectorData, setSectorData] = useState([])
  const [tab, setTab] = useState('price')

  useEffect(() => {
    if (!country) return
    const base = parseFloat(country.indexVal.replace(/,/g, ''))
    setChartData(generateChartData(base, 30))
    setSectorData(generateSectorData(country.signal))
  }, [country])

  if (!country) return null

  const signalColor = SIGNAL_COLORS[country.signal]
  const isUp = country.changeNum > 0

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(2,6,16,0.92)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 20
    }}>
      <div style={{
        width: '100%', maxWidth: 900, maxHeight: '90vh',
        background: '#070f1f',
        border: '1px solid #0d2a4a',
        borderRadius: 12,
        overflow: 'hidden',
        display: 'flex', flexDirection: 'column'
      }}>

        {/* Header */}
        <div style={{ padding: '16px 24px', borderBottom: '1px solid #0d2a4a', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span style={{ fontSize: 36 }}>{country.flag}</span>
            <div>
              <div style={{ fontSize: 20, fontWeight: 600, color: '#e0f0ff', letterSpacing: 1 }}>{country.name}</div>
              <div style={{ fontSize: 11, color: '#3a7abf', letterSpacing: 2, marginTop: 2 }}>{country.region} · {country.currency}</div>
            </div>
            <div style={{
              marginLeft: 16, padding: '6px 18px',
              background: SIGNAL_BG[country.signal],
              border: `1px solid ${signalColor}`,
              borderRadius: 6, color: signalColor,
              fontSize: 14, fontWeight: 600, letterSpacing: 2
            }}>{country.signal}</div>
          </div>
          <button onClick={onClose} style={{
            background: 'transparent', border: '1px solid #0d2a4a',
            color: '#4a7abf', borderRadius: 6, padding: '6px 14px',
            cursor: 'pointer', fontSize: 13, letterSpacing: 1
          }}>✕ CLOSE</button>
        </div>

        {/* Scrollable content */}
        <div style={{ overflowY: 'auto', flex: 1, padding: '20px 24px' }}>

          {/* Stat cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10, marginBottom: 20 }}>
            <StatCard label="INDEX" value={country.indexVal} sub={country.index} />
            <StatCard label="CHANGE" value={country.change} sub="Today" />
            <StatCard label="GDP" value={country.gdp} sub="Nominal" />
            <StatCard label="INFLATION" value={country.inf} sub="Annual" />
            <StatCard label="MARKET CAP" value={country.mcap} sub="Total" />
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            {['price', 'volume', 'sectors'].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{
                padding: '6px 16px', borderRadius: 5, fontSize: 12,
                fontWeight: 600, letterSpacing: 1, cursor: 'pointer',
                textTransform: 'uppercase',
                background: tab === t ? 'rgba(30,90,180,0.2)' : 'transparent',
                border: `1px solid ${tab === t ? '#1a4a80' : '#0d2a4a'}`,
                color: tab === t ? '#a0d0ff' : '#3a7abf',
              }}>{t}</button>
            ))}
          </div>

          {/* Charts */}
          <div style={{ background: 'rgba(10,25,50,0.5)', border: '1px solid #0d2a4a', borderRadius: 8, padding: 16, marginBottom: 20 }}>
            {tab === 'price' && (
              <>
                <div style={{ fontSize: 11, color: '#3a7abf', letterSpacing: 1, marginBottom: 12 }}>30-DAY PRICE CHART · {country.index}</div>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={signalColor} stopOpacity={0.2} />
                        <stop offset="95%" stopColor={signalColor} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#0a2a50" />
                    <XAxis dataKey="date" tick={{ fill: '#3a7abf', fontSize: 10 }} tickLine={false} axisLine={false} interval={4} />
                    <YAxis tick={{ fill: '#3a7abf', fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={v => v.toLocaleString()} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="value" stroke={signalColor} strokeWidth={2} fill="url(#colorVal)" dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </>
            )}
            {tab === 'volume' && (
              <>
                <div style={{ fontSize: 11, color: '#3a7abf', letterSpacing: 1, marginBottom: 12 }}>30-DAY VOLUME · {country.index}</div>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#0a2a50" />
                    <XAxis dataKey="date" tick={{ fill: '#3a7abf', fontSize: 10 }} tickLine={false} axisLine={false} interval={4} />
                    <YAxis tick={{ fill: '#3a7abf', fontSize: 10 }} tickLine={false} axisLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="volume" fill={signalColor} opacity={0.7} radius={[2, 2, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </>
            )}
            {tab === 'sectors' && (
              <>
                <div style={{ fontSize: 11, color: '#3a7abf', letterSpacing: 1, marginBottom: 12 }}>SECTOR PERFORMANCE · % CHANGE</div>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={sectorData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#0a2a50" />
                    <XAxis type="number" tick={{ fill: '#3a7abf', fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={v => `${v}%`} />
                    <YAxis type="category" dataKey="sector" tick={{ fill: '#a0d0ff', fontSize: 11 }} tickLine={false} axisLine={false} width={80} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="change" radius={[0, 2, 2, 0]}
                      fill={signalColor}
                      label={{ position: 'right', fill: '#4a7abf', fontSize: 10, formatter: v => `${v > 0 ? '+' : ''}${v}%` }}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </>
            )}
          </div>

          {/* Analysis box */}
          <div style={{ background: 'rgba(10,25,50,0.5)', border: `1px solid ${signalColor}22`, borderRadius: 8, padding: 16 }}>
            <div style={{ fontSize: 11, color: '#3a7abf', letterSpacing: 1, marginBottom: 10 }}>MARKET ANALYSIS</div>
            <div style={{ fontSize: 13, color: '#a0c0e0', lineHeight: 1.7 }}>
              {country.name}'s {country.index} is currently trading at <strong style={{ color: '#e0f0ff' }}>{country.indexVal}</strong>, 
              reflecting a <strong style={{ color: isUp ? '#00e87a' : '#ff4a4a' }}>{country.change}</strong> move today.
              With a GDP of <strong style={{ color: '#e0f0ff' }}>{country.gdp}</strong> and inflation at <strong style={{ color: '#e0f0ff' }}>{country.inf}</strong>,
              the macroeconomic backdrop suggests a <strong style={{ color: signalColor }}>{country.signal}</strong> stance.
              Market capitalization stands at <strong style={{ color: '#e0f0ff' }}>{country.mcap}</strong>, 
              reflecting {country.signal === 'BUY' ? 'strong investor confidence and growth momentum' : country.signal === 'SELL' ? 'elevated risk and cautious sentiment among institutional investors' : 'a balanced risk profile with mixed signals across sectors'}.
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}