const express = require('express');
const { v4: uuidv4 } = require('uuid');
const config = require('./config');

const app = express();
app.use(express.json());

// In-memory store for demo
const events = [];
const sessions = new Map();

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', version: '1.2.0' });
});

// Track event
app.post('/api/events', (req, res) => {
    const event = {
        id: uuidv4(),
        ...req.body,
        timestamp: new Date().toISOString()
    };
    events.push(event);
    res.status(201).json(event);
});

// List sessions
app.get('/api/sessions', (req, res) => {
    res.json(Array.from(sessions.values()));
});

const PORT = config.port || 3000;
app.listen(PORT, () => {
    console.log(`Analytics API running on port ${PORT}`);
});
