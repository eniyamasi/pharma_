import React from 'react'

export default function Home() {
  const token = localStorage.getItem('token')
  return (
    <main>
      <h1>Welcome</h1>
      {token ? <p>You are logged in.</p> : <p>Please log in or sign up.</p>}
    </main>
  )
}
