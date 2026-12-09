import React, { useState } from 'react'
import { Check, ChevronRight, Copy } from 'lucide-react'
import { CONVERSATION_URL, EMAIL, SOCIAL, servicePath, services } from '../content'
import { Link } from '../router'
import { Eyebrow, InstagramIcon, Lines, LinkedInIcon, Logo, PrimaryButton, Reveal, WhatsAppIcon } from './ui'

/** The email address: tapping it opens the email app; the icon beside it copies the address. */
export function EmailLink() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }
  return (
    <span className={`copy-email ${copied ? 'is-copied' : ''}`}>
      <a href={`mailto:${EMAIL}`}>{copied ? 'Copied to clipboard' : EMAIL}</a>
      <button type="button" onClick={copy} aria-label={`Copy ${EMAIL} to clipboard`}>
        {copied ? <Check size={14} /> : <Copy size={14} />}
      </button>
    </span>
  )
}

/** Closing call to action shown at the bottom of every page except Contact and Pay. */
export function CtaBand() {
  return (
    <section className="contact section-pad">
      <div className="contact-rings" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="section-shell contact-shell">
        <div>
          <Eyebrow>BEGIN HERE</Eyebrow>
          <Lines lines={['Ready to build', <em key="w">what's next?</em>]} />
        </div>
        <div className="contact-side">
          <Reveal as="p">Tell us where you want to go. We'll help you figure out what it takes to get there.</Reveal>
          <Reveal className="contact-actions" delay={120}>
            <PrimaryButton href={CONVERSATION_URL}>WhatsApp us</PrimaryButton>
            <EmailLink />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-shell">
        <div className="footer-brand">
          <Logo footer />
          <p>
            Infrastructure
            <br />
            for intelligence.
          </p>
          <div className="footer-social">
            <a href={SOCIAL.whatsapp.href} target="_blank" rel="noopener noreferrer" aria-label={`Message ARTAXEN on WhatsApp (${SOCIAL.whatsapp.handle})`}>
              <WhatsAppIcon size={17} />
            </a>
            <a href={SOCIAL.instagram.href} target="_blank" rel="noopener noreferrer" aria-label={`ARTAXEN on Instagram (${SOCIAL.instagram.handle})`}>
              <InstagramIcon size={17} />
            </a>
            <a href={SOCIAL.linkedin.href} target="_blank" rel="noopener noreferrer" aria-label="ARTAXEN on LinkedIn">
              <LinkedInIcon size={17} />
            </a>
          </div>
        </div>
        <div className="footer-links">
          <div>
            <span>EXPLORE</span>
            <Link href="/about">About</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/services">Services</Link>
            <Link href="/approach">Approach</Link>
          </div>
          <div>
            <span>SERVICES</span>
            {services.map((service) => (
              <Link key={service.key} href={servicePath(service)}>
                {service.title.join(' ')}
              </Link>
            ))}
          </div>
          <div>
            <span>CONNECT</span>
            <Link href="/contact">Contact</Link>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href={SOCIAL.whatsapp.href} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a href={SOCIAL.instagram.href} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href={SOCIAL.linkedin.href} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <Link href="/pay">Pay an invoice</Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} ARTAXEN AI SYSTEMS</span>
        <span>MADE FOR THE NEXT SYSTEM</span>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Back to top <ChevronRight size={14} />
        </button>
      </div>
    </footer>
  )
}
