const TG_API = token => `https://api.telegram.org/bot${token}`;
const escapeHtml = value => String(value || '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
async function redis(command, ...args) {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  const response = await fetch(`${url}/${[command, ...args].map(encodeURIComponent).join('/')}`, { headers: { Authorization: `Bearer ${token}` } });
  const data = await response.json();
  return data.result;
}
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const adminId = process.env.TELEGRAM_ADMIN_ID;
  if (!token || !adminId) return res.status(503).json({ error: 'Messaging is not configured' });
  const { name, email, phone, message } = req.body || {};
  if (!name || !email || !message || String(message).length > 4000) return res.status(400).json({ error: 'Please complete required fields' });
  const stored = await redis('smembers', 'portfolio:recipients');
  const recipients = [...new Set([String(adminId), ...(Array.isArray(stored) ? stored.map(String) : [])])];
  const text = `<b>New DHRUVDEV enquiry</b>\n\n<b>Name:</b> ${escapeHtml(name)}\n<b>Email:</b> ${escapeHtml(email)}\n<b>Phone:</b> ${escapeHtml(phone || 'Not provided')}\n\n<b>Message:</b>\n${escapeHtml(message)}`;
  const results = await Promise.all(recipients.map(chat_id => fetch(`${TG_API(token)}/sendMessage`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id, text, parse_mode: 'HTML', disable_web_page_preview: true }) })));
  if (!results.some(r => r.ok)) return res.status(502).json({ error: 'Telegram delivery failed' });
  return res.status(200).json({ ok: true });
}
