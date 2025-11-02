import React from 'react'
import { Link } from 'react-router-dom'

export default function Nav() {
  const token = localStorage.getItem('token')
  return (
    <nav style={{ padding: 12, borderBottom: '1px solid #ddd', marginBottom: 12 }}>
      <Link to="/" style={{ marginRight: 12 }}>Home</Link>
      {token ? (
        <button onClick={() => { localStorage.removeItem('token'); window.location.reload() }}>Log out</button>
      ) : (
        <>
          <Link to="/login" style={{ marginRight: 8 }}>Log in</Link>
          <Link to="/signup">Sign up</Link>
        </>
      )}
    </nav>
  )
}
