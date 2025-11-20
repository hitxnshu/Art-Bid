export async function fetchJSON(url, options = {}) {
  const res = await fetch(url, options);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

export async function getOverview(params = {}) {
  const qs = new URLSearchParams(params).toString();
  return fetchJSON(`/api/admin/overview${qs ? `?${qs}` : ''}`);
}

export async function getArtists() {
  return fetchJSON('/api/artists');
}

export async function getModeration() {
  return fetchJSON('/api/moderation');
}

export async function approveModeration(id) {
  const res = await fetch(`/api/moderation/${id}/approve`, { method: 'POST' });
  if (!res.ok) throw new Error('Approve failed');
  return res.json();
}

export async function rejectModeration(id) {
  const res = await fetch(`/api/moderation/${id}/reject`, { method: 'POST' });
  if (!res.ok) throw new Error('Reject failed');
  return res.json();
}

export async function exportReports() {
  const res = await fetch('/api/reports/export');
  if (!res.ok) throw new Error('Export failed');
  const blob = await res.blob();
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'auctions-report.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.URL.revokeObjectURL(url);
}