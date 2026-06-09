const express = require('express');
const session = require('express-session');
const cors    = require('cors');
const path    = require('path');
const os      = require('os');

function getLocalIP() {
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) return net.address;
    }
  }
  return 'localhost';
}

const app        = express();
const PORT       = process.env.PORT || 3002;
const isProd     = process.env.NODE_ENV === 'production';

// ── Trust Railway / Heroku reverse proxy so req.secure works and
//    secure cookies are set correctly over HTTPS ──
if (isProd) app.set('trust proxy', 1);

// ── CORS ──
app.use(cors({
  origin: isProd
    ? false   // same-origin only in production (Railway serves everything from one domain)
    : [`http://localhost:${PORT}`, `http://127.0.0.1:${PORT}`],
  credentials: true
}));

// ── Body parsers ──
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Sessions ──
app.use(session({
  secret: process.env.SESSION_SECRET || 'aylan-dev-secret-change-in-production',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: isProd,   // true on Railway (HTTPS), false on localhost
    sameSite: 'lax',
    maxAge: 8 * 60 * 60 * 1000  // 8 hours
  }
}));

// ── API routes (before static so /api/* never hits the file system) ──
app.use('/api',       require('./routes/public'));
app.use('/api/admin', require('./routes/admin'));

// ── Static files (after routes) ──
app.use(express.static(path.join(__dirname, '..', 'public')));

// ── HTML page routes ──
const pub = (file) => (_, res) =>
  res.sendFile(path.join(__dirname, '..', 'public', file));

app.get('/',                   pub('index.html'));
app.get('/inscription',        pub('inscription.html'));
app.get('/confirmation',       pub('confirmation.html'));
app.get('/admin',              pub('admin-login.html'));
app.get('/admin/dashboard',    pub('admin-dashboard.html'));

// ── 404 fallback ──
app.use((_, res) => res.status(404).send('Page not found'));

const localIP = getLocalIP();

app.listen(PORT, '0.0.0.0', () => {
  console.log('');
  console.log('================================');
  console.log('  ✂️   Académie Aylan — RUNNING');
  console.log('================================');
  console.log(`💻  Local:  http://localhost:${PORT}`);
  console.log(`📱  Phone:  http://${localIP}:${PORT}`);
  console.log(`🔑  Admin:  http://${localIP}:${PORT}/admin`);
  console.log('================================');
  console.log('');
});
