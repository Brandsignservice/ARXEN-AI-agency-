import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import Navbar from './components/Navbar'
import { Footer } from './components/Shared'
import { AboutPage, ApproachPage, ContactPage, Home, NotFound, ProjectsPage, ServicesPage } from './pages/pages'
import PayPage from './pages/PayPage'
import { OG_IMAGE, SITE_NAME, canonical, notFound, pages as seoPages } from './seo.mjs'
import { hasFinePointer, prefersReducedMotion } from './hooks'
import { Router, useRouter } from './router'
import './styles.css'

const pages = {
  '/': Home,
  '/projects': ProjectsPage,
  '/services': ServicesPage,
  '/approach': ApproachPage,
  '/intelligence': ApproachPage, // old address, redirected below
  '/about': AboutPage,
  '/contact': ContactPage,
  '/pay': PayPage,
}

// Keep the <head> in step with the page being shown (the per-page HTML files only cover the first load).
function applySeo(path) {
  const page = seoPages[path] ?? notFound
  const url = canonical(path)
  const set = (selector, create, value, attribute = 'content') => {
    let el = document.head.querySelector(selector)
    if (!el) {
      el = document.createElement(create.tag)
      Object.entries(create.attrs).forEach(([key, val]) => el.setAttribute(key, val))
      document.head.appendChild(el)
    }
    el.setAttribute(attribute, value)
  }
  const meta = (name, value) => set(`meta[name="${name}"]`, { tag: 'meta', attrs: { name } }, value)
  const og = (property, value) => set(`meta[property="${property}"]`, { tag: 'meta', attrs: { property } }, value)
  document.title = page.title
  meta('description', page.description)
  meta('robots', page.index === false ? 'noindex, follow' : 'index, follow, max-image-preview:large')
  set('link[rel="canonical"]', { tag: 'link', attrs: { rel: 'canonical' } }, url, 'href')
  og('og:type', 'website')
  og('og:site_name', SITE_NAME)
  og('og:title', page.title)
  og('og:description', page.description)
  og('og:url', url)
  og('og:image', OG_IMAGE)
  meta('twitter:card', 'summary_large_image')
  meta('twitter:title', page.title)
  meta('twitter:description', page.description)
  meta('twitter:image', OG_IMAGE)
}

// Soft light that trails the cursor across the whole page.
function CursorGlow() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !hasFinePointer() || prefersReducedMotion()) return
    let frame = 0
    let x = 0
    let y = 0
    const paint = () => {
      frame = 0
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }
    const move = (event) => {
      x = event.clientX
      y = event.clientY
      el.classList.add('is-on')
      if (!frame) frame = requestAnimationFrame(paint)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(frame)
    }
  }, [])
  return <div className="cursor-glow" ref={ref} aria-hidden="true" />
}

function App() {
  const { path, leaving, replace } = useRouter()

  // Hold the first intro until the web fonts are in, so the headline doesn't reflow mid-reveal.
  const [ready, setReady] = useState(false)
  useEffect(() => {
    let done = false
    const go = () => {
      if (done) return
      done = true
      requestAnimationFrame(() => setReady(true))
    }
    const timer = setTimeout(go, 1200)
    document.fonts?.ready.then(go)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    applySeo(path)
  }, [path])

  // Intelligence used to be its own page; it is now the second half of Approach.
  useEffect(() => {
    if (path === '/intelligence') replace('/approach#difference')
  }, [path, replace])

  const Page = pages[path] ?? NotFound
  const bare = path === '/pay' // the payment page has its own minimal header and footer

  return (
    <>
      {!bare && <Navbar ready={ready} />}
      {/* Keyed by path so each page mounts fresh and replays its entrance. */}
      <div className={`page ${leaving ? 'is-leaving' : ''}`} key={path}>
        <main>
          <Page ready={ready} />
        </main>
        {!bare && <Footer />}
      </div>
      <CursorGlow />
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <Router>
    <App />
  </Router>,
)
