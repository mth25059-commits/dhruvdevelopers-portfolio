import { redis } from './_config.js';

async function getStatus() {
  try {
    const value = await redis('get', 'portfolio:availability');
    return value === 'unavailable' ? 'unavailable' : 'available';
  } catch (error) {
    console.warn('Availability storage unavailable:', error.message);
    return 'available';
  }
}

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  const status = await getStatus();
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  return res.status(200).json({ available: status === 'available', status });
}
