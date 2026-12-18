import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function Navbar({ open, setOpen }) {
  const { theme, toggleTheme } = useTheme()
  const close = () => setOpen(false)
  return <header className="nav-wrap"><nav className="nav container"><a className="brand" href="#top" onClick={close} aria-label="MI3 CODER home"><span className="brand-mark">M</span><span>MI3 <b>CODER</b></span></a><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X size={22} /> : <Menu size={22} />}</button><div className={`nav-links ${open ? 'open' : ''}`}><a href="#about" onClick={close}>About</a><a href="#services" onClick={close}>Services</a><a href="#work" onClick={close}>Work</a><a href="#process" onClick={close}>Process</a><button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle dark theme">{theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}</button><a className="nav-cta" href="#contact" onClick={close}>Let’s talk <ArrowUpRight size={16} /></a></div></nav></header>
}
