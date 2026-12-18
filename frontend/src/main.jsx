import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, Check, Code2, Globe2, Layers3, Menu, MoveRight, Palette, Send, Sparkles, X, Zap } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './styles.css'
import AdminDashboard from './AdminDashboard'

gsap.registerPlugin(ScrollTrigger)

const services = [
  { icon: Globe2, number: '01', title: 'Web Development', copy: 'Fast, conversion-focused websites that make your business look credible from the first click.' },
  { icon: Code2, number: '02', title: 'Full-Stack Solutions', copy: 'Scalable web applications built around your workflows, data, and ambitious next step.' },
  { icon: Palette, number: '03', title: 'UI/UX Design', copy: 'Clear interfaces and thoughtful user journeys that turn complexity into confidence.' },
  { icon: Zap, number: '04', title: 'Digital Growth', copy: 'SEO, performance, and ongoing maintenance that keep your digital presence working hard.' },
]

const projects = [
  { type: 'PRODUCT DESIGN / DEVELOPMENT', title: 'A sharper digital home for a growing team', tag: 'Business website', className: 'project-one' },
  { type: 'WEB APPLICATION / FULL-STACK', title: 'A smarter way to see business performance', tag: 'Custom dashboard', className: 'project-two' },
  { type: 'E-COMMERCE / EXPERIENCE', title: 'Making every product discovery feel effortless', tag: 'Online storefront', className: 'project-three' },
]

