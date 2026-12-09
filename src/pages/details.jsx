import React from 'react'
import { ArrowLeft, ArrowRight, MessageCircle, Plus } from 'lucide-react'
import { projectBySlug, projectPath, projects, serviceBySlug, servicePath, services, whatsappLink } from '../content'
import { Link } from '../router'
import ProjectsTeaser from '../components/Projects'
import { serviceIcons, serviceVisuals } from '../components/Services'
import { CtaBand } from '../components/Shared'
import { ArrowLink, Eyebrow, Lines, PageHero, PrimaryButton, Reveal, SwapArrow } from '../components/ui'

/** A grid of titled points, each marked with a diamond. Used for "what's included" and "what we built". */
function PointGrid({ items }) {
  return (
    <ul className="include-grid">
      {items.map((item, i) => (
        <Reveal as="li" key={item.title} delay={(i % 3) * 90}>
          <span className="diamond" aria-hidden="true" />
          <h3>{item.title}</h3>
          <p>{item.copy}</p>
        </Reveal>
      ))}
    </ul>
  )
}

// The animated form behind each service page's headline.
const heroForms = { build: 'wave', automation: 'coil', agents: 'sphere' }

/** /services/<slug>: one service in full. */
export function ServiceDetailPage({ ready, slug }) {
  const service = serviceBySlug[slug]
  const name = service.title.join(' ')
  const Viz = serviceVisuals[service.key]
  const Icon = serviceIcons[service.key]
  const chat = whatsappLink(`Hi ARTAXEN, I'm interested in ${service.short}.`)

  return (
    <>
      <PageHero
        ready={ready}
        compact
        crumbs={[['Services', '/services'], [name]]}
        label="OUR CORE SERVICES"
        form={heroForms[service.key]}
        lines={[service.title[0], <em key="t">{service.title[1]}</em>]}
        lede={service.lede}
      >
        <div className="contact-actions">
          <PrimaryButton href={chat}>WhatsApp us</PrimaryButton>
          <ArrowLink href="/services">All services</ArrowLink>
        </div>
      </PageHero>

      <section className="detail section-pad">
        <div className="section-shell">
          <div className="section-intro">
            <div>
              <Eyebrow>{name.toUpperCase()}</Eyebrow>
              <Lines lines={["What's", <em key="i">included.</em>]} />
            </div>
            <Reveal as="p" delay={200}>
              {service.includedIntro}
            </Reveal>
          </div>
          <PointGrid items={service.included} />
        </div>
      </section>

      <section className="detail-process section-pad">
        <div className="section-shell split">
          <div className="split-head">
            <Eyebrow>HOW IT WORKS</Eyebrow>
            <Lines lines={['Four steps,', <em key="o">one team.</em>]} />
          </div>
          <ol className="step-list">
            {service.steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 70}>
                <span>0{i + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="audience section-pad">
        <div className="section-shell">
          <div className="system-row">
            <Reveal className="row-viz">
              <span className="row-tag">
                <Icon size={16} strokeWidth={1.3} /> What we work with
              </span>
              <Viz />
              <ul className="row-tags">
                {service.stack.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </Reveal>
            <div className="row-body">
              <Eyebrow>WHO IT'S FOR</Eyebrow>
              <Lines lines={['Built for teams', <em key="l">like yours.</em>]} />
              <Reveal as="ul" className="row-covers" delay={160}>
                {service.audience.map((item) => (
                  <li key={item}>
                    <span className="diamond" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </Reveal>
              <Reveal delay={240}>
                <a className="wa-button" href={chat} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={17} strokeWidth={1.6} />
                  WhatsApp us
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="faq section-pad">
        <div className="section-shell split">
          <div className="split-head">
            <Eyebrow>QUESTIONS</Eyebrow>
            <Lines lines={['Asked', <em key="o">often.</em>]} />
          </div>
          <div className="faq-list">
            {service.faqs.map((faq, i) => (
              <Reveal as="details" key={faq.q} delay={i * 50}>
                <summary>
                  <h3>{faq.q}</h3>
                  <Plus size={20} strokeWidth={1.4} aria-hidden="true" />
                </summary>
                <p>{faq.a}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {service.key === 'build' && <ProjectsTeaser />}

      <section className="more section-pad">
        <div className="section-shell">
          <Eyebrow>MORE SERVICES</Eyebrow>
          <div className="more-grid">
            {services
              .filter((item) => item.key !== service.key)
              .map((item, i) => {
                const OtherIcon = serviceIcons[item.key]
                return (
                  <Reveal key={item.key} delay={i * 110}>
                    <Link className="more-card" href={servicePath(item)}>
                      <OtherIcon size={24} strokeWidth={1.2} />
                      <h3>{item.title.join(' ')}</h3>
                      <p>{item.lede}</p>
                      <span className="more-link">
                        Explore this service <SwapArrow size={16} />
                      </span>
                    </Link>
                  </Reveal>
                )
              })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}

/** /projects/<slug>: one project in full. */
export function ProjectDetailPage({ ready, slug }) {
  const project = projectBySlug[slug]
  const index = projects.indexOf(project)
  const previous = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]
  const host = new URL(project.url).host
  const external = { href: project.url, target: '_blank', rel: 'noopener noreferrer' }
  const facts = [
    ['Industry', project.kind],
    ['Type', 'Concept website'],
    ['Scope', 'Design and development'],
  ]

  return (
    <>
      <PageHero
        ready={ready}
        compact
        crumbs={[['Projects', '/projects'], [project.name]]}
        label={`CONCEPT PROJECT · ${project.kind.toUpperCase()}`}
        lines={[project.name, <em key="k">{project.kind}.</em>]}
        lede={project.summary}
      >
        <div className="contact-actions">
          <PrimaryButton href={project.url}>Visit live site</PrimaryButton>
          <ArrowLink href="/projects">All projects</ArrowLink>
        </div>
      </PageHero>

      <section className="case section-pad">
        <div className="section-shell">
          <Reveal as="a" className="case-shot" aria-label={`Open the live ${project.name} website`} {...external}>
            <img src={`/assets/projects/${project.slug}.webp`} alt={`Front page of the ${project.name} website`} width="1200" height="750" decoding="async" />
          </Reveal>

          <dl className="case-facts">
            {facts.map(([label, value], i) => (
              <Reveal key={label} delay={i * 80}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </Reveal>
            ))}
            <Reveal delay={240}>
              <dt>Live site</dt>
              <dd>
                <a {...external}>{host}</a>
              </dd>
            </Reveal>
          </dl>

          <div className="split case-overview">
            <div className="split-head">
              <Eyebrow>OVERVIEW</Eyebrow>
              <Lines lines={[project.headline[0], <em key="h">{project.headline[1]}</em>]} />
            </div>
            <div className="case-copy">
              {project.overview.map((paragraph, i) => (
                <Reveal as="p" key={i} delay={i * 90}>
                  {paragraph}
                </Reveal>
              ))}
              <Reveal as="p" className="case-note" delay={180}>
                {project.name} is a concept project. The brand and everything shown on it are fictional, created by ARTAXEN to show how we design and build.
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="detail detail-built section-pad">
        <div className="section-shell">
          <div className="section-intro">
            <div>
              <Eyebrow>WHAT WE BUILT</Eyebrow>
              <Lines lines={['Inside', <em key="s">the site.</em>]} />
            </div>
            <Reveal as="p" delay={200}>
              The main parts of the {project.name} website, each designed and developed by ARTAXEN.
            </Reveal>
          </div>
          <PointGrid items={project.built} />
          <Reveal className="built-sections">
            <span>Sections on the site</span>
            <ul className="row-tags">
              {project.sections.map((section) => (
                <li key={section}>{section}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="case-gallery section-pad">
        <div className="section-shell">
          <div className="section-intro">
            <div>
              <Eyebrow>A CLOSER LOOK</Eyebrow>
              <Lines lines={['Further', <em key="i">in.</em>]} />
            </div>
            <Reveal delay={200}>
              <a className="text-link accent-link" {...external}>
                Visit {host} <SwapArrow size={16} />
              </a>
            </Reveal>
          </div>
          <div className="gallery-grid">
            {[2, 3].map((n, i) => (
              <Reveal as="figure" key={n} delay={i * 120}>
                <img
                  src={`/assets/projects/${project.slug}-${n}.webp`}
                  alt={`A section of the ${project.name} ${project.kind.toLowerCase()} website (screen ${n} of 3)`}
                  width="1200"
                  height="750"
                  loading="lazy"
                  decoding="async"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <nav className="case-nav" aria-label="More projects">
        <div className="section-shell">
          <Link href={projectPath(previous)}>
            <span>
              <ArrowLeft size={15} strokeWidth={1.5} /> Previous project
            </span>
            <strong>{previous.name}</strong>
            <small>{previous.kind}</small>
          </Link>
          <Link href={projectPath(next)}>
            <span>
              Next project <ArrowRight size={15} strokeWidth={1.5} />
            </span>
            <strong>{next.name}</strong>
            <small>{next.kind}</small>
          </Link>
        </div>
      </nav>

      <CtaBand />
    </>
  )
}
