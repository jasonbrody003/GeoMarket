import { useEffect, useRef } from 'react'
import { geoOrthographic, geoPath, geoContains } from 'd3-geo'
import { feature } from 'topojson-client'
import { COUNTRIES, SIGNAL_COLORS } from '../../data/countries'

const GEOJSON_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'

const ISO_MAP = {
  '840':'us','156':'cn','392':'jp','276':'de','826':'gb','356':'in',
  '250':'fr','076':'br','124':'ca','410':'kr','036':'au','643':'ru',
  '682':'sa','710':'za','484':'mx','360':'id','792':'tr','756':'ch',
  '528':'nl','702':'sg','012':'dz','024':'ao','050':'bd','056':'be',
  '068':'bo','104':'mm','140':'cf','152':'cl','170':'co','180':'cd',
  '818':'eg','231':'et','246':'fi','288':'gh','320':'gt','324':'gn',
  '368':'iq','364':'ir','372':'ie','400':'jo','404':'ke','414':'kw',
  '434':'ly','504':'ma','458':'my','466':'ml','516':'na','524':'np',
  '566':'ng','578':'no','512':'om','586':'pk','604':'pe','608':'ph',
  '616':'pl','634':'qa','642':'ro','686':'sn','706':'so','724':'es',
  '144':'lk','729':'sd','752':'se','760':'sy','764':'th','788':'tn',
  '800':'ug','804':'ua','784':'ae','834':'tz','858':'uy','862':'ve',
  '704':'vn','887':'ye','894':'zm','716':'zw','032':'ar','040':'at',
  '100':'bg','116':'kh','120':'cm','192':'cu','203':'cz','208':'dk',
  '218':'ec','232':'er','233':'ee','300':'gr','332':'ht','348':'hu',
  '376':'il','398':'kz','428':'lv','440':'lt','442':'lu','454':'mw',
  '496':'mn','508':'mz','558':'ni','554':'nz','598':'pg','600':'py',
}

