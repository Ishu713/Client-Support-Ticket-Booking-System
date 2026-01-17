import React, { useState, useEffect } from 'react';
import axios from 'axios';

function ClientTickets({ token }) {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [clientNameFilter, setClientNameFilter] = useState('');

  useEffect(() => {
    if (token) {
      fetchTickets();
    }
  }, [token]);

  const fetchTickets = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/tickets/my', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setTickets(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching tickets:', error);
      setLoading(false);
    }
  };

  const filteredTickets = clientNameFilter
    ? tickets.filter(ticket =>
        ticket.clientName?.toLowerCase().includes(clientNameFilter.toLowerCase())
      )
    : tickets;

  if (loading) {
    return <div className="loading">Loading tickets...</div>;
  }

  return (
    <div className="tickets-container">
      <h2>My Tickets</h2>
      
      <div className="filter-section">
        <input
          type="text"
          placeholder="Filter by client name..."
          value={clientNameFilter}
          onChange={(e) => setClientNameFilter(e.target.value)}
          className="filter-input"
        />
      </div>

      {filteredTickets.length === 0 ? (
        <p className="no-tickets">No tickets found.</p>
      ) : (
        <div className="tickets-list">
          {filteredTickets.map(ticket => (
            <div key={ticket._id} className="ticket-item">
              <div className="ticket-header">
                <h3>{ticket.title}</h3>
                <span className={`status-badge status-${ticket.status.replace(' ', '-').toLowerCase()}`}>
                  {ticket.status}
                </span>
              </div>
              <p className="ticket-name">Ticket: {ticket.ticketName}</p>
              <p className="ticket-client">Client: {ticket.clientName}</p>
              <p className="ticket-description">{ticket.description}</p>
              <p className="ticket-date">
                Created: {new Date(ticket.createdAt).toLocaleString()}
              </p>
              {ticket.image && (
                <div className="ticket-image">
                  <img 
                    src={`http://localhost:5000/uploads/${ticket.image}`} 
                    alt="Ticket attachment" 
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ClientTickets;

