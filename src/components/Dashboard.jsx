import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { BarChart2, Plus, X, Upload } from 'lucide-react'
import SummaryStrip from './SummaryStrip'
import DataGroupsSection from './DataGroupsSection'
import ComparisonSection from './ComparisonSection'
import ChartsSection from './ChartsSection'
import { parseCSVFile } from '../utils/csvParser'

export default function Dashboard({ files, onAddFiles, onRemoveFile, onReset }) {
  const [parsing, setParsing] = useState(false)
  const inputRef = useRef(null)

  async function handleFiles(fileList) {
    const csvFiles = Array.from(fileList).filter((f) => f.name.endsWith('.csv'))
    if (!csvFiles.length) return
    setParsing(true)
    try {
      const datasets = await Promise.all(csvFiles.map(parseCSVFile))
      onAddFiles(datasets)
    } finally {
      setParsing(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f5f4f0 0%, #e8edf2 100%)' }}>
      {/* Nav bar */}
      <div className="glass-nav" style={{ position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 24px',
          height: '60px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
        }}>
          <div style={{
            width: '34px', height: '34px', borderRadius: '10px',
            background: 'linear-gradient(135deg, #34668a, #4a8ab5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <BarChart2 size={18} color="#fff" />
          </div>
          <span style={{ color: '#34668a', fontWeight: 800, fontSize: '1.1rem', letterSpacing: '-0.02em' }}>
            CSV Dashboard
          </span>

          <div style={{
            padding: '3px 10px', borderRadius: '20px',
            background: 'rgba(52,102,138,0.1)',
            color: '#34668a', fontSize: '0.78rem', fontWeight: 700,
          }}>
            {files.length} {files.length === 1 ? 'file' : 'files'}
          </div>

          <div style={{ flex: 1 }} />

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => inputRef.current?.click()}
            disabled={parsing}
            style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '7px 16px',
              background: parsing ? 'rgba(52,102,138,0.1)' : 'linear-gradient(135deg, #34668a, #4a8ab5)',
              border: 'none',
              borderRadius: '10px',
              color: parsing ? '#6b8fa8' : '#fff',
              fontSize: '0.85rem',
              fontWeight: 700,
              cursor: parsing ? 'not-allowed' : 'pointer',
              boxShadow: parsing ? 'none' : '0 4px 12px rgba(52,102,138,0.25)',
            }}
          >
            <input
              ref={inputRef}
              type="file"
              accept=".csv"
              multiple
              onChange={(e) => { handleFiles(e.target.files); e.target.value = '' }}
              style={{ display: 'none' }}
            />
            {parsing ? (
              <span>Parsing…</span>
            ) : (
              <>
                <Plus size={15} />
                Add Files
              </>
            )}
          </motion.button>
        </div>
      </div>

      {/* Main content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: '28px' }}>

        {/* Summary strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <SummaryStrip files={files} />
        </motion.div>

        {/* File list with remove */}
        {files.length > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="glass"
            style={{ padding: '16px 20px' }}
          >
            <div style={{ color: '#6b8fa8', fontSize: '0.78rem', fontWeight: 600, marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Loaded Files
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {files.map((ds) => (
                <div
                  key={ds.id}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '6px',
                    padding: '5px 10px 5px 12px',
                    background: 'rgba(52,102,138,0.07)',
                    borderRadius: '20px',
                    color: '#34668a',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                  }}
                >
                  {ds.filename}
                  <button
                    onClick={() => onRemoveFile(ds.id)}
                    style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      padding: '1px', color: '#6b8fa8',
                      display: 'flex', alignItems: 'center',
                    }}
                  >
                    <X size={13} />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Charts */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <ChartsSection files={files} />
        </motion.div>

        {/* YoY comparison */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
        >
          <ComparisonSection files={files} />
        </motion.div>

        {/* Dataset previews */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <DataGroupsSection files={files} />
        </motion.div>

        {/* Footer */}
        <div style={{ textAlign: 'center', color: '#a0b4c3', fontSize: '0.78rem', paddingBottom: '24px' }}>
          CSV Dashboard — {files.length} {files.length === 1 ? 'file' : 'files'}, {files.reduce((s, f) => s + f.rowCount, 0).toLocaleString()} rows loaded
        </div>
      </div>
    </div>
  )
}
