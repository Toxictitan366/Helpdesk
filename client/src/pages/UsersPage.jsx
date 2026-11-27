import { useEffect, useState } from 'react';
import { api } from '../api.js';

export default function UsersPage({ currentUser }) {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/users').then(setUsers).catch((err) => setError(err.message));
  }, []);

  const changeRole = async (id, role) => {
    setError('');
    try {
      const updated = await api(`/users/${id}/role`, { method: 'PATCH', body: { role } });
      setUsers((list) => list.map((u) => (u._id === id ? updated : u)));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="card">
      <h2>Users</h2>
      {error && <p className="error">{error}</p>}
      {users.map((u) => (
        <div key={u._id} className="row">
          <span>{u.name} — {u.email}</span>
          <select
            value={u.role}
            disabled={u._id === currentUser.id}
            onChange={(e) => changeRole(u._id, e.target.value)}
          >
            <option>student</option>
            <option>staff</option>
            <option>admin</option>
          </select>
        </div>
      ))}
    </section>
  );
}
