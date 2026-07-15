async function getStatus() {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) return 'available';
  const response = await fetch(`${url}/get/${encodeURIComponent('portfolio:availability')}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store'
  });
  if (!response.ok) return 'available';
  return (await response.json()).result || 'available';
}
export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  const status = await getStatus();
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  return res.status(200).json({ available: status !== 'unavailable', status });
}
