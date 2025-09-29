const express = require('express');
const cors = require('cors');

const eventStore = require('./eventStore');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('IEEE Event Backend Running');
});


// Event endpoints
app.get('/events', (req, res) => {
  res.json(eventStore.getEvents());
});

app.post('/events', (req, res) => {
  const event = req.body;
  if (!event || !event.title) {
    return res.status(400).json({ error: 'Event title required' });
  }
  const added = eventStore.addEvent(event);
  res.status(201).json(added);
});

app.delete('/events/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (eventStore.deleteEvent(id)) {
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Event not found' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
