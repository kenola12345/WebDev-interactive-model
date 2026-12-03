import { useEffect, useState } from 'react'

// Hash routing keeps deployment trivial: no server rewrites needed on Vercel or any static host.
const read = () => location.hash.replace(/^#\/?/, '').split('/').filter(Boolean)

export function useRoute() {
  const [parts, setParts] = useState(read)
  useEffect(() => {
    const on = () => {
      setParts(read())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return parts
}

export const go = (path) => {
  location.hash = '#/' + path.replace(/^\//, '')
}
