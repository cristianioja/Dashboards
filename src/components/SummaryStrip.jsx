import { motion } from 'framer-motion'
import { FileText, Rows3, Hash, CalendarRange } from 'lucide-react'
import MetricCard from './MetricCard'
import { aggregateMetrics } from '../utils/csvParser'

export default function SummaryStrip({ files }) {
  const metrics = aggregateMetrics(files)

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      style={{
        overflowX: 'auto',
        paddingBottom: '4px',
      }}
    >
      <div style={{ display: 'flex', gap: '12px', minWidth: 'max-content' }}>
        <MetricCard
          icon={FileText}
          value={metrics.totalFiles}
          label="Files Loaded"
        />
        <MetricCard
          icon={Rows3}
          value={metrics.totalRows}
          label="Total Rows"
        />
        <MetricCard
          icon={Hash}
          value={metrics.numericColCount}
          label="Numeric Columns"
        />
        {metrics.dateRange && (
          <MetricCard
            icon={CalendarRange}
            value={`${metrics.dateRange.min}`}
            label={`Date Range to ${metrics.dateRange.max}`}
            formatter={(v) => v}
          />
        )}
      </div>
    </motion.div>
  )
}
