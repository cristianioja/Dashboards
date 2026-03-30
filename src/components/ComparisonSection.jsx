import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, TrendingUp } from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts'
import { detectYOYData } from '../utils/csvParser'
import { getChartColor, formatNumber, formatPct, positiveBg, positiveText } from '../utils/colorUtils'

export default function ComparisonSection({ files }) {
  const yoyDatasets = detectYOYData(files)
  const [open, setOpen] = useState(true)

  if (yoyDatasets.length === 0) return null

  return (
    <div>
      <button
        onClick={() => setOpen((v) => !v)}
        style={{
          background: 'none', border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: '8px',
          marginBottom: '12px', padding: 0,
        }}
      >
        <TrendingUp size={18} color="#34668a" />
        <span style={{ color: '#34668a', fontWeight: 700, fontSize: '1.05rem' }}>
          Year-on-Year Comparison
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          style={{ color: '#6b8fa8' }}
        >
          <ChevronDown size={16} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="yoy"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {yoyDatasets.map((yoy) => (
                <YOYCard key={yoy.datasetId} yoy={yoy} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function YOYCard({ yoy }) {
  const [selectedYears, setSelectedYears] = useState(yoy.years)

  function toggleYear(yr) {
    setSelectedYears((prev) =>
      prev.includes(yr) ? prev.filter((y) => y !== yr) : [...prev, yr]
    )
  }

  const activeYears = yoy.years.filter((y) => selectedYears.includes(y))

  // Build chart data: aggregate sum per year
  const chartData = activeYears.map((yr, i) => ({
    year: yr,
    value: yoy.yearSums[yr],
    fill: getChartColor(i),
  }))

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass"
      style={{ padding: '20px' }}
    >
      <div style={{ marginBottom: '16px' }}>
        <div style={{ color: '#34668a', fontWeight: 700, marginBottom: '12px', fontSize: '0.95rem' }}>
          {yoy.filename}
        </div>
        {/* Year toggles */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {yoy.years.map((yr, i) => {
            const active = selectedYears.includes(yr)
            return (
              <motion.button
                key={yr}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => toggleYear(yr)}
                style={{
                  padding: '5px 14px',
                  borderRadius: '20px',
                  border: `2px solid ${active ? getChartColor(i) : 'rgba(52,102,138,0.2)'}`,
                  background: active ? getChartColor(i) : 'transparent',
                  color: active ? '#fff' : '#6b8fa8',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                {yr}
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Bar chart */}
      {activeYears.length > 0 && (
        <div style={{ height: '220px', marginBottom: '16px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(52,102,138,0.08)" />
              <XAxis
                dataKey="year"
                tick={{ fill: '#6b8fa8', fontSize: 12 }}
                axisLine={{ stroke: 'rgba(52,102,138,0.15)' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: '#6b8fa8', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => formatNumber(v)}
              />
              <Tooltip
                contentStyle={{
                  background: 'rgba(255,255,255,0.9)',
                  border: '1px solid rgba(52,102,138,0.15)',
                  borderRadius: '10px',
                  boxShadow: '0 4px 16px rgba(52,102,138,0.1)',
                  color: '#34668a',
                }}
                formatter={(v) => [formatNumber(v), 'Total']}
              />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {chartData.map((entry, i) => (
                  <rect key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Pct change table */}
      {Object.keys(yoy.pctChanges).length > 0 && (
        <div style={{ overflowX: 'auto' }}>
          <div style={{ color: '#6b8fa8', fontSize: '0.75rem', fontWeight: 600, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Period Changes
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {Object.entries(yoy.pctChanges).map(([period, pct]) => {
              const [fromYr, toYr] = period.split('→')
              if (!selectedYears.includes(fromYr) || !selectedYears.includes(toYr)) return null
              return (
                <div
                  key={period}
                  className="glass-inner"
                  style={{ padding: '10px 16px', minWidth: '140px' }}
                >
                  <div style={{ color: '#6b8fa8', fontSize: '0.75rem', marginBottom: '4px' }}>
                    {period}
                  </div>
                  <div style={{
                    fontSize: '1.1rem',
                    fontWeight: 800,
                    padding: '3px 8px',
                    borderRadius: '8px',
                    display: 'inline-block',
                    background: pct != null ? positiveBg(pct) : 'transparent',
                    color: pct != null ? positiveText(pct) : '#6b8fa8',
                  }}>
                    {pct != null ? formatPct(pct) : '—'}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </motion.div>
  )
}
