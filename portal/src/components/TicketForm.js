import React from 'react';
import './TicketForm.css';

function TicketForm({
  editId,
  title,
  setTitle,
  description,
  setDescription,
  category,
  setCategory,
  priority,
  setPriority,
  handleSubmit,
  cancelEdit
}) {
  return (
    <div className="ticket-form-container">

      <h2>{editId ? 'Edit Ticket' : 'Create Ticket'}</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          required
        />

        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option>IT Support</option>
          <option>Access Request</option>
          <option>Facilities</option>
          <option>Other</option>
        </select>

        <select value={priority} onChange={e => setPriority(e.target.value)}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
          <option>Urgent</option>
        </select>

        <button type="submit">
          {editId ? 'Update Ticket' : 'Create Ticket'}
        </button>

        {editId && (
          <button type="button" onClick={cancelEdit}>
            Cancel Edit
          </button>
        )}
      </form>

    </div>
  );
}

export default TicketForm;