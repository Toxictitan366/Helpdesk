import { useEffect, useState } from 'react';
import { api } from './api.js';
import AuthPage from './pages/AuthPage.jsx';
import TicketsPage from './pages/TicketsPage.jsx';
import UsersPage from './pages/UsersPage.jsx';

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('token')));
  const [page, setPage] = useState('tickets');

  useEffect(() => {
    if (!localStorage.getItem('token')) return;
    api('/auth/me')
      .then(setUser)
      .catch((err) => err.status === 401 && localStorage.removeItem('token'))
      .finally(() => setLoading(false));
  }, []);

  const login = ({ token, user }) => {
    localStorage.setItem('token', token);
    setUser(user);
    setPage('tickets');
  };
  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  if (loading) return <main>Loading…</main>;
  if (!user) return <AuthPage onLogin={login} />;

  return (
    <main>
      <header>
        <h1>Campus Helpdesk</h1>
        <nav>
          <span>{user.name} ({user.role})</span>
          <button onClick={() => setPage('tickets')}>Tickets</button>
          {user.role === 'admin' && <button onClick={() => setPage('users')}>Users</button>}
          <button onClick={logout}>Log out</button>
        </nav>
      </header>
      {page === 'users' && user.role === 'admin'
        ? <UsersPage currentUser={user} />
        : <TicketsPage user={user} />}
    </main>
  );
}