function drawGlobe({ canvas, geojson, rotation, hoveredCode, selectedCode }) {
  const W = canvas.width
  const H = canvas.height
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, W, H)

  const R = Math.min(W, H) * 0.42
  const cx = W / 2, cy = H / 2

  const projection = geoOrthographic()
    .scale(R).translate([cx, cy]).rotate(rotation).clipAngle(90)
  const path = geoPath(projection, ctx)

  // Space background
  const bgGrad = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R * 1.4)
  bgGrad.addColorStop(0, '#0a1628')
  bgGrad.addColorStop(1, '#010408')
  ctx.fillStyle = bgGrad
  ctx.fillRect(0, 0, W, H)

  // Stars
  for (let i = 0; i < 300; i++) {
    const x = (Math.sin(i * 127.1) * 0.5 + 0.5) * W
    const y = (Math.sin(i * 311.7) * 0.5 + 0.5) * H
    const r = Math.sin(i * 74.3) * 0.5 + 0.8
    const op = Math.sin(i * 43.1) * 0.3 + 0.6
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(150,200,255,${op})`
    ctx.fill()
  }

  // Ocean
  ctx.beginPath()
  path({ type: 'Sphere' })
  const oceanGrad = ctx.createRadialGradient(cx - R * 0.2, cy - R * 0.2, 0, cx, cy, R)
  oceanGrad.addColorStop(0, '#0d3a5c')
  oceanGrad.addColorStop(0.5, '#072240')
  oceanGrad.addColorStop(1, '#030f1e')
  ctx.fillStyle = oceanGrad
  ctx.fill()

  // Ocean border glow
  ctx.beginPath()
  path({ type: 'Sphere' })
  ctx.strokeStyle = 'rgba(0,150,255,0.25)'
  ctx.lineWidth = 2
  ctx.stroke()

  // Countries
  if (geojson) {
    geojson.features.forEach(feat => {
      const code = feat.properties.code
      const country = COUNTRIES.find(c => c.code === code)
      const isHovered = code === hoveredCode
      const isSelected = code === selectedCode

      ctx.beginPath()
      path(feat)

      if (country) {
        const sig = country.signal
        if (isSelected) {
          ctx.fillStyle = sig === 'BUY' ? 'rgba(0,232,122,0.55)' : sig === 'SELL' ? 'rgba(255,74,74,0.55)' : 'rgba(255,180,0,0.55)'
        } else if (isHovered) {
          ctx.fillStyle = sig === 'BUY' ? 'rgba(0,232,122,0.35)' : sig === 'SELL' ? 'rgba(255,74,74,0.35)' : 'rgba(255,180,0,0.35)'
        } else {
          ctx.fillStyle = sig === 'BUY' ? 'rgba(0,180,80,0.22)' : sig === 'SELL' ? 'rgba(200,50,50,0.22)' : 'rgba(200,140,0,0.22)'
        }
      } else {
        ctx.fillStyle = isHovered ? 'rgba(40,100,160,0.4)' : 'rgba(20,60,110,0.3)'
      }
      ctx.fill()

      ctx.beginPath()
      path(feat)
      if (isSelected) {
        ctx.strokeStyle = country ? SIGNAL_COLORS[country.signal] : '#4af'
        ctx.lineWidth = 2
        ctx.shadowColor = country ? SIGNAL_COLORS[country.signal] : '#4af'
        ctx.shadowBlur = 8
      } else if (isHovered) {
        ctx.strokeStyle = country ? SIGNAL_COLORS[country.signal] : '#4af'
        ctx.lineWidth = 1.5
        ctx.shadowColor = country ? SIGNAL_COLORS[country.signal] : '#4af'
        ctx.shadowBlur = 6
      } else {
        ctx.strokeStyle = 'rgba(80,180,220,0.35)'
        ctx.lineWidth = 0.5
        ctx.shadowBlur = 0
      }
      ctx.stroke()
      ctx.shadowBlur = 0
    })
  }

  // Atmosphere
  const atmoGrad = ctx.createRadialGradient(cx, cy, R * 0.95, cx, cy, R * 1.08)
  atmoGrad.addColorStop(0, 'rgba(0,100,255,0.08)')
  atmoGrad.addColorStop(0.5, 'rgba(0,60,180,0.05)')
  atmoGrad.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.beginPath()
  ctx.arc(cx, cy, R * 1.08, 0, Math.PI * 2)
  ctx.fillStyle = atmoGrad
  ctx.fill()

  // Shine
  const shineGrad = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.35, 0, cx, cy, R)
  shineGrad.addColorStop(0, 'rgba(255,255,255,0.07)')
  shineGrad.addColorStop(0.4, 'rgba(255,255,255,0.02)')
  shineGrad.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.beginPath()
  ctx.arc(cx, cy, R, 0, Math.PI * 2)
  ctx.fillStyle = shineGrad
  ctx.fill()
}

function getProjection(canvas, rotation) {
  const R = Math.min(canvas.width, canvas.height) * 0.42
  return geoOrthographic()
    .scale(R)
    .translate([canvas.width / 2, canvas.height / 2])
    .rotate(rotation)
    .clipAngle(90)
}

function findCountryAtMouse(e, canvas, geojson, rotation) {
  if (!geojson) return null
  const rect = canvas.getBoundingClientRect()
  const x = (e.clientX - rect.left) * (canvas.width / rect.width)
  const y = (e.clientY - rect.top) * (canvas.height / rect.height)
  const projection = getProjection(canvas, rotation)
  const coords = projection.invert([x, y])
  if (!coords) return null
  for (const f of geojson.features) {
    if (geoContains(f, coords)) return f
  }
  return null
}

export default function Globe({ onCountryClick }) {
  const mountRef = useRef(null)
  const stateRef = useRef({
    rotation: [0, -20],
    isDragging: false,
    prevMouse: { x: 0, y: 0 },
    hoveredCode: null,
    selectedCode: null,
    geojson: null,
    animId: null,
    autoRotate: true
  })

  useEffect(() => {
    const mount = mountRef.current
    const W = mount.clientWidth
    const H = mount.clientHeight || W * 0.75

    const canvas = document.createElement('canvas')
    canvas.width = W
    canvas.height = H
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    canvas.style.display = 'block'
    mount.appendChild(canvas)

    const s = stateRef.current

    // Load world data
    fetch(GEOJSON_URL)
      .then(r => r.json())
      .then(topology => {
        const countries = feature(topology, topology.objects.countries)
        countries.features = countries.features.map(f => ({
          ...f,
          properties: {
            ...f.properties,
            code: ISO_MAP[String(f.id).padStart(3, '0')] || null
          }
        }))
        s.geojson = countries
      })
      .catch(console.error)

    const onMouseDown = e => {
      s.isDragging = true
      s.autoRotate = false
      s.prevMouse = { x: e.clientX, y: e.clientY }
    }
    const onMouseUp = () => { s.isDragging = false }

   // Create tooltip div
    const tooltip = document.createElement('div')
    tooltip.style.cssText = `
      position: fixed; pointer-events: none; display: none; z-index: 999;
      background: rgba(5,12,28,0.92); border: 1px solid #1a4a80;
      border-radius: 6px; padding: 7px 13px;
      font-family: 'Rajdhani', sans-serif;
    `
    document.body.appendChild(tooltip)

    const onMouseMove = e => {
      if (s.isDragging) {
        s.rotation[0] += (e.clientX - s.prevMouse.x) * 0.3
        s.rotation[1] -= (e.clientY - s.prevMouse.y) * 0.3
        s.rotation[1] = Math.max(-85, Math.min(85, s.rotation[1]))
        s.prevMouse = { x: e.clientX, y: e.clientY }
        tooltip.style.display = 'none'
        return
      }
      const f = findCountryAtMouse(e, canvas, s.geojson, s.rotation)
      const newCode = f?.properties?.code || null
      if (newCode !== s.hoveredCode) s.hoveredCode = newCode
      canvas.style.cursor = newCode ? 'pointer' : 'grab'

      if (newCode) {
        const country = COUNTRIES.find(c => c.code === newCode)
        const signalColor = country ? SIGNAL_COLORS[country.signal] : '#4a9adf'
        tooltip.innerHTML = `
          <div style="font-size:13px;font-weight:600;color:#e0f0ff;">
            ${country ? country.flag + ' ' : ''}${country ? country.name : newCode.toUpperCase()}
          </div>
          ${country ? `
            <div style="font-size:11px;color:${signalColor};letter-spacing:1px;margin-top:2px;">
              ${country.signal} · ${country.index} ${country.indexVal}
            </div>
          ` : ''}
        `
        tooltip.style.display = 'block'
        tooltip.style.left = (e.clientX + 14) + 'px'
        tooltip.style.top = (e.clientY - 36) + 'px'
      } else {
        tooltip.style.display = 'none'
      }
    }

    const onClick = e => {
      const f = findCountryAtMouse(e, canvas, s.geojson, s.rotation)
      if (!f) return
      const code = f.properties.code
      const country = COUNTRIES.find(c => c.code === code)
      if (country) {
        s.selectedCode = code
        onCountryClick(country)
      }
    }

    const onWheel = e => e.preventDefault()

    canvas.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mouseup', onMouseUp)
    canvas.addEventListener('mousemove', onMouseMove)
    canvas.addEventListener('click', onClick)
    canvas.addEventListener('wheel', onWheel, { passive: false })

    const render = () => {
      if (s.autoRotate) s.rotation[0] += 0.1
      drawGlobe({
        canvas,
        geojson: s.geojson,
        rotation: s.rotation,
        hoveredCode: s.hoveredCode,
        selectedCode: s.selectedCode
      })
      s.animId = requestAnimationFrame(render)
    }
    render()

    return () => {
      cancelAnimationFrame(s.animId)
      canvas.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
      canvas.removeEventListener('mousemove', onMouseMove)
      canvas.removeEventListener('click', onClick)
      canvas.removeEventListener('wheel', onWheel)
      if (mount.contains(canvas)) mount.removeChild(canvas)
      if (document.body.contains(tooltip)) document.body.removeChild(tooltip)  
    }
  }, [])

  return <div ref={mountRef} style={{ width: '100%', height: '100%' }} />
}