const request = require('supertest');
const mongoose = require('mongoose');
const express = require('express');
const ticketRoutes = require('../routes/tickets');
const Ticket = require('../models/Ticket');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api/tickets', ticketRoutes);

describe('Ticket API Tests', () => {
  beforeAll(async () => {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/supporttickets_test';
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  beforeEach(async () => {
    await Ticket.deleteMany({});
  });

  describe('POST /api/tickets', () => {
    test('should create a new ticket without image', async () => {
      const ticketData = {
        ticketName: 'TICKET-001',
        title: 'Login Issue',
        description: 'Cannot login to the system',
        clientName: 'John Doe'
      };

      const response = await request(app)
        .post('/api/tickets')
        .send(ticketData)
        .expect(201);

      expect(response.body.message).toBe('Ticket created successfully');
      expect(response.body.ticket.title).toBe(ticketData.title);
      expect(response.body.ticket.clientName).toBe(ticketData.clientName);
      expect(response.body.ticket.status).toBe('Open');
      expect(response.body.ticket.image).toBeNull();
    });

    test('should create a ticket with all required fields', async () => {
      const ticketData = {
        ticketName: 'TICKET-002',
        title: 'Bug Report',
        description: 'Application crashes on startup',
        clientName: 'Jane Smith'
      };

      const response = await request(app)
        .post('/api/tickets')
        .send(ticketData)
        .expect(201);

      expect(response.body.ticket).toHaveProperty('_id');
      expect(response.body.ticket.ticketName).toBe(ticketData.ticketName);
      expect(response.body.ticket.description).toBe(ticketData.description);
      expect(response.body.ticket.createdAt).toBeDefined();
    });

    test('should fail when required fields are missing', async () => {
      const incompleteData = {
        title: 'Incomplete Ticket'
      };

      const response = await request(app)
        .post('/api/tickets')
        .send(incompleteData)
        .expect(400);

      expect(response.body.error).toBeDefined();
    });

    test('should set default status as Open', async () => {
      const ticketData = {
        ticketName: 'TICKET-003',
        title: 'Feature Request',
        description: 'Add dark mode',
        clientName: 'Bob Wilson'
      };

      const response = await request(app)
        .post('/api/tickets')
        .send(ticketData)
        .expect(201);

      expect(response.body.ticket.status).toBe('Open');
    });
  });

  describe('GET /api/tickets', () => {
    test('should get all tickets', async () => {
      await Ticket.create({
        ticketName: 'TICKET-001',
        title: 'Ticket 1',
        description: 'Description 1',
        clientName: 'Client 1',
        status: 'Open'
      });

      await Ticket.create({
        ticketName: 'TICKET-002',
        title: 'Ticket 2',
        description: 'Description 2',
        clientName: 'Client 2',
        status: 'In Progress'
      });

      const response = await request(app)
        .get('/api/tickets')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(2);
    });

    test('should return empty array when no tickets exist', async () => {
      const response = await request(app)
        .get('/api/tickets')
        .expect(200);

      expect(response.body).toEqual([]);
    });

    test('should return tickets sorted by createdAt descending', async () => {
      const ticket1 = await Ticket.create({
        ticketName: 'TICKET-001',
        title: 'First Ticket',
        description: 'First',
        clientName: 'Client 1',
        createdAt: new Date('2024-01-01')
      });

      const ticket2 = await Ticket.create({
        ticketName: 'TICKET-002',
        title: 'Second Ticket',
        description: 'Second',
        clientName: 'Client 2',
        createdAt: new Date('2024-01-02')
      });

      const response = await request(app)
        .get('/api/tickets')
        .expect(200);

      expect(response.body[0].title).toBe('Second Ticket');
      expect(response.body[1].title).toBe('First Ticket');
    });
  });

  describe('PUT /api/tickets/:id', () => {
    test('should update ticket status to In Progress', async () => {
      const ticket = await Ticket.create({
        ticketName: 'TICKET-001',
        title: 'Test Ticket',
        description: 'Test Description',
        clientName: 'Test Client',
        status: 'Open'
      });

      const response = await request(app)
        .put(`/api/tickets/${ticket._id}`)
        .send({ status: 'In Progress' })
        .expect(200);

      expect(response.body.message).toBe('Ticket updated successfully');
      expect(response.body.ticket.status).toBe('In Progress');
    });

    test('should update ticket status to Closed', async () => {
      const ticket = await Ticket.create({
        ticketName: 'TICKET-002',
        title: 'Another Ticket',
        description: 'Another Description',
        clientName: 'Another Client',
        status: 'In Progress'
      });

      const response = await request(app)
        .put(`/api/tickets/${ticket._id}`)
        .send({ status: 'Closed' })
        .expect(200);

      expect(response.body.ticket.status).toBe('Closed');
    });

    test('should return 404 for non-existent ticket', async () => {
      const fakeId = new mongoose.Types.ObjectId();

      const response = await request(app)
        .put(`/api/tickets/${fakeId}`)
        .send({ status: 'Closed' })
        .expect(404);

      expect(response.body.error).toBe('Ticket not found');
    });

    test('should reject invalid status', async () => {
      const ticket = await Ticket.create({
        ticketName: 'TICKET-003',
        title: 'Test',
        description: 'Test',
        clientName: 'Test',
        status: 'Open'
      });

      const response = await request(app)
        .put(`/api/tickets/${ticket._id}`)
        .send({ status: 'InvalidStatus' })
        .expect(400);

      expect(response.body.error).toBe('Invalid status');
    });

    test('should update status from Open to Closed', async () => {
      const ticket = await Ticket.create({
        ticketName: 'TICKET-004',
        title: 'Direct Update',
        description: 'Testing direct update',
        clientName: 'Test User',
        status: 'Open'
      });

      const response = await request(app)
        .put(`/api/tickets/${ticket._id}`)
        .send({ status: 'Closed' })
        .expect(200);

      expect(response.body.ticket.status).toBe('Closed');
      
      const updatedTicket = await Ticket.findById(ticket._id);
      expect(updatedTicket.status).toBe('Closed');
    });
  });

  describe('Ticket Model Tests', () => {
    test('should create ticket with all fields', async () => {
      const ticketData = {
        ticketName: 'TICKET-MODEL-001',
        title: 'Model Test',
        description: 'Testing model',
        clientName: 'Model Client',
        status: 'Open',
        image: 'test-image.jpg'
      };

      const ticket = await Ticket.create(ticketData);

      expect(ticket.ticketName).toBe(ticketData.ticketName);
      expect(ticket.title).toBe(ticketData.title);
      expect(ticket.description).toBe(ticketData.description);
      expect(ticket.clientName).toBe(ticketData.clientName);
      expect(ticket.status).toBe(ticketData.status);
      expect(ticket.image).toBe(ticketData.image);
      expect(ticket.createdAt).toBeDefined();
    });

    test('should enforce status enum values', async () => {
      const ticketData = {
        ticketName: 'TICKET-MODEL-002',
        title: 'Enum Test',
        description: 'Testing enum',
        clientName: 'Test Client',
        status: 'InvalidStatus'
      };

      await expect(Ticket.create(ticketData)).rejects.toThrow();
    });
  });
});

