import React, { useState, useEffect } from 'react';
import axios from 'axios';

function ClientForm({ token, user }) {
  const [formData, setFormData] = useState({
    ticketName: '',
    title: '',
    description: '',
    image: null
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user && user.name) {
      setFormData((prev) => ({ ...prev, clientName: user.name }));
    }
  }, [user]);

  const handleChange = (e) => {
    if (e.target.name === 'image') {
      setFormData({ ...formData, image: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    const data = new FormData();
    data.append('ticketName', formData.ticketName);
    data.append('title', formData.title);
    data.append('description', formData.description);
    if (user?.name) {
      data.append('clientName', user.name);
    }
    if (formData.image) {
      data.append('image', formData.image);
    }

    try {
      await axios.post('http://localhost:5000/api/tickets', data, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`
        }
      });

      setMessage('Ticket submitted successfully!');
      setFormData({
        ticketName: '',
        title: '',
        description: '',
        image: null
      });
      
      document.getElementById('imageInput').value = '';
      
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (err) {
      setError('Failed to submit ticket. Please try again.');
      console.error(err);
    }
  };

  return (
    <div className="form-container">
      <h2>Create Support Ticket</h2>
      {message && <div className="success-message">{message}</div>}
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit} className="ticket-form">
        <div className="form-group">
          <label>Ticket Name:</label>
          <input
            type="text"
            name="ticketName"
            value={formData.ticketName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Title:</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Description:</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="5"
            required
          ></textarea>
        </div>

        {user?.name && (
          <div className="form-group">
            <label>Client Name:</label>
            <input
              type="text"
              name="clientName"
              value={user.name}
              readOnly
            />
          </div>
        )}

        <div className="form-group">
          <label>Image (optional):</label>
          <input
            id="imageInput"
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="submit-btn">Submit Ticket</button>
      </form>
    </div>
  );
}

export default ClientForm;

