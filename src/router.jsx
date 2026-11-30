import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from './hooks'

// A very small client-side router: real URLs (/services, /about, …) without a
// full page reload, with a short fade between pages. The host serves
// index.html for every path (see vercel.json), so deep links work.

const RouterContext = createContext({ path: '/', leaving: false, navigate: () => {}, replace: () => {} })

// Scroll to a "#section" target once the new page has rendered, or to the top without one.
function settleScroll(hash) {
  if (!hash) {
    window.scrollTo({ top: 0, behavior: 'instant' })
    return
  }
  let tries = 0
  const seek = () => {
    const target = document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' })
    else if (tries++ < 20) requestAnimationFrame(seek)
  }
  requestAnimationFrame(seek)
}

export const normalize = (pathname) => pathname.replace(/\/+$/, '') || '/'

export function Router({ children }) {
  const [path, setPath] = useState(() => normalize(window.location.pathname))
  const [leaving, setLeaving] = useState(false)
  const timer = useRef(0)

  const navigate = useCallback((to) => {
    const url = new URL(to, window.location.href)
    const next = normalize(url.pathname)
    if (next === normalize(window.location.pathname) && url.search === window.location.search) {
      const target = url.hash && document.getElementById(url.hash.slice(1))
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      else window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const commit = () => {
      window.history.pushState(null, '', url.pathname + url.search + url.hash)
      setPath(next)
      setLeaving(false)
      settleScroll(url.hash)
    }
    clearTimeout(timer.current)
    if (prefersReducedMotion()) return commit()
    setLeaving(true)
    timer.current = setTimeout(commit, 240)
  }, [])

  // Swap the current address without adding a history entry (used for old URLs).
  const replace = useCallback((to) => {
    const url = new URL(to, window.location.href)
    window.history.replaceState(null, '', url.pathname + url.search + url.hash)
    setPath(normalize(url.pathname))
    settleScroll(url.hash)
  }, [])

  // A page opened directly at "/approach#difference" should land on that section.
  useEffect(() => {
    if (window.location.hash) settleScroll(window.location.hash)
  }, [])

  useEffect(() => {
    const onPop = () => {
      clearTimeout(timer.current)
      setLeaving(false)
      setPath(normalize(window.location.pathname))
    }
    window.addEventListener('popstate', onPop)
    return () => {
      window.removeEventListener('popstate', onPop)
      clearTimeout(timer.current)
    }
  }, [])

  return <RouterContext.Provider value={{ path, leaving, navigate, replace }}>{children}</RouterContext.Provider>
}

export const useRouter = () => useContext(RouterContext)

/** Internal link. Behaves like a normal <a> for new-tab clicks, hash links and external URLs. */
export function Link({ href, onClick, children, ...rest }) {
  const { navigate } = useRouter()
  const handle = (event) => {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    if (!href.startsWith('/')) return
    event.preventDefault()
    navigate(href)
  }
  return (
    <a href={href} onClick={handle} {...rest}>
      {children}
    </a>
  )
}
