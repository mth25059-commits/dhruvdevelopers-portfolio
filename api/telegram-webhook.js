const api = token => `https://api.telegram.org/bot${token}`;
async function redis(command, ...args) {
  const response = await fetch(`${process.env.KV_REST_API_URL}/${[command, ...args].map(encodeURIComponent).join('/')}`, { headers: { Authorization: `Bearer ${process.env.KV_REST_API_TOKEN}` } });
  return (await response.json()).result;
}
async function reply(token, chatId, text) {
  return fetch(`${api(token)}/sendMessage`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: chatId, text }) });
}
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  if (process.env.TELEGRAM_WEBHOOK_SECRET && req.headers['x-telegram-bot-api-secret-token'] !== process.env.TELEGRAM_WEBHOOK_SECRET) return res.status(401).end();
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const adminId = String(process.env.TELEGRAM_ADMIN_ID || '');
  const msg = req.body?.message;
  if (!token || !msg?.text) return res.status(200).json({ ok: true });
  const sender = String(msg.from?.id || '');
  if (sender !== adminId) { await reply(token, msg.chat.id, 'This bot is private.'); return res.status(200).json({ ok: true }); }
  const [command, rawId] = msg.text.trim().split(/\s+/);
  const id = rawId?.replace(/\D/g, '');
  if (command === '/add' && id) { await redis('sadd', 'portfolio:recipients', id); await reply(token, msg.chat.id, `Access added: ${id}`); }
  else if (command === '/remove' && id) { await redis('srem', 'portfolio:recipients', id); await reply(token, msg.chat.id, `Access removed: ${id}`); }
  else if (command === '/list') { const ids = await redis('smembers', 'portfolio:recipients'); await reply(token, msg.chat.id, `Admin: ${adminId}\nAdditional recipients:\n${ids?.length ? ids.join('\n') : 'None'}`); }
  else if (command === '/available') { await redis('set', 'portfolio:availability', 'available'); await reply(token, msg.chat.id, '🟢 Portfolio status: AVAILABLE'); }
  else if (command === '/unavailable') { await redis('set', 'portfolio:availability', 'unavailable'); await reply(token, msg.chat.id, '🔴 Portfolio status: UNAVAILABLE'); }
  else if (command === '/status') { const status = await redis('get', 'portfolio:availability') || 'available'; await reply(token, msg.chat.id, `${status === 'available' ? '🟢' : '🔴'} Portfolio status: ${status.toUpperCase()}`); }
  else await reply(token, msg.chat.id, 'Admin commands:\n/add USER_ID\n/remove USER_ID\n/list\n/available\n/unavailable\n/status');
  return res.status(200).json({ ok: true });
}
