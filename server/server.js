import express from 'express';
import cors from 'cors';
import { store } from './utils/store.js';

const app = express();
app.use(cors());
app.use(express.json());

// ---------------- Users API ----------------
// Fetch all users (for profile pages, etc.)
app.get('/api/users', (req, res) => {
  res.json(store.getUsers());
});

// Signup endpoint – create a new user in the in-memory store
app.post('/api/signup', (req, res) => {
  const users = store.getUsers();
  const { email, password, username, university } = req.body;
  // Enforce that only MUET student email addresses can sign up
  const lowerEmail = email?.toLowerCase();
  if (!lowerEmail || !lowerEmail.endsWith('@students.muet.edu.pk')) {
    return res.status(400).json({ error: 'Only MUET student email addresses are allowed' });
  }
  // Prevent duplicate accounts on the same email address
  if (users.find((u) => u.email.toLowerCase() === lowerEmail)) {
    return res.status(409).json({ error: 'Email already exists' });
  }
 
  const defaultAvatar = 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=150&q=80';
  const newUser = {
    id: 'u' + (users.length + 1),
    email: lowerEmail,
    password,
    username: username || email.split('@')[0],
    university: university || 'Your University',
    bio: '',
    skills: [],
    avatar: defaultAvatar
  };
  users.push(newUser);
  store.saveUsers(users);
  return res.json(newUser);
});

// Login endpoint – check credentials against our JSON data
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  // Ensure only MUET student email addresses can log in
  const lowerEmail = email?.toLowerCase();
  if (!lowerEmail || !lowerEmail.endsWith('@students.muet.edu.pk')) {
    return res.status(401).json({ error: 'Only MUET student email addresses are allowed' });
  }
  const user = store.getUsers().find((u) => u.email.toLowerCase() === lowerEmail && u.password === password);
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  return res.json(user);
});

// ---------------- Services API ----------------
// Fetch a list of services with optional search, category filter and pagination
app.get('/api/services', (req, res) => {
  const { q, category, page = 1, pageSize = 8 } = req.query;
  let list = store.getServices();

  // Filter by category (except 'All' which is ignored)
  if (category && category !== 'All') {
    list = list.filter((s) => s.category === category);
  }
  // Search by keyword in title or description
  if (q) {
    list = list.filter((s) =>
      s.title.toLowerCase().includes(q.toLowerCase()) ||
      s.description.toLowerCase().includes(q.toLowerCase())
    );
  }
  // Pagination
  const total = list.length;
  const p = parseInt(page, 10);
  const ps = parseInt(pageSize, 10);
  const start = (p - 1) * ps;
  const end = start + ps;
  return res.json({ data: list.slice(start, end), total, page: p, pageSize: ps });
});

// Fetch a single service by ID
app.get('/api/services/:id', (req, res) => {
  const s = store.getServices().find((x) => x.id === req.params.id);
  if (!s) {
    return res.status(404).json({ error: 'Not found' });
  }
  return res.json(s);
});

// Create a new service
app.post('/api/services', (req, res) => {
  const services = store.getServices();
  // Generate new ID and default analytics fields
  const newService = {
    ...req.body,
    id: 's' + (services.length + 1),
    views: 0,
    inquiries: 0,
    rating: 0,
    ratingCount: 0
  };
  services.unshift(newService);
  store.saveServices(services);
  return res.json(newService);
});

// Update an existing service
app.put('/api/services/:id', (req, res) => {
  const services = store.getServices();
  const idx = services.findIndex((s) => s.id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ error: 'Not found' });
  }
  services[idx] = { ...services[idx], ...req.body, id: req.params.id };
  store.saveServices(services);
  return res.json(services[idx]);
});

// Delete a service
app.delete('/api/services/:id', (req, res) => {
  const services = store.getServices().filter((s) => s.id !== req.params.id);
  store.saveServices(services);
  return res.json({ ok: true });
});

// ---------------- Messages API ----------------
// Return all messages (demo only)
app.get('/api/messages', (req, res) => {
  return res.json(store.getMessages());
});

// Return messages for a particular service ID
app.get('/api/messages/:serviceId', (req, res) => {
  const msgs = store.getMessages().filter((m) => m.serviceId === req.params.serviceId);
  return res.json(msgs);
});

// Post a new message (demo chat)
app.post('/api/messages', (req, res) => {
  const messages = store.getMessages();
  const msg = {
    ...req.body,
    id: 'm' + (messages.length + 1),
    createdAt: new Date().toISOString()
  };
  messages.push(msg);
  store.saveMessages(messages);
  return res.json(msg);
});

// Start the server
const PORT = process.env.PORT || 5179;
app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});