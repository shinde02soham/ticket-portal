import React from 'react';
import './TicketList.css';

function TicketList({ tickets, onViewDetails }) {
  return (
    <div className="ticket-list">

      {tickets.map(ticket => (
        <div className="ticket-card" key={ticket.id}>

          <h3>{ticket.title}</h3>

          <p>
            Priority: {ticket.priority}
          </p>

          <p>
            Status: {ticket.status}
          </p>

          <button onClick={() => onViewDetails(ticket)}>
            View Details →
          </button>

        </div>
      ))}

      {tickets.length === 0 && (
        <p className="no-tickets">No tickets found.</p>
      )}

    </div>
  );
}

export default TicketList;