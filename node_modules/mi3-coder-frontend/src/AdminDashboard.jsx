import { useEffect, useState } from 'react'
import { ArrowLeft, Clock3, Mail, RefreshCw, ShieldCheck, Users } from 'lucide-react'

const adminKey = import.meta.env.VITE_ADMIN_KEY || 'change-this-admin-key'

export default function AdminDashboard() {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadContacts() {
    setLoading(true)
    setError('')
    try {
      const response = await fetch('/api/contacts', { headers: { 'x-admin-key': adminKey } })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Unable to load enquiries.')
      setContacts(data)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadContacts() }, [])

  return <div className="admin-shell">
    <header className="admin-header"><a className="brand" href="/"><span className="brand-mark">M</span><span>MI3 <b>CODER</b></span></a><a className="admin-back" href="/"><ArrowLeft size={16} /> View website</a></header>
    <main className="admin-main">
      <div className="admin-heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> Secure workspace</div><h1>Enquiries overview</h1><p>Manage incoming project conversations from one place.</p></div><button className="admin-refresh" onClick={loadContacts} disabled={loading}><RefreshCw size={16} className={loading ? 'spin' : ''} /> Refresh</button></div>
      <div className="admin-stats"><div><span><Users size={17} /> Total enquiries</span><strong>{contacts.length}</strong></div><div><span><Clock3 size={17} /> Latest status</span><strong>{contacts.length ? 'New' : '—'}</strong></div><div><span><ShieldCheck size={17} /> Workspace</span><strong>Private</strong></div></div>
      <section className="admin-table-card"><div className="admin-table-header"><div><h2>Recent enquiries</h2><p>New submissions appear here automatically after refresh.</p></div><span className="admin-count">{contacts.length} total</span></div>{loading ? <div className="admin-empty">Loading enquiries…</div> : error ? <div className="admin-empty admin-error">{error}<button onClick={loadContacts}>Try again</button></div> : contacts.length === 0 ? <div className="admin-empty"><Mail size={26} /><strong>No enquiries yet</strong><span>When someone submits the contact form, it will appear here.</span></div> : <div className="admin-table-wrap"><table><thead><tr><th>Contact</th><th>Service</th><th>Message</th><th>Received</th></tr></thead><tbody>{contacts.map((contact) => <tr key={contact._id}><td><strong>{contact.name}</strong><a href={`mailto:${contact.email}`}>{contact.email}</a></td><td><span className="service-pill">{contact.service}</span></td><td className="message-cell">{contact.message}</td><td>{new Date(contact.createdAt).toLocaleDateString()}</td></tr>)}</tbody></table></div>}</section>
    </main>
  </div>
}
