import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [err, setErr] = useState(null);

  useEffect(() => {
    const fetchMe = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          window.location.href = '/login';
          return;
        }
        const res = await api.get('/api/auth/me', { headers: { Authorization: `Bearer ${token}` } });
        setUser(res.data);
      } catch (e) {
        setErr('Failed to fetch user');
      }
    };
    fetchMe();
  }, []);

  if (err) return <div>{err}</div>;
  if (!user) return <div>Loading...</div>;

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Welcome, {user.name} ({user.email})</p>
    </div>
  );
}
