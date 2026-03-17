export const COUNTRIES = [
  { name:"United States", flag:"🇺🇸", region:"AMERICAS", lat:38, lon:-97, index:"S&P 500", indexVal:"5,842", change:"+1.2%", changeNum:1.2, gdp:"$27.4T", inf:"3.1%", mcap:"$46.2T", signal:"BUY", currency:"USD", code:"us" },
  { name:"China", flag:"🇨🇳", region:"ASIA PACIFIC", lat:35, lon:105, index:"SSE Comp.", indexVal:"3,210", change:"-0.8%", changeNum:-0.8, gdp:"$18.6T", inf:"0.2%", mcap:"$9.1T", signal:"HOLD", currency:"CNY", code:"cn" },
  { name:"Japan", flag:"🇯🇵", region:"ASIA PACIFIC", lat:36, lon:138, index:"Nikkei 225", indexVal:"38,720", change:"+0.5%", changeNum:0.5, gdp:"$4.2T", inf:"2.8%", mcap:"$6.5T", signal:"BUY", currency:"JPY", code:"jp" },
  { name:"Germany", flag:"🇩🇪", region:"EUROPE", lat:51, lon:10, index:"DAX 40", indexVal:"17,890", change:"-0.3%", changeNum:-0.3, gdp:"$4.4T", inf:"2.4%", mcap:"$2.3T", signal:"HOLD", currency:"EUR", code:"de" },
  { name:"United Kingdom", flag:"🇬🇧", region:"EUROPE", lat:54, lon:-2, index:"FTSE 100", indexVal:"7,680", change:"+0.2%", changeNum:0.2, gdp:"$3.1T", inf:"3.4%", mcap:"$3.1T", signal:"HOLD", currency:"GBP", code:"gb" },
  { name:"India", flag:"🇮🇳", region:"ASIA PACIFIC", lat:20, lon:78, index:"SENSEX", indexVal:"72,510", change:"+1.8%", changeNum:1.8, gdp:"$3.7T", inf:"4.8%", mcap:"$4.3T", signal:"BUY", currency:"INR", code:"in" },
  { name:"France", flag:"🇫🇷", region:"EUROPE", lat:46, lon:2, index:"CAC 40", indexVal:"7,420", change:"-0.5%", changeNum:-0.5, gdp:"$3.0T", inf:"2.9%", mcap:"$2.8T", signal:"SELL", currency:"EUR", code:"fr" },
  { name:"Brazil", flag:"🇧🇷", region:"AMERICAS", lat:-10, lon:-55, index:"IBOVESPA", indexVal:"128,400", change:"+0.9%", changeNum:0.9, gdp:"$2.1T", inf:"4.6%", mcap:"$1.0T", signal:"HOLD", currency:"BRL", code:"br" },
  { name:"Canada", flag:"🇨🇦", region:"AMERICAS", lat:60, lon:-96, index:"S&P/TSX", indexVal:"21,340", change:"+0.4%", changeNum:0.4, gdp:"$2.1T", inf:"2.8%", mcap:"$3.4T", signal:"BUY", currency:"CAD", code:"ca" },
  { name:"South Korea", flag:"🇰🇷", region:"ASIA PACIFIC", lat:36, lon:128, index:"KOSPI", indexVal:"2,580", change:"-1.1%", changeNum:-1.1, gdp:"$1.7T", inf:"2.3%", mcap:"$1.8T", signal:"SELL", currency:"KRW", code:"kr" },
  { name:"Australia", flag:"🇦🇺", region:"ASIA PACIFIC", lat:-25, lon:134, index:"ASX 200", indexVal:"7,920", change:"+0.6%", changeNum:0.6, gdp:"$1.7T", inf:"3.6%", mcap:"$2.1T", signal:"BUY", currency:"AUD", code:"au" },
  { name:"Russia", flag:"🇷🇺", region:"EUROPE", lat:60, lon:90, index:"MOEX", indexVal:"3,240", change:"-2.1%", changeNum:-2.1, gdp:"$2.2T", inf:"7.4%", mcap:"$0.6T", signal:"SELL", currency:"RUB", code:"ru" },
  { name:"Saudi Arabia", flag:"🇸🇦", region:"MIDDLE EAST", lat:24, lon:45, index:"Tadawul", indexVal:"11,820", change:"+1.1%", changeNum:1.1, gdp:"$1.1T", inf:"1.6%", mcap:"$2.9T", signal:"BUY", currency:"SAR", code:"sa" },
  { name:"South Africa", flag:"🇿🇦", region:"AFRICA", lat:-29, lon:25, index:"JSE Top 40", indexVal:"68,200", change:"+0.3%", changeNum:0.3, gdp:"$0.4T", inf:"5.1%", mcap:"$1.1T", signal:"HOLD", currency:"ZAR", code:"za" },
  { name:"Mexico", flag:"🇲🇽", region:"AMERICAS", lat:23, lon:-102, index:"IPC BMV", indexVal:"53,400", change:"+0.7%", changeNum:0.7, gdp:"$1.3T", inf:"4.2%", mcap:"$0.4T", signal:"HOLD", currency:"MXN", code:"mx" },
  { name:"Indonesia", flag:"🇮🇩", region:"ASIA PACIFIC", lat:-2, lon:118, index:"IDX Comp.", indexVal:"7,340", change:"+1.3%", changeNum:1.3, gdp:"$1.4T", inf:"2.7%", mcap:"$0.7T", signal:"BUY", currency:"IDR", code:"id" },
  { name:"Turkey", flag:"🇹🇷", region:"EUROPE", lat:39, lon:35, index:"BIST 100", indexVal:"9,820", change:"-0.9%", changeNum:-0.9, gdp:"$1.1T", inf:"65.2%", mcap:"$0.2T", signal:"SELL", currency:"TRY", code:"tr" },
  { name:"Switzerland", flag:"🇨🇭", region:"EUROPE", lat:47, lon:8, index:"SMI", indexVal:"11,540", change:"+0.3%", changeNum:0.3, gdp:"$0.9T", inf:"1.1%", mcap:"$1.8T", signal:"BUY", currency:"CHF", code:"ch" },
  { name:"Netherlands", flag:"🇳🇱", region:"EUROPE", lat:52, lon:5, index:"AEX", indexVal:"872", change:"-0.2%", changeNum:-0.2, gdp:"$1.1T", inf:"2.7%", mcap:"$1.2T", signal:"HOLD", currency:"EUR", code:"nl" },
  { name:"Singapore", flag:"🇸🇬", region:"ASIA PACIFIC", lat:1, lon:104, index:"STI", indexVal:"3,320", change:"+0.8%", changeNum:0.8, gdp:"$0.5T", inf:"2.4%", mcap:"$0.7T", signal:"BUY", currency:"SGD", code:"sg" },
]

export const SIGNAL_COLORS = {
  BUY: "#00e87a",
  HOLD: "#ffb400",
  SELL: "#ff4a4a"
}