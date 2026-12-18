import Contact from '../sections/Contact'
import useSiteContent from '../hooks/useSiteContent'
export default function ContactPage() { return <Contact email={useSiteContent().contactEmail} /> }
