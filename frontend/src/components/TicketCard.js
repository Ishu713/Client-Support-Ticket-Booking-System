import React, { useState } from 'react';

function TicketCard({ ticket, onStatusUpdate }) {
  const [selectedStatus, setSelectedStatus] = useState(ticket.status);
  const [showImage, setShowImage] = useState(false);

  const handleStatusChange = (e) => {
    const newStatus = e.target.value;
    setSelectedStatus(newStatus);
    onStatusUpdate(ticket._id, newStatus);
  };

  return (
    <div className="ticket-card">
      <div className="card-header">
        <h3>{ticket.title}</h3>
        <span className={`status-badge status-${ticket.status.replace(' ', '-').toLowerCase()}`}>
          {ticket.status}
        </span>
      </div>

      <div className="card-body">
        <p><strong>Ticket Name:</strong> {ticket.ticketName}</p>
        <p><strong>Client:</strong> {ticket.clientName}</p>
        <p><strong>Description:</strong> {ticket.description}</p>
        <p><strong>Created:</strong> {new Date(ticket.createdAt).toLocaleString()}</p>

        {ticket.image && (
          <div className="image-section">
            <button 
              className="view-image-btn"
              onClick={() => setShowImage(!showImage)}
            >
              {showImage ? 'Hide Image' : 'View Image'}
            </button>
            {showImage && (
              <div className="image-preview">
                <img 
                  src={`http://localhost:5000/uploads/${ticket.image}`} 
                  alt="Ticket attachment"
                  className="preview-img"
                />
              </div>
            )}
          </div>
        )}

        <div className="status-update">
          <label><strong>Update Status:</strong></label>
          <select 
            value={selectedStatus} 
            onChange={handleStatusChange}
            className="status-select"
          >
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default TicketCard;

