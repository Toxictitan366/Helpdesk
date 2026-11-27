import { useState } from 'react';
import { api } from '../api.js';

export default function AuthPage({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    const body = Object.fromEntries(new FormData(e.target));
    try {
      onLogin(await api(`/auth/${isRegister ? 'register' : 'login'}`, { method: 'POST', body }));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="narrow">
      <h1>Campus Helpdesk</h1>
      <form className="card" onSubmit={submit}>
        <h2>{isRegister ? 'Create account' : 'Log in'}</h2>
        {isRegister && <input name="name" placeholder="Name" required />}
        <input name="email" type="email" placeholder="Email" required />
        <input name="password" type="password" placeholder="Password" minLength={8} required />
        {error && <p className="error">{error}</p>}
        <button>{isRegister ? 'Register' : 'Log in'}</button>
        <button type="button" className="link" onClick={() => setIsRegister(!isRegister)}>
          {isRegister ? 'I already have an account' : 'Create an account'}
        </button>
      </form>
    </main>
  );
}
