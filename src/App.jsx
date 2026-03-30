import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import UploadPage from './components/UploadPage'
import Dashboard from './components/Dashboard'
import './index.css'

export default function App() {
  const [files, setFiles] = useState([])
  const [activeView, setActiveView] = useState('upload')

  function handleFilesAdded(newDatasets) {
    setFiles((prev) => [...prev, ...newDatasets])
    setActiveView('dashboard')
  }

  function handleAddMoreFiles(newDatasets) {
    setFiles((prev) => [...prev, ...newDatasets])
  }

  function handleRemoveFile(id) {
    setFiles((prev) => {
      const next = prev.filter((f) => f.id !== id)
      if (next.length === 0) setActiveView('upload')
      return next
    })
  }

  function handleGoToUpload() {
    setActiveView('upload')
    setFiles([])
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <AnimatePresence mode="wait">
        {activeView === 'upload' ? (
          <motion.div
            key="upload"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            <UploadPage
              existingFiles={files}
              onFilesAdded={handleFilesAdded}
            />
          </motion.div>
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            <Dashboard
              files={files}
              onAddFiles={handleAddMoreFiles}
              onRemoveFile={handleRemoveFile}
              onReset={handleGoToUpload}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
