import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import axios from 'axios';
import ClientTickets from '../ClientTickets';

jest.mock('axios');

describe('ClientTickets Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('displays loading state initially', () => {
    axios.get.mockImplementation(() => new Promise(() => {}));
    
    render(<ClientTickets />);
    expect(screen.getByText(/loading tickets/i)).toBeInTheDocument();
  });

  test('fetches and displays tickets', async () => {
    const mockTickets = [
      {
        _id: '1',
        ticketName: 'TICKET-001',
        title: 'First Ticket',
        description: 'First Description',
        clientName: 'John Doe',
        status: 'Open',
        createdAt: '2024-01-01T00:00:00.000Z'
      },
      {
        _id: '2',
        ticketName: 'TICKET-002',
        title: 'Second Ticket',
        description: 'Second Description',
        clientName: 'Jane Smith',
        status: 'In Progress',
        createdAt: '2024-01-02T00:00:00.000Z'
      }
    ];

    axios.get.mockResolvedValue({ data: mockTickets });

    render(<ClientTickets />);

    await waitFor(() => {
      expect(screen.getByText('First Ticket')).toBeInTheDocument();
      expect(screen.getByText('Second Ticket')).toBeInTheDocument();
    });

    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('Jane Smith')).toBeInTheDocument();
  });

  test('displays no tickets message when empty', async () => {
    axios.get.mockResolvedValue({ data: [] });

    render(<ClientTickets />);

    await waitFor(() => {
      expect(screen.getByText(/no tickets found/i)).toBeInTheDocument();
    });
  });

  test('displays ticket status badges', async () => {
    const mockTickets = [
      {
        _id: '1',
        ticketName: 'TICKET-001',
        title: 'Open Ticket',
        description: 'Description',
        clientName: 'Client',
        status: 'Open',
        createdAt: '2024-01-01T00:00:00.000Z'
      }
    ];

    axios.get.mockResolvedValue({ data: mockTickets });

    render(<ClientTickets />);

    await waitFor(() => {
      expect(screen.getByText('Open')).toBeInTheDocument();
    });
  });

  test('displays ticket image when available', async () => {
    const mockTickets = [
      {
        _id: '1',
        ticketName: 'TICKET-001',
        title: 'Ticket with Image',
        description: 'Description',
        clientName: 'Client',
        status: 'Open',
        image: 'test-image.jpg',
        createdAt: '2024-01-01T00:00:00.000Z'
      }
    ];

    axios.get.mockResolvedValue({ data: mockTickets });

    render(<ClientTickets />);

    await waitFor(() => {
      const image = screen.getByAltText('Ticket attachment');
      expect(image).toBeInTheDocument();
      expect(image.src).toContain('test-image.jpg');
    });
  });

  test('filters tickets by client name', async () => {
    const mockTickets = [
      {
        _id: '1',
        ticketName: 'TICKET-001',
        title: 'John Ticket',
        description: 'Description',
        clientName: 'John Doe',
        status: 'Open',
        createdAt: '2024-01-01T00:00:00.000Z'
      },
      {
        _id: '2',
        ticketName: 'TICKET-002',
        title: 'Jane Ticket',
        description: 'Description',
        clientName: 'Jane Smith',
        status: 'Open',
        createdAt: '2024-01-02T00:00:00.000Z'
      }
    ];

    axios.get.mockResolvedValue({ data: mockTickets });

    render(<ClientTickets />);

    await waitFor(() => {
      expect(screen.getByText('John Ticket')).toBeInTheDocument();
      expect(screen.getByText('Jane Ticket')).toBeInTheDocument();
    });

    const filterInput = screen.getByPlaceholderText(/filter by client name/i);
    fireEvent.change(filterInput, { target: { value: 'John' } });

    expect(screen.getByText('John Ticket')).toBeInTheDocument();
    expect(screen.queryByText('Jane Ticket')).not.toBeInTheDocument();
  });
});

