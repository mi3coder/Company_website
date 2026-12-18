import { useEffect, useState } from 'react'
import { defaultContent } from '../content'
import { getSiteContent } from '../services/api'
export default function useSiteContent() { const [content, setContent] = useState(defaultContent); useEffect(() => { getSiteContent().then(setContent).catch(() => {}) }, []); return content }