const process = ['Discovery', 'Planning', 'UI/UX Design', 'Development', 'Launch & Growth']

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [sent, setSent] = useState(false)
  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-eyebrow, .hero-title, .hero-copy, .hero-actions', { y: 30, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out' })
      gsap.from('.hero-art', { x: 40, opacity: 0, duration: 1.1, delay: 0.2, ease: 'power3.out' })
      gsap.utils.toArray('.reveal').forEach((element) => {
        gsap.from(element, { y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 86%' } })
      })
      gsap.utils.toArray('.service-card').forEach((element, index) => {
        gsap.from(element, { y: 24, opacity: 0, duration: 0.6, delay: index * 0.08, scrollTrigger: { trigger: element, start: 'top 90%' } })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  async function handleContactSubmit(event) {
    event.preventDefault()
    setFormError('')
    setIsSubmitting(true)
    const form = new FormData(event.currentTarget)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(form.entries())),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Unable to send your enquiry.')
      setSent(true)
      event.currentTarget.reset()
    } catch (error) {
      setFormError(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return <div ref={root} className="site-shell">
    <header className="nav-wrap">
      <nav className="nav container">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="MI3 CODER home"><span className="brand-mark">M</span><span>MI3 <b>CODER</b></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#about" onClick={closeMenu}>About</a><a href="#services" onClick={closeMenu}>Services</a><a href="#work" onClick={closeMenu}>Work</a><a href="#process" onClick={closeMenu}>Process</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={16} /></a>
        </div>
      </nav>
    </header>

    <main id="top">
      <section className="hero container">
        <div className="hero-content">
          <div className="eyebrow hero-eyebrow"><span className="eyebrow-dot" /> Digital solutions for ambitious businesses</div>
          <h1 className="hero-title">Build something <em>better.</em></h1>
          <p className="hero-copy">We turn ideas into clear, capable digital experiences that help growing businesses move forward with confidence.</p>
          <div className="hero-actions"><a href="#contact" className="button button-primary">Start a project <ArrowUpRight size={18} /></a><a href="#work" className="text-link">Explore our work <MoveRight size={18} /></a></div>
          <div className="hero-proof"><div className="proof-avatars"><span>MC</span><span>+</span></div><p>Built for founders,<br /><strong>trusted by teams.</strong></p></div>
        </div>
        <div className="hero-art" aria-label="Abstract digital interface illustration"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="hero-panel"><div className="panel-top"><span className="panel-label">MI3 / STUDIO</span><span className="panel-status"><i /> Live system</span></div><div className="panel-line" /><div className="panel-grid"><div className="grid-block tall"><span>Growth</span><strong>+128%</strong><div className="mini-bars"><i /><i /><i /><i /><i /><i /></div></div><div className="grid-block"><span>Reach</span><strong>24.8k</strong><div className="sparkline"><b /><b /><b /><b /><b /><b /><b /></div></div></div><div className="panel-bottom"><span><Layers3 size={14} /> Systems, simplified.</span><span className="panel-arrow"><ArrowUpRight size={15} /></span></div></div><div className="float-card float-card-one"><Sparkles size={16} /><span>Design<br /><b>with intent</b></span></div><div className="float-card float-card-two"><span>01</span><b>Ideas<br />in motion</b></div></div>
      </section>

      <section className="client-strip"><div className="container client-inner"><span>WHAT WE DO BEST</span><div><span>DESIGN</span><span>DEVELOPMENT</span><span>GROWTH</span><span>SUPPORT</span></div></div></section>

      <section id="about" className="section about container"><div className="section-kicker reveal">01 — A little about us</div><div className="about-layout"><h2 className="section-title reveal">Technology should make business feel <em>simpler.</em></h2><div className="about-copy reveal"><p>MI3 CODER is a digital solutions company for people building what comes next. We combine strategy, design, and engineering to create digital products that are useful, memorable, and ready to grow.</p><a className="text-link" href="#contact">Get to know us <MoveRight size={18} /></a></div></div><div className="stats reveal"><div><strong>01</strong><span>Clear thinking</span></div><div><strong>02</strong><span>Practical execution</span></div><div><strong>03</strong><span>Long-term partnership</span></div><div><strong>∞</strong><span>Room to grow</span></div></div></section>

      <section id="services" className="section services-section"><div className="container"><div className="section-kicker reveal">02 — What we do</div><div className="section-heading-row"><h2 className="section-title reveal">Digital tools for <em>real growth.</em></h2><p className="section-intro reveal">From first sketch to final launch, we make the complex feel clear and the important feel possible.</p></div><div className="service-grid">{services.map(({ icon: Icon, number, title, copy }) => <article className="service-card" key={title}><div className="service-card-top"><span>{number}</span><Icon size={23} strokeWidth={1.6} /></div><h3>{title}</h3><p>{copy}</p><a href="#contact" aria-label={`Learn about ${title}`}><ArrowUpRight size={18} /></a></article>)}</div></div></section>

      <section id="work" className="section work container"><div className="section-kicker reveal">03 — Selected work</div><div className="section-heading-row"><h2 className="section-title reveal">Work that does<br /><em>the talking.</em></h2><p className="section-intro reveal">A selection of digital experiences crafted to be useful today and valuable tomorrow.</p></div><div className="project-grid">{projects.map((project) => <article className={`project-card ${project.className} reveal`} key={project.title}><div className="project-visual"><div className="project-ui"><div className="ui-nav"><span /><span /><span /></div><div className="ui-body"><div /><div /><div /></div></div><span className="project-tag">{project.tag}</span></div><div className="project-meta"><div><span>{project.type}</span><h3>{project.title}</h3></div><ArrowUpRight size={20} /></div></article>)}</div></section>

      <section id="process" className="section process-section"><div className="container"><div className="section-kicker reveal">04 — How we work</div><div className="process-layout"><h2 className="section-title reveal">A thoughtful process.<br /><em>Better outcomes.</em></h2><div className="process-list reveal">{process.map((step, index) => <div className="process-step" key={step}><span>0{index + 1}</span><strong>{step}</strong><ArrowUpRight size={17} /></div>)}</div></div></div></section>

      <section id="contact" className="contact-section"><div className="container contact-grid"><div className="contact-copy"><div className="section-kicker light reveal">05 — Start a conversation</div><h2 className="reveal">Have a good idea?<br /><em>Let’s make it real.</em></h2><p className="reveal">Tell us a little about what you’re building. We’ll get back to you within 1–2 business days.</p><a className="contact-email reveal" href="mailto:hello@mi3coder.com">hello@mi3coder.com <ArrowUpRight size={18} /></a></div><form className="contact-form reveal" onSubmit={handleContactSubmit}>{sent ? <div className="success-message"><div className="success-icon"><Check /></div><h3>Message received.</h3><p>Thanks for reaching out. We’ll be in touch soon.</p><button type="button" className="button button-light" onClick={() => setSent(false)}>Send another message</button></div> : <><div className="form-row"><label>Name<input name="name" required placeholder="Your name" /></label><label>Email<input name="email" required type="email" placeholder="you@company.com" /></label></div><label>What can we help with?<select name="service" required defaultValue=""><option value="" disabled>Select a service</option><option>Web development</option><option>Full-stack solution</option><option>UI/UX design</option><option>Digital growth</option></select></label><label>Tell us about your project<textarea name="message" required rows="4" placeholder="A few words about your goals, timeline, and budget..." /></label>{formError && <p className="form-error" role="alert">{formError}</p>}<button className="button button-light" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Sending…' : 'Send enquiry'} {!isSubmitting && <Send size={17} />}</button></>}</form></div></section>
    </main>
    <footer className="footer"><div className="container footer-top"><a className="brand brand-light" href="#top"><span className="brand-mark">M</span><span>MI3 <b>CODER</b></span></a><p>Building Digital Solutions<br />for Growing Businesses.</p><div className="footer-social"><a href="https://www.linkedin.com" aria-label="LinkedIn">in</a><a href="https://github.com" aria-label="GitHub">gh</a></div></div><div className="container footer-bottom"><span>© 2025 MI3 CODER. All rights reserved.</span><span>Made for the next chapter.</span></div></footer>
  </div>
}

createRoot(document.getElementById('root')).render(window.location.pathname === '/admin' ? <AdminDashboard /> : <App />)
