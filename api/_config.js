export function telegramConfig() {
  return {
    token: process.env.TELEGRAM_BOT_TOKEN || process.env.BOT_TOKEN || '',
    adminId: String(process.env.TELEGRAM_ADMIN_ID || process.env.TELEGRAM_CHAT_ID || process.env.TELEGRAM_USER_ID || ''),
    webhookSecret: process.env.TELEGRAM_WEBHOOK_SECRET || ''
  };
}

export function redisConfig() {
  return {
    url: (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '').replace(/\/$/, ''),
    token: process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || ''
  };
}

export async function redis(command, ...args) {
  const { url, token } = redisConfig();
  if (!url || !token) throw new Error('Redis is not configured');
  const path = [command, ...args].map(value => encodeURIComponent(String(value))).join('/');
  const response = await fetch(`${url}/${path}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store'
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || data.error) throw new Error(data.error || `Redis request failed (${response.status})`);
  return data.result;
}

export async function telegram(token, method, body) {
  const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.ok) throw new Error(data.description || `Telegram request failed (${response.status})`);
  return data.result;
}
