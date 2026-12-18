// Voice API client. Requests go to /voice-api on this site; the nginx proxy
// (production) or Vite dev server (local) forwards them and adds the API key.
const BASE = '/voice-api';

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
  });
  if (!res.ok) {
    let detail = '';
    try {
      const body = await res.json();
      detail = typeof body.detail === 'string' ? body.detail : '';
    } catch {
      /* not JSON */
    }
    throw new Error(`Voice API error ${res.status}${detail ? `: ${detail}` : ''}`);
  }
  return res.json();
}

/** GET /calls/options → { statuses, terminal_statuses, agents } */
export function fetchCallOptions() {
  return request('/calls/options');
}

/**
 * POST /calls → { items, next_cursor }
 * Empty filters are left out, because the API treats a missing field as "all".
 */
export function fetchCalls({ statuses = [], agentId = '', limit = 50, cursor = null }) {
  const body = { limit };
  if (statuses.length) body.status = statuses;
  if (agentId) body.agent_id = agentId;
  if (cursor) body.cursor = cursor;
  return request('/calls', { method: 'POST', body: JSON.stringify(body) });
}
