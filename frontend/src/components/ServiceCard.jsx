import { ArrowUpRight, Code2, Globe2, Palette, Zap } from 'lucide-react'
const icons = [Globe2, Code2, Palette, Zap]
export default function ServiceCard({ service, index }) { const Icon = icons[index % icons.length]; return <article className="service-card"><div className="service-card-top"><span>{service.number}</span><Icon size={23} strokeWidth={1.6} /></div><h3>{service.title}</h3><p>{service.copy}</p><a href="#contact" aria-label={`Learn about ${service.title}`}><ArrowUpRight size={18} /></a></article> }
