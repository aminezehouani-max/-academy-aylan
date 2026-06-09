const express = require('express');
const bcrypt  = require('bcrypt');
const router  = express.Router();
const db      = require('../db');
const { requireAdmin } = require('../middleware/auth');

// ── helpers ──
function sanitize(str) {
  return String(str ?? '').replace(/[<>"'`]/g, '').trim();
}

// ═══════════════════════════════════════════════
//  AUTH
// ═══════════════════════════════════════════════

// POST /api/admin/login
router.post('/login', async (req, res) => {
  const username = sanitize(req.body.username);
  const password = String(req.body.password ?? '');

  if (!username || !password) {
    return res.status(400).json({ error: 'أدخل اسم المستخدم وكلمة المرور' });
  }

  const admin = db.prepare('SELECT * FROM admins WHERE username = ?').get(username);
  if (!admin) return res.status(401).json({ error: 'بيانات الدخول غير صحيحة' });

  const match = await bcrypt.compare(password, admin.password);
  if (!match) return res.status(401).json({ error: 'بيانات الدخول غير صحيحة' });

  req.session.adminId       = admin.id;
  req.session.adminUsername = admin.username;

  // save session explicitly before responding so cookie is set before redirect
  req.session.save((err) => {
    if (err) return res.status(500).json({ error: 'خطأ في الجلسة' });
    res.json({ success: true });
  });
});

// POST /api/admin/logout
router.post('/logout', (req, res) => {
  req.session.destroy(() => res.json({ success: true }));
});

// GET /api/admin/check — lightweight auth probe (always returns JSON, never redirects)
router.get('/check', (req, res) => {
  if (req.session && req.session.adminId) {
    return res.json({ ok: true, username: req.session.adminUsername });
  }
  return res.status(401).json({ ok: false });
});

// GET /api/admin/me  — full session info (protected)
router.get('/me', requireAdmin, (req, res) => {
  res.json({ id: req.session.adminId, username: req.session.adminUsername });
});

// ═══════════════════════════════════════════════
//  PROGRAMS
// ═══════════════════════════════════════════════

router.get('/programs', requireAdmin, (req, res) => {
  const programs = db.prepare('SELECT * FROM programs ORDER BY created_at DESC').all();
  res.json(programs);
});

router.post('/programs', requireAdmin, (req, res) => {
  const { name, description, start_date, end_date, duration, price, is_active } = req.body;
  if (!name || !start_date || !end_date || !price) {
    return res.status(400).json({ error: 'الحقول المطلوبة: الاسم، تاريخ البداية، تاريخ النهاية، السعر' });
  }
  const result = db.prepare(`
    INSERT INTO programs (name, description, start_date, end_date, duration, price, is_active)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(
    sanitize(name),
    sanitize(description || ''),
    sanitize(start_date),
    sanitize(end_date),
    sanitize(duration || ''),
    parseFloat(price),
    is_active ? 1 : 0
  );
  res.json({ success: true, id: result.lastInsertRowid });
});

router.put('/programs/:id', requireAdmin, (req, res) => {
  const { name, description, start_date, end_date, duration, price, is_active } = req.body;
  db.prepare(`
    UPDATE programs
    SET name=?, description=?, start_date=?, end_date=?, duration=?, price=?, is_active=?
    WHERE id=?
  `).run(
    sanitize(name),
    sanitize(description || ''),
    sanitize(start_date),
    sanitize(end_date),
    sanitize(duration || ''),
    parseFloat(price),
    is_active ? 1 : 0,
    req.params.id
  );
  res.json({ success: true });
});

router.delete('/programs/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM programs WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// ═══════════════════════════════════════════════
//  REGISTRATIONS
// ═══════════════════════════════════════════════

router.get('/registrations', requireAdmin, (req, res) => {
  const { status, program_id, date_from, date_to, search } = req.query;

  let sql = `
    SELECT r.*, p.price AS program_price, p.duration AS program_duration
    FROM registrations r
    JOIN programs p ON r.program_id = p.id
    WHERE 1=1
  `;
  const params = [];

  if (status)     { sql += ' AND r.status = ?';                params.push(status); }
  if (program_id) { sql += ' AND r.program_id = ?';            params.push(program_id); }
  if (date_from)  { sql += ' AND DATE(r.created_at) >= ?';  params.push(date_from); }
  if (date_to)    { sql += ' AND DATE(r.created_at) <= ?';  params.push(date_to); }
  if (search) {
    sql += ' AND (r.first_name LIKE ? OR r.last_name LIKE ? OR r.phone LIKE ?)';
    const q = `%${search}%`;
    params.push(q, q, q);
  }

  sql += ' ORDER BY r.created_at DESC';

  const rows = db.prepare(sql).all(...params);
  res.json(rows);
});

// CSV export
router.get('/registrations/export', requireAdmin, (req, res) => {
  const rows = db.prepare(`
    SELECT r.id, r.first_name, r.last_name, r.phone, r.city,
           r.program_name, r.status, r.notes, r.created_at AS registered_at,
           p.price AS program_price
    FROM registrations r
    JOIN programs p ON r.program_id = p.id
    ORDER BY r.created_at DESC
  `).all();

  const cols = ['#','الاسم','اللقب','الهاتف','المدينة','البرنامج','الحالة','ملاحظات','تاريخ التسجيل','سعر البرنامج'];
  const csvRows = [
    '﻿' + cols.join(','),   // BOM for Excel Arabic support
    ...rows.map(r => [
      r.id,
      `"${r.first_name}"`,
      `"${r.last_name}"`,
      `"${r.phone}"`,
      `"${r.city}"`,
      `"${r.program_name}"`,
      r.status,
      `"${(r.notes || '').replace(/"/g,'""')}"`,
      r.registered_at,
      r.program_price
    ].join(','))
  ];

  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="registrations-${Date.now()}.csv"`);
  res.send(csvRows.join('\r\n'));
});

router.put('/registrations/:id/status', requireAdmin, (req, res) => {
  const { status, notes } = req.body;
  const allowed = ['pending', 'confirmed', 'cancelled'];
  if (!allowed.includes(status)) {
    return res.status(400).json({ error: 'حالة غير صالحة' });
  }
  db.prepare('UPDATE registrations SET status=?, notes=? WHERE id=?')
    .run(status, sanitize(notes || ''), req.params.id);
  res.json({ success: true });
});

router.delete('/registrations/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM registrations WHERE id=?').run(req.params.id);
  res.json({ success: true });
});

// ═══════════════════════════════════════════════
//  SETTINGS
// ═══════════════════════════════════════════════

router.get('/settings', requireAdmin, (req, res) => {
  const rows = db.prepare('SELECT key, value FROM settings').all();
  const out = {};
  rows.forEach(r => { out[r.key] = r.value; });
  res.json(out);
});

router.post('/settings', requireAdmin, (req, res) => {
  const upsert = db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)');
  const allowed = ['admin_whatsapp','ccp_number','deposit_percent','owner_name',
                   'school_phone','school_email','school_address'];
  const updateAll = db.transaction((data) => {
    for (const [key, value] of Object.entries(data)) {
      if (allowed.includes(key)) upsert.run(key, sanitize(String(value)));
    }
  });
  updateAll(req.body);
  res.json({ success: true });
});

// ═══════════════════════════════════════════════
//  STATS (dashboard overview)
// ═══════════════════════════════════════════════

router.get('/stats', requireAdmin, (req, res) => {
  const totalPrograms       = db.prepare("SELECT COUNT(*) AS c FROM programs WHERE is_active=1").get().c;
  const totalRegistrations  = db.prepare("SELECT COUNT(*) AS c FROM registrations").get().c;
  const pendingRegistrations= db.prepare("SELECT COUNT(*) AS c FROM registrations WHERE status='pending'").get().c;
  const confirmedRegistrations = db.prepare("SELECT COUNT(*) AS c FROM registrations WHERE status='confirmed'").get().c;
  res.json({ totalPrograms, totalRegistrations, pendingRegistrations, confirmedRegistrations });
});

module.exports = router;
