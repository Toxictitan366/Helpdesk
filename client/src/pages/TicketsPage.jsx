import { useEffect, useState } from 'react';
import { api } from '../api.js';
import TicketCard from '../components/TicketCard.jsx';

export default function TicketsPage({ user }) {
  const [tickets, setTickets] = useState([]);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let current = true; // ignore responses from an older filter
    api(`/tickets${status ? `?status=${status}` : ''}`)
      .then((data) => current && setTickets(data))
      .catch((err) => current && setError(err.message));
    return () => { current = false; };
  }, [status]);

  // Runs an API call and shows any error message.
  const run = async (action) => {
    setError('');
    try {
      await action();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const create = async (e) => {
    e.preventDefault();
    const form = e.target;
    const body = Object.fromEntries(new FormData(form));
    const ok = await run(async () => {
      const ticket = await api('/tickets', { method: 'POST', body });
      if (!status || status === ticket.status) setTickets((list) => [ticket, ...list]);
    });
    if (ok) form.reset();
  };

  const replace = (updated) =>
    setTickets((list) =>
      list
        .map((t) => (t._id === updated._id ? updated : t))
        .filter((t) => !status || t.status === status));

  return (
    <>
      <form className="card" onSubmit={create}>
        <h2>Raise a ticket</h2>
        <input name="title" placeholder="Title" maxLength={120} required />
        <textarea name="description" placeholder="Describe the problem" maxLength={2000} required />
        <select name="category">
          {['academic', 'hostel', 'it', 'other'].map((c) => <option key={c}>{c}</option>)}
        </select>
        <button>Submit</button>
      </form>

      <label>
        Filter:{' '}
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">all</option>
          <option>open</option>
          <option>in-progress</option>
          <option>resolved</option>
        </select>
      </label>
      {error && <p className="error">{error}</p>}
      {tickets.length === 0 && <p>No tickets to show.</p>}
      {tickets.map((t) => (
        <TicketCard
          key={t._id}
          ticket={t}
          user={user}
          run={run}
          onChange={replace}
          onDelete={(id) => setTickets((list) => list.filter((x) => x._id !== id))}
        />
      ))}
    </>
  );
}
