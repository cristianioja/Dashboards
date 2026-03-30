import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, FileText, X, ArrowRight, BarChart2 } from 'lucide-react'
import { parseCSVFile } from '../utils/csvParser'

export default function UploadPage({ existingFiles, onFilesAdded }) {
  const [pendingDatasets, setPendingDatasets] = useState([])
  const [dragging, setDragging] = useState(false)
  const [parsing, setParsing] = useState(false)
  const inputRef = useRef(null)

  const processFiles = useCallback(async (fileList) => {
    const files = Array.from(fileList).filter((f) => f.name.endsWith('.csv'))
    if (!files.length) return
    setParsing(true)
    try {
      const datasets = await Promise.all(files.map(parseCSVFile))
      setPendingDatasets((prev) => [...prev, ...datasets])
    } finally {
      setParsing(false)
    }
  }, [])

  function handleDrop(e) {
    e.preventDefault()
    setDragging(false)
    processFiles(e.dataTransfer.files)
  }

  function handleInputChange(e) {
    processFiles(e.target.files)
    e.target.value = ''
  }

  function removeDataset(id) {
    setPendingDatasets((prev) => prev.filter((d) => d.id !== id))
  }

  function handleExplore() {
    if (pendingDatasets.length > 0) {
      onFilesAdded(pendingDatasets)
    }
  }

  const allCount = existingFiles.length + pendingDatasets.length

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 16px',
        background: 'linear-gradient(135deg, #f5f4f0 0%, #e8edf2 100%)',
      }}
    >
      {/* Background blobs */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 0 }}>
        <div style={{
          position: 'absolute', top: '-80px', right: '-80px',
          width: '400px', height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(52,102,138,0.12) 0%, transparent 70%)',
        }} />
        <div style={{
          position: 'absolute', bottom: '-60px', left: '-60px',
          width: '350px', height: '350px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(46,204,113,0.08) 0%, transparent 70%)',
        }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '560px' }}
      >
        {/* Hero */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '64px',
              height: '64px',
              borderRadius: '18px',
              background: 'linear-gradient(135deg, #34668a, #4a8ab5)',
              marginBottom: '20px',
              boxShadow: '0 8px 24px rgba(52,102,138,0.3)',
            }}
          >
            <BarChart2 size={32} color="#fff" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            style={{
              fontSize: '2.4rem',
              fontWeight: 800,
              color: '#34668a',
              letterSpacing: '-0.03em',
              marginBottom: '8px',
            }}
          >
            CSV Dashboard
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            style={{ color: '#6b8fa8', fontSize: '1.05rem' }}
          >
            Combine, compare, and visualize your data
          </motion.p>
        </div>

        {/* Drop Zone */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25, duration: 0.4 }}
          className="glass"
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          style={{
            padding: '48px 32px',
            textAlign: 'center',
            cursor: 'pointer',
            border: dragging
              ? '2px dashed #34668a'
              : '2px dashed rgba(52,102,138,0.25)',
            background: dragging
              ? 'rgba(52,102,138,0.06)'
              : 'var(--glass-bg)',
            transition: 'all 0.2s ease',
            transform: dragging ? 'scale(1.01)' : 'scale(1)',
          }}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".csv"
            multiple
            onChange={handleInputChange}
            style={{ display: 'none' }}
          />
          <div
            style={{
              width: '56px', height: '56px', borderRadius: '50%',
              background: 'rgba(52,102,138,0.1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 16px',
            }}
          >
            <Upload size={24} color="#34668a" />
          </div>
          {parsing ? (
            <div>
              <div style={{ color: '#34668a', fontWeight: 600, marginBottom: '4px' }}>Parsing files…</div>
              <div style={{ color: '#6b8fa8', fontSize: '0.9rem' }}>Just a moment</div>
            </div>
          ) : (
            <>
              <div style={{ color: '#34668a', fontWeight: 600, fontSize: '1.05rem', marginBottom: '6px' }}>
                Drop CSV files here
              </div>
              <div style={{ color: '#6b8fa8', fontSize: '0.9rem' }}>
                or <span style={{ color: '#34668a', textDecoration: 'underline' }}>click to browse</span>
              </div>
              <div style={{ color: '#a0b4c3', fontSize: '0.8rem', marginTop: '8px' }}>
                Supports multiple .csv files
              </div>
            </>
          )}
        </motion.div>

        {/* File list */}
        <AnimatePresence>
          {pendingDatasets.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}
            >
              {pendingDatasets.map((ds) => (
                <motion.div
                  key={ds.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="glass-inner"
                  style={{
                    display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px',
                  }}
                >
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '10px',
                    background: 'rgba(52,102,138,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <FileText size={18} color="#34668a" />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{
                      color: '#34668a', fontWeight: 600, fontSize: '0.9rem',
                      whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                    }}>
                      {ds.filename}
                    </div>
                    <div style={{ color: '#6b8fa8', fontSize: '0.78rem' }}>
                      {ds.rowCount.toLocaleString()} rows · {ds.headers.length} columns
                    </div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); removeDataset(ds.id) }}
                    style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      padding: '4px', borderRadius: '6px', color: '#6b8fa8',
                      display: 'flex', alignItems: 'center',
                    }}
                  >
                    <X size={16} />
                  </button>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Explore button */}
        <AnimatePresence>
          {pendingDatasets.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={{ marginTop: '20px' }}
            >
              <motion.button
                whileHover={{ scale: 1.02, boxShadow: '0 12px 40px rgba(52,102,138,0.3)' }}
                whileTap={{ scale: 0.98 }}
                onClick={handleExplore}
                style={{
                  width: '100%',
                  padding: '14px 24px',
                  background: 'linear-gradient(135deg, #34668a, #4a8ab5)',
                  border: 'none',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '1rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: '0 8px 24px rgba(52,102,138,0.25)',
                }}
              >
                Explore Dashboard
                <ArrowRight size={18} />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
