const express = require('express');
const router  = express.Router();
const db      = require('../db');

// ── helpers ──
function sanitize(str) {
  return String(str ?? '').replace(/[<>"'`]/g, '').trim();
}

// GET /api/programs  — active programs only
router.get('/programs', (req, res) => {
  const programs = db.prepare(
    'SELECT * FROM programs WHERE is_active = 1 ORDER BY start_date ASC'
  ).all();
  res.json(programs);
});

// GET /api/programs/:id  — single program (active or not; inscription page needs it)
router.get('/programs/:id', (req, res) => {
  const program = db.prepare('SELECT * FROM programs WHERE id = ?').get(req.params.id);
  if (!program) return res.status(404).json({ error: 'البرنامج غير موجود' });
  res.json(program);
});

// GET /api/settings/public  — only the keys clients need
router.get('/settings/public', (req, res) => {
  const rows = db.prepare(
    `SELECT key, value FROM settings
     WHERE key IN ('admin_whatsapp','ccp_number','deposit_percent','owner_name',
                   'school_phone','school_email','school_address')`
  ).all();
  const out = {};
  rows.forEach(r => { out[r.key] = r.value; });
  res.json(out);
});

// POST /api/register  — save a new registration
router.post('/register', (req, res) => {
  const first_name   = sanitize(req.body.first_name);
  const last_name    = sanitize(req.body.last_name);
  const phone        = sanitize(req.body.phone);
  const city         = sanitize(req.body.city);
  const program_id   = parseInt(req.body.program_id, 10);

  // Validate
  if (!first_name || !last_name || !phone || !city || !program_id) {
    return res.status(400).json({ error: 'جميع الحقول مطلوبة' });
  }
  if (!/^[0-9+\s\-]{7,20}$/.test(phone)) {
    return res.status(400).json({ error: 'رقم الهاتف غير صحيح' });
  }

  const program = db.prepare(
    'SELECT * FROM programs WHERE id = ? AND is_active = 1'
  ).get(program_id);
  if (!program) return res.status(404).json({ error: 'البرنامج غير موجود أو غير نشط' });

  const stmt = db.prepare(`
    INSERT INTO registrations (first_name, last_name, phone, city, program_id, program_name)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(first_name, last_name, phone, city, program_id, program.name);

  res.json({ success: true, id: result.lastInsertRowid });
});

module.exports = router;
