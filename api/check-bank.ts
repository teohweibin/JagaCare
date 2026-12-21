import { lookupPenipuMYBank } from './_lib/penipumy.js';

// GET /api/check-bank?q=<account number> — PenipuMY bank account lookup. The key stays on the server.
export async function GET(request: Request) {
  const q = (new URL(request.url).searchParams.get('q') ?? '').trim();
  if (!q || q.length > 32) {
    return Response.json({ available: false, reason: 'Missing or invalid bank account.' }, { status: 400 });
  }
  const lookup = await lookupPenipuMYBank(q);
  return Response.json(lookup, { headers: { 'Cache-Control': 'no-store' } });
}
