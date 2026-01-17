import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import axios from 'axios';
import ClientForm from '../ClientForm';

jest.mock('axios');

describe('ClientForm Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders form fields', () => {
    render(<ClientForm />);
    
    expect(screen.getByLabelText(/ticket name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/client name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/image/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /submit ticket/i })).toBeInTheDocument();
  });

  test('allows user to fill form fields', () => {
    render(<ClientForm />);
    
    const ticketNameInput = screen.getByLabelText(/ticket name/i);
    const titleInput = screen.getByLabelText(/title/i);
    const descriptionInput = screen.getByLabelText(/description/i);
    const clientNameInput = screen.getByLabelText(/client name/i);

    fireEvent.change(ticketNameInput, { target: { value: 'TICKET-001' } });
    fireEvent.change(titleInput, { target: { value: 'Test Title' } });
    fireEvent.change(descriptionInput, { target: { value: 'Test Description' } });
    fireEvent.change(clientNameInput, { target: { value: 'John Doe' } });

    expect(ticketNameInput.value).toBe('TICKET-001');
    expect(titleInput.value).toBe('Test Title');
    expect(descriptionInput.value).toBe('Test Description');
    expect(clientNameInput.value).toBe('John Doe');
  });

  test('submits form with correct data', async () => {
    axios.post.mockResolvedValue({
      data: {
        message: 'Ticket created successfully',
        ticket: {
          _id: '123',
          ticketName: 'TICKET-001',
          title: 'Test Title',
          description: 'Test Description',
          clientName: 'John Doe'
        }
      }
    });

    render(<ClientForm />);
    
    fireEvent.change(screen.getByLabelText(/ticket name/i), { target: { value: 'TICKET-001' } });
    fireEvent.change(screen.getByLabelText(/title/i), { target: { value: 'Test Title' } });
    fireEvent.change(screen.getByLabelText(/description/i), { target: { value: 'Test Description' } });
    fireEvent.change(screen.getByLabelText(/client name/i), { target: { value: 'John Doe' } });

    fireEvent.click(screen.getByRole('button', { name: /submit ticket/i }));

    await waitFor(() => {
      expect(axios.post).toHaveBeenCalledWith(
        'http://localhost:5000/api/tickets',
        expect.any(FormData),
        expect.objectContaining({
          headers: expect.objectContaining({
            'Content-Type': 'multipart/form-data'
          })
        })
      );
    });
  });

  test('shows success message after submission', async () => {
    axios.post.mockResolvedValue({
      data: {
        message: 'Ticket created successfully',
        ticket: { _id: '123' }
      }
    });

    render(<ClientForm />);
    
    fireEvent.change(screen.getByLabelText(/ticket name/i), { target: { value: 'TICKET-001' } });
    fireEvent.change(screen.getByLabelText(/title/i), { target: { value: 'Test' } });
    fireEvent.change(screen.getByLabelText(/description/i), { target: { value: 'Test' } });
    fireEvent.change(screen.getByLabelText(/client name/i), { target: { value: 'Test' } });

    fireEvent.click(screen.getByRole('button', { name: /submit ticket/i }));

    await waitFor(() => {
      expect(screen.getByText(/ticket submitted successfully/i)).toBeInTheDocument();
    });
  });

  test('shows error message on submission failure', async () => {
    axios.post.mockRejectedValue(new Error('Network Error'));

    render(<ClientForm />);
    
    fireEvent.change(screen.getByLabelText(/ticket name/i), { target: { value: 'TICKET-001' } });
    fireEvent.change(screen.getByLabelText(/title/i), { target: { value: 'Test' } });
    fireEvent.change(screen.getByLabelText(/description/i), { target: { value: 'Test' } });
    fireEvent.change(screen.getByLabelText(/client name/i), { target: { value: 'Test' } });

    fireEvent.click(screen.getByRole('button', { name: /submit ticket/i }));

    await waitFor(() => {
      expect(screen.getByText(/failed to submit ticket/i)).toBeInTheDocument();
    });
  });

  test('validates required fields', () => {
    render(<ClientForm />);
    
    const submitButton = screen.getByRole('button', { name: /submit ticket/i });
    fireEvent.click(submitButton);

    const ticketNameInput = screen.getByLabelText(/ticket name/i);
    expect(ticketNameInput).toBeRequired();
  });
});

