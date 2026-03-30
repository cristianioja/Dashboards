import { motion } from 'framer-motion'
import { formatNumber, formatPct, positiveBg, positiveText } from '../utils/colorUtils'

export default function MetricCard({ icon: Icon, value, label, trend, formatter }) {
  const displayValue = formatter ? formatter(value) : formatNumber(value)

  return (
    <motion.div
      whileHover={{ scale: 1.03, boxShadow: '0 12px 40px rgba(52,102,138,0.18)' }}
      className="glass"
      style={{
        padding: '20px 24px',
        minWidth: '180px',
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        cursor: 'default',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{
          width: '38px', height: '38px', borderRadius: '10px',
          background: 'rgba(52,102,138,0.1)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {Icon && <Icon size={18} color="#34668a" />}
        </div>
        {trend != null && (
          <span style={{
            fontSize: '0.75rem',
            fontWeight: 700,
            padding: '3px 8px',
            borderRadius: '20px',
            background: positiveBg(trend),
            color: positiveText(trend),
          }}>
            {formatPct(trend)}
          </span>
        )}
      </div>
      <div>
        <div style={{
          fontSize: '1.7rem',
          fontWeight: 800,
          color: '#34668a',
          lineHeight: 1.1,
          letterSpacing: '-0.02em',
        }}>
          {displayValue}
        </div>
        <div style={{ color: '#6b8fa8', fontSize: '0.82rem', marginTop: '3px', fontWeight: 500 }}>
          {label}
        </div>
      </div>
    </motion.div>
  )
}
