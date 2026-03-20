// server.js — HireX Express backend
// Serves static files from /public and exposes a REST API for applications

const express = require('express');
const fs      = require('fs');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;
const FILE = path.join(__dirname, 'data.json');

// ── Middleware ───────────────────────────────────────────────
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── Helpers ──────────────────────────────────────────────────
function readData() {
  if (!fs.existsSync(FILE)) {
    fs.writeFileSync(FILE, JSON.stringify({ applications: [] }, null, 2));
  }
  return JSON.parse(fs.readFileSync(FILE, 'utf8'));
}

function writeData(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

const STAGES = [
  'Applied',
  'HR Screening',
  'Technical Round',
  'Selected'
];

// ── Routes ───────────────────────────────────────────────────

// GET all applications
app.get('/api/applications', (req, res) => {
  const data = readData();
  res.json(data.applications);
});

// POST new application
app.post('/api/apply', (req, res) => {
  const { name, college, role, salary, phone, email } = req.body;

  if (!name || !college || !role || !salary || !phone || !email) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  const data = readData();
  const newApp = {
    id:         Date.now(),
    name,
    college,
    role,
    salary,
    phone,
    email,
    status:     'Applied',
    stageIndex: 0,
    rejected:   false,
    appliedAt:  new Date().toISOString()
  };

  data.applications.push(newApp);
  writeData(data);
  res.status(201).json({ message: 'Application submitted successfully.', application: newApp });
});

// POST advance to next stage
app.post('/api/next-stage', (req, res) => {
  const { id } = req.body;
  const data   = readData();
  const app    = data.applications.find(a => a.id == id);

  if (!app) return res.status(404).json({ error: 'Application not found.' });
  if (app.rejected) return res.status(400).json({ error: 'Application already rejected.' });

  if (app.stageIndex < STAGES.length - 1) {
    app.stageIndex++;
    app.status = STAGES[app.stageIndex];
    writeData(data);
    return res.json({ message: 'Moved to next stage.', status: app.status });
  }

  res.json({ message: 'Already at final stage.', status: app.status });
});

// POST update status directly
app.post('/api/update-status', (req, res) => {
  const { id, status } = req.body;
  const data = readData();
  const app  = data.applications.find(a => a.id == id);

  if (!app) return res.status(404).json({ error: 'Application not found.' });

  const idx = STAGES.indexOf(status);
  app.status     = status;
  app.stageIndex = idx >= 0 ? idx : app.stageIndex;
  app.rejected   = status === 'Rejected';
  writeData(data);
  res.json({ message: 'Status updated.', status: app.status });
});

// POST reject
app.post('/api/reject', (req, res) => {
  const { id } = req.body;
  const data   = readData();
  const app    = data.applications.find(a => a.id == id);

  if (!app) return res.status(404).json({ error: 'Application not found.' });

  app.status   = 'Rejected';
  app.rejected = true;
  writeData(data);
  res.json({ message: 'Application rejected.' });
});

// Catch-all: serve index.html for any unknown route (SPA fallback)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ── Start ────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅  HireX server running → http://localhost:${PORT}`);
});
