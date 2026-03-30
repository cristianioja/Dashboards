import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, BarChart2, TrendingUp, PieChart as PieIcon } from 'lucide-react'
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts'
import { computeNumericStats } from '../utils/csvParser'
import { getChartColor, CHART_COLORS, formatNumber } from '../utils/colorUtils'

const CHART_TYPES = [
  { key: 'bar', label: 'Bar', Icon: BarChart2 },
  { key: 'line', label: 'Line', Icon: TrendingUp },
  { key: 'pie', label: 'Pie', Icon: PieIcon },
]

function buildChartData(dataset, labelCol, valueCols) {
  return dataset.rows.slice(0, 20).map((row) => {
    const entry = { _label: String(row[labelCol] ?? '').slice(0, 30) }
    for (const col of valueCols) {
      entry[col] = parseFloat(row[col]) || 0
    }
    return entry
  })
}

function ChartCard({ dataset, index }) {
  const [open, setOpen] = useState(true)
  const [chartType, setChartType] = useState('bar')

  const textCols = dataset.headers.filter((h) => dataset.columnTypes[h] === 'text')
  const numericCols = dataset.headers.filter((h) => dataset.columnTypes[h] === 'numeric')
  const dateCols = dataset.headers.filter((h) => dataset.columnTypes[h] === 'date')

  if (numericCols.length === 0) return null

  const labelCol = dateCols[0] || textCols[0] || dataset.headers[0]
  const valueCols = numericCols.slice(0, 4)

  const chartData = buildChartData(dataset, labelCol, valueCols)

  // Pie data: sum of first numeric col grouped by label
  const pieData = chartData.map((d, i) => ({
    name: d._label,
    value: d[valueCols[0]] || 0,
    fill: getChartColor(i),
  })).filter((d) => d.value > 0).slice(0, 8)

  const tooltipStyle = {
    contentStyle: {
      background: 'rgba(255,255,255,0.92)',
      border: '1px solid rgba(52,102,138,0.15)',
      borderRadius: '10px',
      boxShadow: '0 4px 16px rgba(52,102,138,0.1)',
      color: '#34668a',
      fontSize: '0.82rem',
    },
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.35 }}
      className="glass"
      style={{ padding: 0, overflow: 'hidden' }}
    >
      {/* Card header */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '12px',
        padding: '16px 20px',
        borderBottom: open ? '1px solid rgba(255,255,255,0.25)' : 'none',
      }}>
        <div style={{
          width: '36px', height: '36px', borderRadius: '10px',
          background: 'rgba(52,102,138,0.1)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          <BarChart2 size={18} color="#34668a" />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ color: '#34668a', fontWeight: 700, fontSize: '0.92rem' }}>
            {dataset.filename}
          </div>
          <div style={{ color: '#6b8fa8', fontSize: '0.78rem' }}>
            {valueCols.join(', ')}
          </div>
        </div>
        {/* Chart type toggle */}
        <div style={{ display: 'flex', gap: '4px', background: 'rgba(52,102,138,0.07)', borderRadius: '10px', padding: '3px' }}>
          {CHART_TYPES.map(({ key, label, Icon }) => (
            <motion.button
              key={key}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setChartType(key)}
              style={{
                background: chartType === key ? '#34668a' : 'transparent',
                border: 'none',
                borderRadius: '7px',
                padding: '5px 10px',
                cursor: 'pointer',
                color: chartType === key ? '#fff' : '#6b8fa8',
                fontSize: '0.75rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                transition: 'all 0.15s',
              }}
            >
              <Icon size={13} />
              {label}
            </motion.button>
          ))}
        </div>
        <motion.button
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setOpen((v) => !v)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6b8fa8', display: 'flex' }}
        >
          <ChevronDown size={18} />
        </motion.button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="chart"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ padding: '16px 20px 20px' }}>
              <ResponsiveContainer width="100%" height={260}>
                {chartType === 'bar' ? (
                  <BarChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 30 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(52,102,138,0.07)" />
                    <XAxis
                      dataKey="_label"
                      tick={{ fill: '#6b8fa8', fontSize: 11 }}
                      axisLine={{ stroke: 'rgba(52,102,138,0.12)' }}
                      tickLine={false}
                      angle={-30}
                      textAnchor="end"
                      interval={0}
                    />
                    <YAxis
                      tick={{ fill: '#6b8fa8', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={formatNumber}
                    />
                    <Tooltip {...tooltipStyle} formatter={(v) => formatNumber(v)} />
                    {valueCols.length > 1 && <Legend wrapperStyle={{ color: '#6b8fa8', fontSize: '0.78rem' }} />}
                    {valueCols.map((col, i) => (
                      <Bar key={col} dataKey={col} fill={getChartColor(i)} radius={[4, 4, 0, 0]} />
                    ))}
                  </BarChart>
                ) : chartType === 'line' ? (
                  <LineChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 30 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(52,102,138,0.07)" />
                    <XAxis
                      dataKey="_label"
                      tick={{ fill: '#6b8fa8', fontSize: 11 }}
                      axisLine={{ stroke: 'rgba(52,102,138,0.12)' }}
                      tickLine={false}
                      angle={-30}
                      textAnchor="end"
                      interval={0}
                    />
                    <YAxis
                      tick={{ fill: '#6b8fa8', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={formatNumber}
                    />
                    <Tooltip {...tooltipStyle} formatter={(v) => formatNumber(v)} />
                    {valueCols.length > 1 && <Legend wrapperStyle={{ color: '#6b8fa8', fontSize: '0.78rem' }} />}
                    {valueCols.map((col, i) => (
                      <Line
                        key={col}
                        type="monotone"
                        dataKey={col}
                        stroke={getChartColor(i)}
                        strokeWidth={2.5}
                        dot={{ fill: getChartColor(i), r: 3 }}
                        activeDot={{ r: 5 }}
                      />
                    ))}
                  </LineChart>
                ) : (
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      innerRadius={50}
                      paddingAngle={2}
                      label={({ name, percent }) => `${name.slice(0, 12)} ${(percent * 100).toFixed(0)}%`}
                      labelLine={{ stroke: 'rgba(52,102,138,0.3)' }}
                    >
                      {pieData.map((entry, i) => (
                        <Cell key={i} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip {...tooltipStyle} formatter={(v) => formatNumber(v)} />
                  </PieChart>
                )}
              </ResponsiveContainer>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function ChartsSection({ files }) {
  const chartsFiles = files.filter((ds) =>
    ds.headers.some((h) => ds.columnTypes[h] === 'numeric')
  )

  if (chartsFiles.length === 0) return null

  return (
    <div>
      <div style={{ color: '#34668a', fontWeight: 700, fontSize: '1.05rem', marginBottom: '12px' }}>
        Visualizations
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {chartsFiles.map((ds, i) => (
          <ChartCard key={ds.id} dataset={ds} index={i} />
        ))}
      </div>
    </div>
  )
}
