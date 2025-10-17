import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import './App.css'
import Header from './components/Header'
import About from './components/About'
import Music from './components/Music'
import Shows from './components/Shows'
import Contact from './components/Contact'

function App() {
  return (
    <>
      <Header />
      <About />
      <Music />
      <Shows />
      <Contact />
      <footer style={{ textAlign: 'center', padding: '2rem', color: '#aaa' }}>
        © 2025 Exologik. All Rights Reserved.
      </footer>
    </>
  )
}

export default App

