import React, { useState } from 'react';
import api from '../services/api';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [msg, setMsg] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg(null);
    try {
      const res = await api.post('/api/auth/login', form);
      setMsg({ type: 'success', text: 'Login successful.' });
      localStorage.setItem('token', res.data.token);
      window.location.href = '/dashboard';
    } catch (err) {
      const text = err?.response?.data?.message || 'Login failed';
      setMsg({ type: 'error', text });
    }
  };

  return (
    <div>
      <h2>Login</h2>
      {msg && <div style={{ color: msg.type === 'error' ? 'red' : 'green' }}>{msg.text}</div>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </div>
        <div>
          <label>Password</label>
          <input name="password" type="password" value={form.password} onChange={handleChange} required />
        </div>
        <button type="submit">Log in</button>
      </form>
    </div>
  );
}
