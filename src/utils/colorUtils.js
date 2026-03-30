// Primary palette derived from #34668a
export const CHART_COLORS = [
  '#34668a',
  '#4a8ab5',
  '#6b8fa8',
  '#2ecc71',
  '#5aadcb',
  '#1a4d6e',
  '#85b8d1',
  '#a8d4e6',
  '#2980b9',
  '#1abc9c',
]

export const CHART_COLORS_LIGHT = [
  'rgba(52,102,138,0.7)',
  'rgba(74,138,181,0.7)',
  'rgba(107,143,168,0.7)',
  'rgba(46,204,113,0.7)',
  'rgba(90,173,203,0.7)',
  'rgba(26,77,110,0.7)',
  'rgba(133,184,209,0.7)',
  'rgba(168,212,230,0.7)',
  'rgba(41,128,185,0.7)',
  'rgba(26,188,156,0.7)',
]

export function getChartColor(index) {
  return CHART_COLORS[index % CHART_COLORS.length]
}

export function getChartColorLight(index) {
  return CHART_COLORS_LIGHT[index % CHART_COLORS_LIGHT.length]
}

export function positiveColor(value) {
  return value >= 0 ? '#2ecc71' : '#e74c3c'
}

export function positiveBg(value) {
  return value >= 0
    ? 'rgba(46,204,113,0.12)'
    : 'rgba(231,76,60,0.12)'
}

export function positiveText(value) {
  return value >= 0 ? '#27ae60' : '#c0392b'
}

export function formatNumber(value) {
  if (value == null) return '—'
  if (Math.abs(value) >= 1_000_000) return (value / 1_000_000).toFixed(1) + 'M'
  if (Math.abs(value) >= 1_000) return (value / 1_000).toFixed(1) + 'K'
  return Number(value).toLocaleString(undefined, { maximumFractionDigits: 2 })
}

export function formatPct(value) {
  if (value == null) return '—'
  const sign = value >= 0 ? '+' : ''
  return `${sign}${value.toFixed(1)}%`
}
