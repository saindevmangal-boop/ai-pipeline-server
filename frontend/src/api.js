const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`)
  }
  return data
}

export const api = {
  health: () => request('/health'),
  generate: (prompt) =>
    request('/api/ai/generate', {
      method: 'POST',
      body: JSON.stringify({ prompt }),
    }),
  listEntries: () => request('/api/data'),
  createEntry: (title, body) =>
    request('/api/data', {
      method: 'POST',
      body: JSON.stringify({ title, body }),
    }),
  deleteEntry: (id) => request(`/api/data/${id}`, { method: 'DELETE' }),
}