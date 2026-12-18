import { useEffect, useState } from 'react'
import { ArrowLeft, Clock3, FileText, Image, Mail, RefreshCw, Save, ShieldCheck, Sun, Users } from 'lucide-react'
import { getContacts, getSiteContent, saveSiteContent } from '../services/api'
import { defaultContent } from '../content'
import { useTheme } from '../context/ThemeContext'

const json = (value) => JSON.stringify(value, null, 2)

export default function AdminDashboard() {
  const { theme, toggleTheme } = useTheme()
  const [contacts, setContacts] = useState([])
  const [content, setContent] = useState(defaultContent)
  const [servicesText, setServicesText] = useState(json(defaultContent.services))
  const [projectsText, setProjectsText] = useState(json(defaultContent.projects))
  const [processText, setProcessText] = useState(json(defaultContent.process))
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function loadData() {
    setLoading(true); setError('')
    try { const [loadedContacts, loadedContent] = await Promise.all([getContacts(), getSiteContent()]); setContacts(loadedContacts); setContent(loadedContent); setServicesText(json(loadedContent.services)); setProjectsText(json(loadedContent.projects)); setProcessText(json(loadedContent.process)) } catch (requestError) { setError(requestError.message) } finally { setLoading(false) }
  }
  useEffect(() => { loadData() }, [])
  function update(field, value) { setContent((current) => ({ ...current, [field]: value })) }
  async function save() {
    setSaving(true); setError(''); setMessage('')
    try { const payload = { ...content, process: JSON.parse(processText), services: JSON.parse(servicesText), projects: JSON.parse(projectsText) }; const saved = await saveSiteContent(payload); setContent(saved); setServicesText(json(saved.services)); setProjectsText(json(saved.projects)); setProcessText(json(saved.process)); setMessage('Website content saved successfully.') } catch (saveError) { setError(saveError.message.includes('JSON') ? 'Process, services, or projects JSON is invalid.' : saveError.message) } finally { setSaving(false) }
  }
  return <div className="admin-shell"><header className="admin-header"><a className="brand" href="/"><span className="brand-mark">M</span><span>MI3 <b>CODER</b></span></a><div className="admin-header-actions"><button className="admin-icon-button" onClick={toggleTheme} aria-label="Toggle theme"><Sun size={17} /></button><a className="admin-back" href="/"><ArrowLeft size={16} /> View website</a></div></header><main className="admin-main"><div className="admin-heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> Secure workspace</div><h1>Website control center</h1><p>Edit content, images, services, projects, and review enquiries.</p></div><button className="admin-refresh" onClick={loadData} disabled={loading}><RefreshCw size={16} className={loading ? 'spin' : ''} /> Refresh</button></div><div className="admin-stats"><div><span><Users size={17} /> Total enquiries</span><strong>{contacts.length}</strong></div><div><span><FileText size={17} /> Editable sections</span><strong>9</strong></div><div><span><ShieldCheck size={17} /> Workspace</span><strong>Private</strong></div></div>{error && <p className="admin-banner error">{error}</p>}{message && <p className="admin-banner success">{message}</p>}<section className="admin-editor"><div className="admin-table-header"><div><h2>Homepage content</h2><p>These fields power the public website immediately after saving.</p></div><button className="admin-save" onClick={save} disabled={saving}><Save size={16} /> {saving ? 'Saving…' : 'Save changes'}</button></div><div className="admin-form-grid"><label>Hero eyebrow<input value={content.heroEyebrow} onChange={(event) => update('heroEyebrow', event.target.value)} /></label><label>Hero title<input value={content.heroTitle} onChange={(event) => update('heroTitle', event.target.value)} /></label><label className="full-field">Hero copy<textarea rows="3" value={content.heroCopy} onChange={(event) => update('heroCopy', event.target.value)} /></label><label className="full-field"><span><Image size={14} /> Hero image URL</span><input value={content.heroImage} onChange={(event) => update('heroImage', event.target.value)} /></label><label>About title<textarea rows="2" value={content.aboutTitle} onChange={(event) => update('aboutTitle', event.target.value)} /></label><label>Contact email<input type="email" value={content.contactEmail} onChange={(event) => update('contactEmail', event.target.value)} /></label><label className="full-field">About copy<textarea rows="4" value={content.aboutCopy} onChange={(event) => update('aboutCopy', event.target.value)} /></label><label className="full-field"><span>Services JSON</span><textarea className="code-input" rows="13" value={servicesText} onChange={(event) => setServicesText(event.target.value)} /></label><label className="full-field"><span>Projects JSON <small>(include image URLs)</small></span><textarea className="code-input" rows="13" value={projectsText} onChange={(event) => setProjectsText(event.target.value)} /></label></div></section><section className="admin-table-card"><div className="admin-table-header"><div><h2>Recent enquiries</h2><p>Review messages submitted from the contact form.</p></div><span className="admin-count">{contacts.length} total</span></div>{loading ? <div className="admin-empty">Loading enquiries…</div> : contacts.length === 0 ? <div className="admin-empty"><Mail size={26} /><strong>No enquiries yet</strong><span>New contact submissions will appear here.</span></div> : <div className="admin-table-wrap"><table><thead><tr><th>Contact</th><th>Service</th><th>Message</th><th>Received</th></tr></thead><tbody>{contacts.map((contact) => <tr key={contact._id}><td><strong>{contact.name}</strong><a href={`mailto:${contact.email}`}>{contact.email}</a></td><td><span className="service-pill">{contact.service}</span></td><td className="message-cell">{contact.message}</td><td>{new Date(contact.createdAt).toLocaleDateString()}</td></tr>)}</tbody></table></div>}</section></main></div>
}
