// Display helpers for Voice API values.

/** welcome_ie → "Welcome IE" */
export function agentLabel(agentId) {
  if (!agentId) return '—';
  const parts = agentId.split('_');
  const last = parts.length > 1 ? parts.pop().toUpperCase() : null;
  const words = parts.map((p) => p.charAt(0).toUpperCase() + p.slice(1));
  return last ? `${words.join(' ')} ${last}` : words.join(' ');
}

/** NO_ANSWER → "No Answer" */
export function statusLabel(status) {
  return status
    .toLowerCase()
    .split('_')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

const STATUS_TONE = {
  COMPLETED: 'success',
  SCHEDULED: 'active',
  QUEUED: 'active',
  INITIATING: 'active',
  RINGING: 'active',
  CONNECTED: 'active',
  NO_ANSWER: 'warning',
  BUSY: 'warning',
  VOICEMAIL: 'warning',
  FAILED: 'danger',
  INITIATION_UNKNOWN: 'danger',
  NEEDS_RECONCILIATION: 'danger',
  CANCELED: 'neutral',
};

export function statusTone(status) {
  return STATUS_TONE[status] ?? 'neutral';
}

/** ISO time → ["18/12/2026", "03:52 PM"], in the viewer's local time zone */
export function formatDateTime(iso) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  const date = d.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const time = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: true }).toUpperCase();
  return [date, time];
}
