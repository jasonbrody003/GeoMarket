const ALPHA_VANTAGE_KEY = import.meta.env.VITE_ALPHA_VANTAGE_KEY
const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY

// Generate realistic mock chart data for a country
export function generateChartData(baseValue, days = 30) {
  const data = []
  let value = baseValue
  const now = new Date()
  for (let i = days; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(date.getDate() - i)
    const change = (Math.random() - 0.48) * (baseValue * 0.015)
    value = Math.max(value + change, baseValue * 0.7)
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      value: Math.round(value),
      volume: Math.round(Math.random() * 5000 + 1000),
    })
  }
  return data
}

// Generate sector performance data
export function generateSectorData(signal) {
  const sectors = ['Financials', 'Materials', 'Energy', 'Healthcare', 'Tech', 'Consumer', 'Utilities']
  return sectors.map(sector => {
    let change
    if (signal === 'BUY') change = (Math.random() * 3 + 0.2).toFixed(2)
    else if (signal === 'SELL') change = -(Math.random() * 3 + 0.2).toFixed(2)
    else change = ((Math.random() - 0.5) * 3).toFixed(2)
    return { sector, change: parseFloat(change) }
  })
}

// Fetch news from NewsAPI
export async function fetchNews(countryCode, countryName) {
  try {
    const query = encodeURIComponent(`${countryName} economy stock market finance`)
    const url = `https://newsapi.org/v2/everything?q=${query}&language=en&sortBy=publishedAt&pageSize=6&apiKey=${NEWS_API_KEY}`
    const res = await fetch(url)
    const data = await res.json()
    if (data.status === 'ok') return data.articles
    throw new Error(data.message)
  } catch (err) {
    console.warn('NewsAPI error, using mock data:', err.message)
    return getMockNews(countryName)
  }
}

// Mock news fallback
function getMockNews(countryName) {
  return [
    { title: `${countryName} central bank holds interest rates steady amid inflation concerns`, source: { name: 'Financial Times' }, publishedAt: new Date().toISOString(), url: '#', description: 'Policymakers decided to maintain current rates as they monitor global economic conditions.' },
    { title: `${countryName} equity markets surge on strong corporate earnings reports`, source: { name: 'Bloomberg' }, publishedAt: new Date(Date.now() - 3600000).toISOString(), url: '#', description: 'Major indices climbed as quarterly results exceeded analyst expectations across key sectors.' },
    { title: `Foreign investment flows into ${countryName} reach 5-year high`, source: { name: 'Reuters' }, publishedAt: new Date(Date.now() - 7200000).toISOString(), url: '#', description: 'Capital inflows signal growing investor confidence in the domestic economic outlook.' },
    { title: `${countryName} GDP growth forecast revised upward by IMF`, source: { name: 'The Economist' }, publishedAt: new Date(Date.now() - 86400000).toISOString(), url: '#', description: 'The International Monetary Fund cited stronger than expected consumer spending as a key driver.' },
    { title: `${countryName} tech sector leads market rally for second consecutive week`, source: { name: 'MarketWatch' }, publishedAt: new Date(Date.now() - 172800000).toISOString(), url: '#', description: 'Technology stocks outperformed broader indices amid positive sentiment around AI investment.' },
    { title: `Analysts bullish on ${countryName} commodities sector outlook for 2026`, source: { name: 'CNBC' }, publishedAt: new Date(Date.now() - 259200000).toISOString(), url: '#', description: 'Supply constraints and rising global demand expected to support prices through year end.' },
  ]
}
