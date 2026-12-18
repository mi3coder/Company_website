import About from '../sections/About'
import useSiteContent from '../hooks/useSiteContent'
export default function AboutPage() { return <About content={useSiteContent()} /> }
