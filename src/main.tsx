import React from 'react'
import ReactDOM from 'react-dom/client'
import { PortfolioSection } from '../PortfolioSection'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: '24px' }}>
      <h1>Apdailos darbai — Andrejus</h1>
      <PortfolioSection />
    </main>
  </React.StrictMode>,
)
