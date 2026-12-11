import { getStore } from '@netlify/blobs';

const OWNER = 'prabhatshekhar734';

export default {
  // Har naya form submission yahan save hota hai
  async formSubmitted(event) {
    const { name = '', email = '', message = '', page = '' } = event.data || {};
    await getStore('messages').setJSON(`${Date.now()}-${crypto.randomUUID()}`, { name, email, message, page, date: new Date().toISOString() });
  },

  // Admin panel: sirf repo owner padh ya delete kar sakta hai
  async fetch(req) {
    const auth = req.headers.get('authorization');
    const who = auth && await fetch('https://api.github.com/user', { headers: { authorization: auth, 'user-agent': 'portfolio-admin' } });
    if (!who?.ok || (await who.json()).login !== OWNER) return new Response('Unauthorized', { status: 401 });
    const store = getStore('messages');
    if (req.method === 'DELETE') {
      await store.delete(new URL(req.url).searchParams.get('id'));
      return new Response(null, { status: 204 });
    }
    const { blobs } = await store.list();
    const items = await Promise.all(blobs.map(async b => ({ id: b.key, ...await store.get(b.key, { type: 'json' }) })));
    return Response.json(items.sort((a, b) => b.id.localeCompare(a.id)), { headers: { 'cache-control': 'no-store' } });
  },

  config: { path: '/api/messages' }
};
