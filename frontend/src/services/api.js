const adminKey = import.meta.env.VITE_ADMIN_KEY || 'change-this-admin-key'

export async function getSiteContent() {
  const response = await fetch('/api/site-content')
  return response.json()
}

export async function saveSiteContent(content) {
  const response = await fetch('/api/site-content', { method: 'PUT', headers: { 'Content-Type': 'application/json', 'x-admin-key': adminKey }, body: JSON.stringify(content) })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message || 'Unable to save content.')
  return data
}

export async function getContacts() {
  const response = await fetch('/api/contacts', { headers: { 'x-admin-key': adminKey } })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message || 'Unable to load enquiries.')
  return data
}

export async function submitContact(payload) {
  const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message || 'Unable to send your enquiry.')
  return data
}
