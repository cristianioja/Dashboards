import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import CarouselShowcase from './CarouselShowcase.jsx'

createRoot(document.getElementById('cmprod-root')).render(
  <StrictMode>
    <CarouselShowcase />
  </StrictMode>,
)
