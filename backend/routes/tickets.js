const express = require('express');
const router = express.Router();
const Ticket = require('../models/Ticket');
const upload = require('../middleware/upload');
const auth = require('../middleware/auth');

router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    const { ticketName, title, description } = req.body;
    
    const ticketData = {
      ticketName,
      title,
      description,
      clientName: req.user.name,
      clientEmail: req.user.email,
      status: 'Open'
    };

    if (req.file) {
      ticketData.image = req.file.filename;
    }

    const ticket = new Ticket(ticketData);
    await ticket.save();

    res.status(201).json({ message: 'Ticket created successfully', ticket });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const tickets = await Ticket.find().sort({ createdAt: -1 });
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/my', auth, async (req, res) => {
  try {
    const tickets = await Ticket.find({ clientEmail: req.user.email }).sort({ createdAt: -1 });
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { status } = req.body;
    
    if (!['Open', 'In Progress', 'Closed'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const ticket = await Ticket.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    res.json({ message: 'Ticket updated successfully', ticket });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

