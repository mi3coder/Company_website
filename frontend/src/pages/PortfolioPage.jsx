import Portfolio from '../sections/Portfolio'
import useSiteContent from '../hooks/useSiteContent'
export default function PortfolioPage() { return <Portfolio content={useSiteContent()} /> }
