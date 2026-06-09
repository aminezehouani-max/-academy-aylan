/* ============================================================
   ACADÉMIE AYLAN — Shared utilities
   ============================================================ */

/* ── Toast notification ── */
function showToast(msg, duration = 3000) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

/* ── Highlight active language button ── */
function updateActiveLangBtn() {
  const lang = (typeof I18n !== 'undefined') ? I18n.currentLang : 'ar';
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

/* ── Build multilingual WhatsApp message ── */
function buildWhatsAppMessage(data, program, settings) {
  const t  = (key) => (typeof I18n !== 'undefined') ? I18n.t(key) : key;
  const cur = t('currency');
  const depositAmount = Math.ceil(program.price * (settings.deposit_percent / 100));

  return [
    t('wa_greeting'),
    `${t('wa_register')}: ${program.name}`,
    `${t('wa_fullname')}: ${data.first_name} ${data.last_name}`,
    `${t('wa_phone')}: ${data.phone}`,
    `${t('wa_city')}: ${data.city}`,
    `${t('wa_dates')}: ${program.start_date} → ${program.end_date}`,
    `${t('wa_price')}: ${Number(program.price).toLocaleString()} ${cur}`,
    `${t('wa_deposit')} (${settings.deposit_percent}%): ${depositAmount.toLocaleString()} ${cur}`,
    `${t('wa_ccp')}: ${settings.ccp_number}`,
  ].join('\n');
}

/* ── Close modals on overlay click ── */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.classList.remove('open');
    });
  });
});

/* ── Close modals on Escape ── */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open')
            .forEach(m => m.classList.remove('open'));
  }
});
