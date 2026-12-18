import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Services from '../sections/Services'
import Portfolio from '../sections/Portfolio'
import Process from '../sections/Process'
import Contact from '../sections/Contact'
import { getSiteContent } from '../services/api'
import { defaultContent } from '../content'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  const [content, setContent] = useState(defaultContent)
  const [menuOpen, setMenuOpen] = useState(false)
  const root = useRef(null)
  useEffect(() => { getSiteContent().then(setContent).catch(() => {}) }, [])
  useEffect(() => { const ctx = gsap.context(() => { gsap.from('.hero-eyebrow, .hero-title, .hero-copy, .hero-actions', { y: 30, opacity: 0, duration: .8, stagger: .12, ease: 'power3.out' }); gsap.from('.hero-art', { x: 40, opacity: 0, duration: 1.1, delay: .2, ease: 'power3.out' }); gsap.utils.toArray('.reveal').forEach((element) => gsap.from(element, { y: 40, opacity: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 86%' } })) }, root); return () => ctx.revert() }, [content])
  return <div ref={root} className="site-shell"><Navbar open={menuOpen} setOpen={setMenuOpen} /><main id="top"><Hero content={content} /><section className="client-strip"><div className="container client-inner"><span>WHAT WE DO BEST</span><div><span>DESIGN</span><span>DEVELOPMENT</span><span>GROWTH</span><span>SUPPORT</span></div></div></section><About content={content} /><Services content={content} /><Portfolio content={content} /><Process steps={content.process} /><Contact email={content.contactEmail} /></main><Footer email={content.contactEmail} /></div>
}
