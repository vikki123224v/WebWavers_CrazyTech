// Simple in-memory event storage
let events = [];
let nextId = 1;

const addEvent = (event) => {
  event.id = nextId++;
  events.push(event);
  return event;
};

const getEvents = () => events;

const deleteEvent = (id) => {
  const idx = events.findIndex(e => e.id === id);
  if (idx !== -1) {
    events.splice(idx, 1);
    return true;
  }
  return false;
};

module.exports = { addEvent, getEvents, deleteEvent };
