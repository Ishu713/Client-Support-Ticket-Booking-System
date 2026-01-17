import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import axios from 'axios';
import StaffDashboard from '../StaffDashboard';

jest.mock('axios');

describe('StaffDashboard Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  test('displays dashboard title', () => {
    axios.get.mockResolvedValue({ data: [] });
    
    render(<StaffDashboard />);
    expect(screen.getByText(/support staff dashboard/i)).toBeInTheDocument();
  });

  test('displays statistics cards', async () => {
    const mockTickets = [
      { _id: '1', status: 'Open', title: 'Ticket 1', ticketName: 'T1', description: 'D1', clientName: 'C1', createdAt: '2024-01-01' },
      { _id: '2', status: 'Open', title: 'Ticket 2', ticketName: 'T2', description: 'D2', clientName: 'C2', createdAt: '2024-01-02' },
      { _id: '3', status: 'In Progress', title: 'Ticket 3', ticketName: 'T3', description: 'D3', clientName: 'C3', createdAt: '2024-01-03' },
      { _id: '4', status: 'Closed', title: 'Ticket 4', ticketName: 'T4', description: 'D4', clientName: 'C4', createdAt: '2024-01-04' }
    ];

    axios.get.mockResolvedValue({ data: mockTickets });

    render(<StaffDashboard />);

    await waitFor(() => {
      expect(screen.getByText('4')).toBeInTheDocument();
      expect(screen.getByText('2')).toBeInTheDocument();
      expect(screen.getByText('1')).toBeInTheDocument();
    });
  });

  test('filters tickets by status', async () => {
    const mockTickets = [
      { _id: '1', status: 'Open', title: 'Open Ticket', ticketName: 'T1', description: 'D1', clientName: 'C1', createdAt: '2024-01-01' },
      { _id: '2', status: 'Closed', title: 'Closed Ticket', ticketName: 'T2', description: 'D2', clientName: 'C2', createdAt: '2024-01-02' }
    ];

    axios.get.mockResolvedValue({ data: mockTickets });

    render(<StaffDashboard />);

    await waitFor(() => {
      expect(screen.getByText('Open Ticket')).toBeInTheDocument();
      expect(screen.getByText('Closed Ticket')).toBeInTheDocument();
    });

    const statusFilter = screen.getByLabelText(/filter by status/i);
    fireEvent.change(statusFilter, { target: { value: 'Closed' } });

    expect(screen.queryByText('Open Ticket')).not.toBeInTheDocument();
    expect(screen.getByText('Closed Ticket')).toBeInTheDocument();
  });

  test('updates ticket status', async () => {
    const mockTickets = [
      { _id: '1', status: 'Open', title: 'Test Ticket', ticketName: 'T1', description: 'D1', clientName: 'C1', createdAt: '2024-01-01' }
    ];

    axios.get.mockResolvedValue({ data: mockTickets });
    axios.put.mockResolvedValue({ data: { message: 'Updated', ticket: { ...mockTickets[0], status: 'In Progress' } } });

    render(<StaffDashboard />);

    await waitFor(() => {
      expect(screen.getByText('Test Ticket')).toBeInTheDocument();
    });

    const statusSelect = screen.getByDisplayValue('Open');
    fireEvent.change(statusSelect, { target: { value: 'In Progress' } });

    await waitFor(() => {
      expect(axios.put).toHaveBeenCalledWith(
        'http://localhost:5000/api/tickets/1',
        { status: 'In Progress' }
      );
    });
  });

  test('displays no tickets message when empty', async () => {
    axios.get.mockResolvedValue({ data: [] });

    render(<StaffDashboard />);

    await waitFor(() => {
      expect(screen.getByText(/no tickets found/i)).toBeInTheDocument();
    });
  });
});

