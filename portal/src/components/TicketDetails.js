
import React from 'react';
import './TicketDetails.css';

function TicketDetails({
  selectedTicket,
  comments,
  isAgent,
  commentText,
  setCommentText,
  addComment,
  editTicket,
  deleteTicket,
  agents,
  assignAgent,
  setAssignAgent,
  assignTicket,
  updateStatus,
  closeDetails
}) {
  if (!selectedTicket) {
    return null;
  }

  return (
    <div className="ticket-details">
      <h2>Ticket Details</h2>

      <p>Ticket ID: {selectedTicket.id}</p>
      <p>Title: {selectedTicket.title}</p>
      <p>Description: {selectedTicket.description}</p>
      <p>Category: {selectedTicket.category}</p>
      <p>Priority: {selectedTicket.priority}</p>
      <p>Status: {selectedTicket.status}</p>

      <p>
        Assigned Agent: {selectedTicket.assigned_agent_name || 'Not Assigned'}
      </p>

      <h3>Comments</h3>

      {comments.map(comment => (
        <div key={comment.id}>
          <p><b>{comment.username}</b></p>
          <p>{comment.message}</p>

          {isAgent && comment.is_internal && (
            <p><b>Internal Note</b></p>
          )}
        </div>
      ))}

      <textarea
        placeholder="Write comment..."
        value={commentText}
        onChange={e => setCommentText(e.target.value)}
      />

      <br /><br />

      <button onClick={() => addComment(false)}>
        Add Comment
      </button>

      {isAgent && (
        <button onClick={() => addComment(true)}>
          Add Internal Note
        </button>
      )}

      {!isAgent && selectedTicket.status === 'Open' && (
        <button onClick={editTicket}>Edit Ticket</button>
      )}

      {!isAgent && selectedTicket.status === 'Open' && (
        <button onClick={() => deleteTicket(selectedTicket.id)}>
          Delete Ticket
        </button>
      )}

      {isAgent && (
        <>
          <h3>Assign Agent</h3>

          <select
            value={assignAgent}
            onChange={e => setAssignAgent(e.target.value)}
          >
            <option value="">Select Agent</option>

            {agents.map(agent => (
              <option key={agent.id} value={agent.id}>
                {agent.username}
              </option>
            ))}
          </select>

          <button onClick={() => assignTicket(selectedTicket.id)}>
            Assign
          </button>

          <h3>Update Status</h3>

          <select
            value={selectedTicket.status}
            onChange={e => updateStatus(e.target.value)}
          >
            <option>Open</option>
            <option>In Progress</option>
            <option>Resolved</option>
            <option>Closed</option>
          </select>
        </>
      )}

      <button onClick={closeDetails}>Close Details</button>
    </div>
  );
}

export default TicketDetails;
