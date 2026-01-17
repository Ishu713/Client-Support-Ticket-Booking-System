import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TicketCard from './TicketCard';

function StaffDashboard() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    fetchTickets();
    const interval = setInterval(fetchTickets, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchTickets = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/tickets');
      setTickets(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching tickets:', error);
      setLoading(false);
    }
  };

  const updateStatus = async (ticketId, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/tickets/${ticketId}`, {
        status: newStatus
      });
      fetchTickets();
    } catch (error) {
      console.error('Error updating ticket:', error);
      alert('Failed to update ticket status');
    }
  };

  const filteredTickets = statusFilter === 'All'
    ? tickets
    : tickets.filter(ticket => ticket.status === statusFilter);

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard-container">
      <h2>Support Staff Dashboard</h2>
      
      <div className="filter-section">
        <label>Filter by Status: </label>
        <select 
          value={statusFilter} 
          onChange={(e) => setStatusFilter(e.target.value)}
          className="status-filter"
        >
          <option value="All">All</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Closed">Closed</option>
        </select>
      </div>

      <div className="stats">
        <div className="stat-card">
          <span className="stat-number">{tickets.length}</span>
          <span className="stat-label">Total Tickets</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{tickets.filter(t => t.status === 'Open').length}</span>
          <span className="stat-label">Open</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{tickets.filter(t => t.status === 'In Progress').length}</span>
          <span className="stat-label">In Progress</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{tickets.filter(t => t.status === 'Closed').length}</span>
          <span className="stat-label">Closed</span>
        </div>
      </div>

      {filteredTickets.length === 0 ? (
        <p className="no-tickets">No tickets found.</p>
      ) : (
        <div className="tickets-grid">
          {filteredTickets.map(ticket => (
            <TicketCard 
              key={ticket._id} 
              ticket={ticket} 
              onStatusUpdate={updateStatus}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default StaffDashboard;

