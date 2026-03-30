import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, FileText } from 'lucide-react'
import { computeNumericStats } from '../utils/csvParser'
import { formatNumber } from '../utils/colorUtils'

const TYPE_COLORS = {
  numeric: { bg: 'rgba(52,102,138,0.12)', color: '#34668a' },
  date: { bg: 'rgba(46,204,113,0.12)', color: '#27ae60' },
  text: { bg: 'rgba(107,143,168,0.12)', color: '#6b8fa8' },
}

function ColumnBadge({ type }) {
  const style = TYPE_COLORS[type] || TYPE_COLORS.text
  return (
    <span style={{
      fontSize: '0.7rem',
      fontWeight: 600,
      padding: '2px 7px',
      borderRadius: '20px',
      background: style.bg,
      color: style.color,
      textTransform: 'capitalize',
    }}>
      {type}
    </span>
  )
}

function DatasetSection({ dataset, index }) {
  const [open, setOpen] = useState(index === 0)

  const previewRows = dataset.rows.slice(0, 10)
  const numericCols = dataset.headers.filter((h) => dataset.columnTypes[h] === 'numeric')

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.35 }}
      className="glass"
      style={{ overflow: 'hidden' }}
    >
      {/* Header */}
      <button
        onClick={() => setOpen((v) => !v)}
        style={{
          width: '100%',
          padding: '16px 20px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          textAlign: 'left',
        }}
      >
        <div style={{
          width: '38px', height: '38px', borderRadius: '10px',
          background: 'rgba(52,102,138,0.1)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          <FileText size={18} color="#34668a" />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ color: '#34668a', fontWeight: 700, fontSize: '0.95rem' }}>
            {dataset.filename}
          </div>
          <div style={{ color: '#6b8fa8', fontSize: '0.8rem', marginTop: '1px' }}>
            {dataset.rowCount.toLocaleString()} rows · {dataset.headers.length} columns
          </div>
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'flex-end', maxWidth: '200px' }}>
          {Object.entries(
            Object.values(dataset.columnTypes).reduce((acc, t) => {
              acc[t] = (acc[t] || 0) + 1
              return acc
            }, {})
          ).map(([type, count]) => (
            <span key={type} style={{
              fontSize: '0.72rem', fontWeight: 600,
              padding: '2px 8px', borderRadius: '20px',
              background: TYPE_COLORS[type]?.bg || TYPE_COLORS.text.bg,
              color: TYPE_COLORS[type]?.color || TYPE_COLORS.text.color,
            }}>
              {count} {type}
            </span>
          ))}
        </div>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          style={{ color: '#6b8fa8', flexShrink: 0 }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </button>

      {/* Expanded content */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ padding: '0 20px 20px' }}>
              {/* Column stats */}
              {numericCols.length > 0 && (
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ color: '#6b8fa8', fontSize: '0.78rem', fontWeight: 600, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Column Statistics
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {numericCols.slice(0, 8).map((col) => {
                      const stats = computeNumericStats(dataset.rows, col)
                      return (
                        <div key={col} className="glass-inner" style={{ padding: '10px 14px', minWidth: '140px' }}>
                          <div style={{ color: '#6b8fa8', fontSize: '0.72rem', fontWeight: 600, marginBottom: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {col}
                          </div>
                          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                            <span style={{ color: '#34668a', fontSize: '0.78rem' }}>
                              <span style={{ color: '#6b8fa8' }}>avg</span> {formatNumber(stats.avg)}
                            </span>
                            <span style={{ color: '#34668a', fontSize: '0.78rem' }}>
                              <span style={{ color: '#6b8fa8' }}>sum</span> {formatNumber(stats.sum)}
                            </span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Table preview */}
              <div style={{ color: '#6b8fa8', fontSize: '0.78rem', fontWeight: 600, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Data Preview (first {previewRows.length} rows)
              </div>
              <div style={{ overflowX: 'auto', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.3)' }}>
                <table
                  className="glass-table"
                  style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}
                >
                  <thead>
                    <tr>
                      {dataset.headers.map((h) => (
                        <th key={h} style={{
                          padding: '10px 14px',
                          textAlign: 'left',
                          background: 'rgba(52,102,138,0.07)',
                          color: '#34668a',
                          fontWeight: 700,
                          whiteSpace: 'nowrap',
                          borderBottom: '1px solid rgba(255,255,255,0.3)',
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            {h}
                            <ColumnBadge type={dataset.columnTypes[h]} />
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {previewRows.map((row, ri) => (
                      <tr key={ri}>
                        {dataset.headers.map((h) => (
                          <td key={h} style={{
                            padding: '8px 14px',
                            color: '#34668a',
                            borderBottom: '1px solid rgba(255,255,255,0.2)',
                            whiteSpace: 'nowrap',
                            maxWidth: '200px',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}>
                            {row[h] ?? '—'}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {dataset.rowCount > 10 && (
                <div style={{ color: '#6b8fa8', fontSize: '0.78rem', marginTop: '8px', textAlign: 'center' }}>
                  + {(dataset.rowCount - 10).toLocaleString()} more rows
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function DataGroupsSection({ files }) {
  return (
    <div>
      <div style={{ color: '#34668a', fontWeight: 700, fontSize: '1.05rem', marginBottom: '12px' }}>
        Datasets
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {files.map((ds, i) => (
          <DatasetSection key={ds.id} dataset={ds} index={i} />
        ))}
      </div>
    </div>
  )
}
