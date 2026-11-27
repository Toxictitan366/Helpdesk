import { api } from '../api.js';

export default function TicketCard({ ticket, user, run, onChange, onDelete }) {
  const path = `/tickets/${ticket._id}`;
  const staff = user.role !== 'student';

  const setStatus = (status) =>
    run(async () => onChange(await api(`${path}/status`, { method: 'PATCH', body: { status } })));

  const comment = async (e) => {
    e.preventDefault();
    const form = e.target;
    const text = form.text.value;
    const ok = await run(async () =>
      onChange(await api(`${path}/comments`, { method: 'POST', body: { text } })));
    if (ok) form.reset();
  };

  const remove = () => {
    if (!window.confirm('Delete this ticket?')) return;
    run(async () => {
      await api(path, { method: 'DELETE' });
      onDelete(ticket._id);
    });
  };

  return (
    <article className="card">
      <h3>{ticket.title}</h3>
      <small>{ticket.category} · {ticket.status} · by {ticket.createdBy?.name}</small>
      <p>{ticket.description}</p>
      {ticket.comments.map((c) => (
        <p key={c._id} className="comment"><b>{c.author?.name}:</b> {c.text}</p>
      ))}
      <form onSubmit={comment}>
        <input name="text" placeholder="Add a comment" maxLength={1000} required />
        <button>Comment</button>
      </form>
      {staff && (
        <select value={ticket.status} onChange={(e) => setStatus(e.target.value)}>
          <option>open</option>
          <option>in-progress</option>
          <option>resolved</option>
        </select>
      )}
      {user.role === 'admin' && <button onClick={remove}>Delete</button>}
    </article>
  );
}
