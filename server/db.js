// NOTE: On Railway free tier the filesystem is ephemeral — data resets on redeploy.
// For permanent data add a Railway Persistent Volume or migrate to Railway PostgreSQL.
const Database = require('better-sqlite3');
const bcrypt    = require('bcrypt');
const path      = require('path');

const dbPath = process.env.DATABASE_PATH ||
               path.join(__dirname, '..', 'database.sqlite');

const db = new Database(dbPath);

// ── WAL mode for better concurrent read performance ──
db.pragma('journal_mode = WAL');

// ── Schema ──
db.exec(`
  CREATE TABLE IF NOT EXISTS programs (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    name        TEXT    NOT NULL,
    description TEXT,
    start_date  TEXT    NOT NULL,
    end_date    TEXT    NOT NULL,
    duration    TEXT    NOT NULL DEFAULT '',
    price       REAL    NOT NULL,
    is_active   INTEGER NOT NULL DEFAULT 1,
    created_at  TEXT    NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS registrations (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name   TEXT    NOT NULL,
    last_name    TEXT    NOT NULL,
    phone        TEXT    NOT NULL,
    city         TEXT    NOT NULL,
    program_id   INTEGER NOT NULL,
    program_name TEXT    NOT NULL,
    status       TEXT    NOT NULL DEFAULT 'pending',
    notes        TEXT    NOT NULL DEFAULT '',
    created_at   TEXT    NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (program_id) REFERENCES programs(id)
  );

  CREATE TABLE IF NOT EXISTS settings (
    key   TEXT PRIMARY KEY,
    value TEXT NOT NULL DEFAULT ''
  );

  CREATE TABLE IF NOT EXISTS admins (
    id       INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT    UNIQUE NOT NULL,
    password TEXT    NOT NULL
  );
`);

// ── Seed default settings (INSERT OR IGNORE — never overwrite existing data) ──
const setSetting = db.prepare('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)');
setSetting.run('admin_whatsapp',  '213XXXXXXXXX');
setSetting.run('ccp_number',      'XXXXXXXXXX clé XX');
setSetting.run('deposit_percent', '10');
setSetting.run('owner_name',      'أستاذ أيلان');
setSetting.run('school_phone',    '+213 000 000 000');
setSetting.run('school_email',    'contact@academie-aylan.dz');
setSetting.run('school_address',  'الجزائر');

// ── Seed default admin: admin / aylan2024 (bcrypt-hashed) ──
const existingAdmin = db.prepare('SELECT id FROM admins WHERE username = ?').get('admin');
if (!existingAdmin) {
  const hash = bcrypt.hashSync('aylan2024', 10);
  db.prepare('INSERT INTO admins (username, password) VALUES (?, ?)').run('admin', hash);
}

// ── Seed sample programs if none exist ──
const programCount = db.prepare('SELECT COUNT(*) AS c FROM programs').get().c;
if (programCount === 0) {
  const ins = db.prepare(`
    INSERT INTO programs (name, description, start_date, end_date, duration, price, is_active)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  ins.run(
    'دورة الحلاقة الاحترافية',
    'دورة شاملة تغطي أساسيات الحلاقة الاحترافية: تقنيات القص والتشكيل والعناية بالشعر واللحية.',
    '2026-07-01', '2026-09-30', '3 أشهر', 45000, 1
  );
  ins.run(
    'دورة الحلاقة المتقدمة',
    'للمحترفين الراغبين في الارتقاء بمستواهم مع تقنيات حديثة وأساليب عالمية في تصفيف الشعر.',
    '2026-07-15', '2026-08-15', 'شهر واحد', 25000, 1
  );
  ins.run(
    'دورة اللحية والعناية',
    'متخصصة في فن تشكيل اللحية وتقنيات الحلاقة التقليدية بالموس والأدوات الاحترافية.',
    '2026-08-01', '2026-08-31', 'شهر واحد', 18000, 1
  );
}

module.exports = db;
