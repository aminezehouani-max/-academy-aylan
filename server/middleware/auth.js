/**
 * Middleware: protect admin API routes.
 * Returns 401 JSON if the session has no adminId.
 * For HTML page guards, redirect to /admin instead.
 */
function requireAdmin(req, res, next) {
  if (req.session && req.session.adminId) {
    return next();
  }
  // Distinguish XHR / fetch from browser navigation
  const wants_json =
    req.headers['accept']?.includes('application/json') ||
    req.headers['content-type']?.includes('application/json') ||
    req.xhr;

  if (wants_json) {
    return res.status(401).json({ error: 'غير مصرح — يرجى تسجيل الدخول أولاً' });
  }
  return res.redirect('/admin');
}

module.exports = { requireAdmin };
