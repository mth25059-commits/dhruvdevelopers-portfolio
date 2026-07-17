import { redis, telegram, telegramConfig } from './_config.js';

const escapeHtml = value => String(value || '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { token, adminId } = telegramConfig();
  if (!token || !adminId) {
    console.error('Telegram config missing', { hasToken: Boolean(token), hasAdminId: Boolean(adminId) });
    return res.status(503).json({ error: 'Telegram is not configured. Set TELEGRAM_BOT_TOKEN and TELEGRAM_ADMIN_ID.' });
  }

  const { name, email, phone, message } = req.body || {};
  if (!name || !email || !message || String(message).length > 4000) {
    return res.status(400).json({ error: 'Please complete required fields' });
  }

  let stored = [];
  try {
    stored = await redis('smembers', 'portfolio:recipients');
  } catch (error) {
    // Contact delivery to the admin must still work if optional Redis is absent.
    console.warn('Additional Telegram recipients unavailable:', error.message);
  }

  const recipients = [...new Set([
    adminId,
    ...(Array.isArray(stored) ? stored.map(String) : [])
  ].filter(Boolean))];

  const text = `<b>New DHRUVDEV enquiry</b>\n\n<b>Name:</b> ${escapeHtml(name)}\n<b>Email:</b> ${escapeHtml(email)}\n<b>Phone:</b> ${escapeHtml(phone || 'Not provided')}\n\n<b>Message:</b>\n${escapeHtml(message)}`;
  const deliveries = await Promise.allSettled(recipients.map(chat_id => telegram(token, 'sendMessage', {
    chat_id,
    text,
    parse_mode: 'HTML',
    disable_web_page_preview: true
  })));

  const delivered = deliveries.filter(result => result.status === 'fulfilled').length;
  deliveries.forEach((result, index) => {
    if (result.status === 'rejected') console.error(`Telegram delivery failed for recipient ${recipients[index]}:`, result.reason.message);
  });
  if (!delivered) return res.status(502).json({ error: 'Telegram delivery failed. Confirm the bot token, chat ID, and that the user started the bot.' });

  return res.status(200).json({ ok: true, delivered });
}
