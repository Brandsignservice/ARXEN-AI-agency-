import React, { useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { hasFinePointer, prefersReducedMotion, useInView, useIntro, useScramble } from '../hooks'
import { Link } from '../router'
import LogoMark from './LogoMark'
import SignalField from './SignalField'

// The ARTAXEN lockup: the mark (inline SVG, see LogoMark) beside the wordmark lettering.
export function Logo({ compact = false, footer = false, onClick }) {
  const className = `brand-mark ${compact ? 'is-compact' : ''} ${footer ? 'is-footer' : ''}`
  return (
    <Link className={className} href="/" aria-label="ARTAXEN home" onClick={onClick}>
      <LogoMark className="brand-symbol" animate={!footer} />
      <span className="brand-type" aria-hidden="true">
        <svg className="brand-word" viewBox="5 17 405 62" fill="currentColor">
          {/* A */}
          <path d="M60 78 L48 78 L42 60 L24 60 L18 78 L6 78 L27 18 L39 18 Z M33 31 L27 50 L39 50 Z" />
          {/* R */}
          <path d="M68 18 L98 18 C111 18 119 25 119 36 C119 44 113 50 105 53 L122 78 L108 78 L93 55 L80 55 L80 78 L68 78 Z M80 28 L80 45 L97 45 C104 45 107 42 107 36.5 C107 31 104 28 97 28 Z" />
          {/* T */}
          <path d="M128 18 L174 18 L174 28 L157 28 L157 78 L145 78 L145 28 L128 28 Z" />
          {/* A */}
          <path transform="translate(172 0)" d="M60 78 L48 78 L42 60 L24 60 L18 78 L6 78 L27 18 L39 18 Z M33 31 L27 50 L39 50 Z" />
          {/* X, E, N */}
          <g transform="translate(112 0)">
            <path d="M130 18 L144 18 L158 45 L172 18 L186 18 L166 48 L187 78 L173 78 L158 52 L143 78 L129 78 L150 48 Z" />
            <path d="M198 18 L235 18 L235 28 L210 28 L210 42 L232 42 L232 52 L210 52 L210 68 L236 68 L236 78 L198 78 Z" />
            <path d="M248 18 L260 18 L285 57 L285 18 L297 18 L297 78 L285 78 L260 39 L260 78 L248 78 Z" />
          </g>
        </svg>
        <span className="brand-sub">AI Systems</span>
      </span>
    </Link>
  )
}

/** Fades and lifts its children into place when scrolled into view. */
export function Reveal({ as: Tag = 'div', delay = 0, show, className = '', children, ...rest }) {
  const [ref, inView] = useInView()
  const visible = show ?? inView
  return (
    <Tag ref={ref} className={`reveal ${visible ? 'is-in' : ''} ${className}`} style={{ '--d': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}

/** Headline whose lines slide up from behind a mask, one after another. */
export function Lines({ as: Tag = 'h2', lines, delay = 0, show, className = '' }) {
  const [ref, inView] = useInView()
  const visible = show ?? inView
  return (
    <Tag ref={ref} className={`lines ${visible ? 'is-in' : ''} ${className}`}>
      {lines.map((line, i) => (
        <span className="line" key={i}>
          <span className="line-inner" style={{ '--d': `${delay + i * 95}ms` }}>
            {line}
          </span>{' '}
        </span>
      ))}
    </Tag>
  )
}

/** Small mono label that decodes itself when it appears. */
export function Eyebrow({ children, show }) {
  const [ref, inView] = useInView()
  const visible = show ?? inView
  const text = String(children)
  const output = useScramble(text, visible)
  return (
    <div ref={ref} className={`eyebrow ${visible ? 'is-in' : ''}`} aria-label={text}>
      <span className="eyebrow-dot" aria-hidden="true" />
      <span aria-hidden="true">{output}</span>
    </div>
  )
}

/** Wraps one element and pulls it gently toward the cursor. */
export function Magnetic({ children, strength = 0.28 }) {
  const ref = useRef(null)
  useEffect(() => {
    const zone = ref.current
    const target = zone?.firstElementChild
    if (!target || !hasFinePointer() || prefersReducedMotion()) return
    const move = (event) => {
      const rect = zone.getBoundingClientRect()
      const x = (event.clientX - rect.left - rect.width / 2) * strength
      const y = (event.clientY - rect.top - rect.height / 2) * strength
      target.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`
    }
    const leave = () => {
      target.style.transform = ''
    }
    zone.addEventListener('pointermove', move)
    zone.addEventListener('pointerleave', leave)
    return () => {
      zone.removeEventListener('pointermove', move)
      zone.removeEventListener('pointerleave', leave)
    }
  }, [strength])
  return (
    <span className="magnetic" ref={ref}>
      {children}
    </span>
  )
}

/** Arrow that exits top-right and re-enters from bottom-left on hover. */
export function SwapArrow({ size = 17 }) {
  return (
    <span className="swap-arrow" aria-hidden="true" style={{ width: size, height: size }}>
      <ArrowUpRight size={size} strokeWidth={1.6} />
      <ArrowUpRight size={size} strokeWidth={1.6} />
    </span>
  )
}

export function PrimaryButton({ href, children }) {
  // Site pages go through the router; mailto: and other URLs stay plain links.
  const Tag = href.startsWith('/') ? Link : 'a'
  const external = /^https?:/.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  return (
    <Magnetic>
      <Tag className="button button-primary" href={href} {...external}>
        <span>{children}</span>
        <SwapArrow />
      </Tag>
    </Magnetic>
  )
}

export function ArrowLink({ href, children, className = '' }) {
  return (
    <Link className={`text-link accent-link ${className}`} href={href}>
      {children} <SwapArrow size={16} />
    </Link>
  )
}

/** Header block shared by every inner page. `form` picks the point-field shape shown beside it. */
export function PageHero({ ready, label, lines, lede, form, crumbs, compact = false, children }) {
  const on = useIntro(ready)
  return (
    <section className={`page-hero ${compact ? 'is-compact' : ''} ${on ? 'is-ready' : ''}`}>
      <div className="grid-texture" aria-hidden="true" />
      <div className="page-hero-glow" aria-hidden="true" />
      {form ? (
        <SignalField page only={form === 'all' ? undefined : form} />
      ) : (
        <div className="contact-rings page-hero-rings" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
      )}
      <div className="section-shell page-hero-shell">
        {crumbs && (
          <Reveal as="nav" className="crumbs" aria-label="Breadcrumb" show={on}>
            <Link href="/">Home</Link>
            {crumbs.map(([name, href]) => (
              <React.Fragment key={name}>
                <i aria-hidden="true" />
                {href ? <Link href={href}>{name}</Link> : <span aria-current="page">{name}</span>}
              </React.Fragment>
            ))}
          </Reveal>
        )}
        <Eyebrow show={on}>
          {label}
        </Eyebrow>
        <Lines as="h1" lines={lines} show={on} delay={120} />
        {lede && (
          <Reveal as="p" className="page-lede" show={on} delay={420}>
            {lede}
          </Reveal>
        )}
        {children && (
          <Reveal className="page-hero-extra" show={on} delay={540}>
            {children}
          </Reveal>
        )}
      </div>
    </section>
  )
}

// Simple line glyphs for the two social channels (the icon set ships no brand icons).
export function InstagramIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

export function LinkedInIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

export function WhatsAppIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" />
      <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" />
    </svg>
  )
}
