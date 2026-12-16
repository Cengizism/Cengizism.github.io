import { useState, useEffect, useRef } from 'react'
import ParticleBackground from './components/ParticleBackground'
import Card from './components/Card'

export default function App() {
  return (
    <div style={{ 
      width: '100%', 
      height: '100vh', 
      background: '#fafafa', 
      position: 'relative', 
      overflow: 'hidden',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    }}>
      <ParticleBackground />
      <Card />
    </div>
  )
}
