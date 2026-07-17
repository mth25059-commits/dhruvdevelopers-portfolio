import { redis, telegram, telegramConfig } from './_config.js';

const reply = (token, chatId, text) => telegram(token, 'sendMessage', { chat_id: chatId, text });

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const { token, adminId, webhookSecret } = telegramConfig();
    return res.status(200).json({
      ok: true,
      configured: Boolean(token && adminId),
      hasWebhookSecret: Boolean(webhookSecret),
      hint: 'Register this endpoint with Telegram setWebhook before sending commands.'
    });
  }
  if (req.method !== 'POST') return res.status(405).end();

  const { token, adminId, webhookSecret } = telegramConfig();
  if (webhookSecret && req.headers['x-telegram-bot-api-secret-token'] !== webhookSecret) return res.status(401).end();
  const msg = req.body?.message;
  if (!token || !adminId) {
    console.error('Telegram webhook config missing', { hasToken: Boolean(token), hasAdminId: Boolean(adminId) });
    return res.status(503).json({ error: 'Telegram is not configured' });
  }
  if (!msg?.text) return res.status(200).json({ ok: true });

  const sender = String(msg.from?.id || '');
  if (sender !== adminId) {
    await reply(token, msg.chat.id, `This bot is private. Your Telegram user ID is ${sender}. Send this ID to the admin to receive contact alerts.`);
    return res.status(200).json({ ok: true });
  }

  const [rawCommand, rawId] = msg.text.trim().split(/\s+/);
  const command = rawCommand.toLowerCase().split('@')[0];
  const id = rawId && /^-?\d+$/.test(rawId) ? rawId : '';

  try {
    if (command === '/start' || command === '/help') {
      await reply(token, msg.chat.id, 'Admin commands:\n/add USER_ID\n/remove USER_ID\n/list\n/available\n/unavailable\n/status');
    } else if (command === '/add' && id) {
      await redis('sadd', 'portfolio:recipients', id);
      await reply(token, msg.chat.id, `Access added: ${id}\nThat user must open this bot and press Start before alerts can be delivered.`);
    } else if (command === '/remove' && id) {
      await redis('srem', 'portfolio:recipients', id);
      await reply(token, msg.chat.id, `Access removed: ${id}`);
    } else if (command === '/list') {
      const ids = await redis('smembers', 'portfolio:recipients');
      await reply(token, msg.chat.id, `Admin: ${adminId}\nAdditional recipients:\n${ids?.length ? ids.join('\n') : 'None'}`);
    } else if (command === '/available' || command === '/unavailable') {
      const status = command.slice(1);
      await redis('set', 'portfolio:availability', status);
      await reply(token, msg.chat.id, `${status === 'available' ? '🟢' : '🔴'} Portfolio status: ${status.toUpperCase()}`);
    } else if (command === '/status') {
      const status = await redis('get', 'portfolio:availability') || 'available';
      await reply(token, msg.chat.id, `${status === 'available' ? '🟢' : '🔴'} Portfolio status: ${status.toUpperCase()}`);
    } else {
      await reply(token, msg.chat.id, 'Invalid command. Use /help to see commands.');
    }
  } catch (error) {
    console.error('Telegram webhook command failed:', error.message);
    await reply(token, msg.chat.id, `Command failed: ${error.message}`).catch(() => {});
  }

  return res.status(200).json({ ok: true });
}
