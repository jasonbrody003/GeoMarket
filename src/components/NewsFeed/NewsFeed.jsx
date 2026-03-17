import { useEffect, useState } from 'react'
import { fetchNews } from '../../services/api'

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}

function NewsCard({ article, index }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div
      style={{
        borderBottom: '1px solid #0a1e38',
        transition: 'background 0.15s',
        background: expanded ? 'rgba(10,40,80,0.35)' : 'transparent',
      }}
    >
      {/* Header row - always visible */}
      <div
        onClick={() => setExpanded(e => !e)}
        style={{ padding: '14px 16px', cursor: 'pointer' }}
        onMouseEnter={e => { if (!expanded) e.currentTarget.parentElement.style.background = 'rgba(10,40,80,0.25)' }}
        onMouseLeave={e => { if (!expanded) e.currentTarget.parentElement.style.background = 'transparent' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
          <span style={{ fontSize: 10, color: '#1a6abf', letterSpacing: 1, fontWeight: 600 }}>
            {article.source?.name?.toUpperCase()}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 10, color: '#2a5a8f' }}>{timeAgo(article.publishedAt)}</span>
            <span style={{
              fontSize: 10, color: '#2a5a8f',
              transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s', display: 'inline-block'
            }}>▼</span>
          </div>
        </div>
        <div style={{ fontSize: 13, color: '#c0d8f0', lineHeight: 1.5 }}>
          {article.title}
        </div>
      </div>

      {/* Expanded content */}
      {expanded && (
        <div style={{ padding: '0 16px 14px', borderTop: '1px solid #0a2a48' }}>
          <div style={{ fontSize: 12, color: '#6a9abf', lineHeight: 1.7, marginTop: 10 }}>
            {article.description || 'No further details available.'}
          </div>
          {article.content && (
            <div style={{ fontSize: 12, color: '#4a7a9f', lineHeight: 1.7, marginTop: 8 }}>
              {article.content.replace(/\[\+\d+ chars\]/, '').trim()}
            </div>
          )}
          <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
            {article.url && article.url !== '#' && (
                <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: 11, color: '#4a9adf',
                  border: '1px solid #1a4a80',
                  borderRadius: 4, padding: '4px 10px',
                  textDecoration: 'none', letterSpacing: 1,
                  transition: 'all 0.15s'
                }}
                onMouseEnter={e => { e.target.style.background = 'rgba(30,90,180,0.2)' }}
                onMouseLeave={e => { e.target.style.background = 'transparent' }}
              >
                READ FULL ARTICLE ↗
              </a>
            )}
            <button
              onClick={() => setExpanded(false)}
              style={{
                fontSize: 11, color: '#2a5a8f',
                background: 'transparent', border: '1px solid #0d2a4a',
                borderRadius: 4, padding: '4px 10px',
                cursor: 'pointer', letterSpacing: 1
              }}
            >
              COLLAPSE ↑
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default function NewsFeed({ country }) {
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!country) return
    setLoading(true)
    setNews([])
    fetchNews(country.code, country.name)
      .then(articles => setNews(articles))
      .finally(() => setLoading(false))
  }, [country])

  if (!country) return (
    <div style={{ padding: 24, color: '#2a5a8f', fontSize: 12, letterSpacing: 1, textAlign: 'center', marginTop: 40 }}>
      CLICK A COUNTRY ON THE GLOBE<br />TO VIEW NEWS
    </div>
  )

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '14px 16px', borderBottom: '1px solid #0d2a4a', flexShrink: 0 }}>
        <div style={{ fontSize: 11, color: '#3a7abf', letterSpacing: 2 }}>LIVE NEWS FEED</div>
        <div style={{ fontSize: 15, fontWeight: 600, color: '#e0f0ff', marginTop: 2 }}>
          {country.flag} {country.name}
        </div>
      </div>

      <div style={{ overflowY: 'auto', flex: 1 }}>
        {loading && (
          <div style={{ padding: 24, color: '#3a7abf', fontSize: 12, letterSpacing: 1, textAlign: 'center' }}>
            FETCHING NEWS...
          </div>
        )}
        {!loading && news.map((article, i) => (
          <NewsCard key={i} article={article} index={i} />
        ))}
      </div>
    </div>
  )
}