import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'

function Home(){
  return (
    <main>
      <h1>Pharma Guard</h1>
      <p>Welcome — basic scaffold.</p>
    </main>
  )
}

export default function App(){
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: 20 }}>
      <nav style={{ marginBottom: 12 }}>
        <Link to="/">Home</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home/>} />
      </Routes>
    </div>
  )
}
