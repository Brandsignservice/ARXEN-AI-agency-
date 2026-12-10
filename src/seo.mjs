// Search and sharing metadata for every page. Used in two places:
//  - in the browser (main.jsx) to update the <head> as the visitor moves between pages
//  - at build time (scripts/seo-build.mjs) to write one HTML file per page, the sitemap and robots.txt
// Keep it free of JSX and browser APIs so Node can import it too.
import { projects, projectPath } from './data/projects.mjs'
import { services, servicePath } from './data/services.mjs'

export const SITE_URL = 'https://artaxen.com'
export const SITE_NAME = 'ARTAXEN'
export const OG_IMAGE = `${SITE_URL}/og.png`

const EMAIL = 'arxenaiservices@gmail.com'
const PHONE = '+8801912504891'
const SAME_AS = ['https://www.instagram.com/arxenai', 'https://www.linkedin.com/in/rifat-kai-50a211390']

// `index: false` keeps a page out of search results and the sitemap.
// `summary` is the plain-text content shown to crawlers that do not run JavaScript.
const mainPages = {
  '/': {
    title: 'ARTAXEN — AI Systems Agency: Websites, Automation & AI Agents',
    description:
      'ARTAXEN is an AI systems agency. We build websites and apps, automate workflows with n8n, Make.com and Zapier, and deploy AI agents and chatbots for your business.',
    heading: 'Intelligence, engineered.',
    summary: [
      'We design, develop, and automate world-class AI systems that turn complex operations into an undeniable competitive advantage.',
      'Core services: website and app development, AI automation workflows, and AI agents and chatbots.',
    ],
    priority: '1.0',
  },
  '/services': {
    title: 'Services — Web & App Development, AI Automation, AI Agents | ARTAXEN',
    description:
      'Three core services from ARTAXEN: custom website and app development, AI automation workflows with n8n, Make.com and Zapier, and AI agents and chatbots trained on your data.',
    heading: 'Beyond automation. Advantage.',
    summary: [
      'Website and App Development: bespoke, high-performance web and mobile applications with AI capabilities engineered into the foundation.',
      'AI Automation Workflows: custom automated pipelines using n8n, Make.com, and Zapier to connect tools, sync data, and run operations on autopilot.',
      'AI Agents and Chatbots: multi-agent systems and conversational chatbots trained on your data to handle customer inquiries and execute tasks 24/7.',
    ],
    priority: '0.9',
  },
  '/projects': {
    title: 'Projects — Website Design & Development Showcase | ARTAXEN',
    description:
      'Ten concept websites designed and built end to end by ARTAXEN across ten industries, from smartwatch and hypercar launches to banking, healthcare, travel and gaming.',
    heading: 'Built to be seen.',
    summary: [
      'Ten concept websites across ten industries, each designed and built end to end: NEXORA, VELOX, ATELIER, MAISON ÉLAN, SYNTRA AI, AURELIA, MONVEX, VITALORA, OBLIVION and AMBERTIDE.',
    ],
    priority: '0.8',
  },
  '/approach': {
    title: 'Approach — How ARTAXEN Designs and Deploys AI Systems',
    description:
      'How an ARTAXEN engagement runs: map how your operation works, design the system around real leverage, deploy into production, and evolve it as it learns.',
    heading: 'Make the complex inevitable.',
    summary: [
      'The most powerful technology disappears into the work. We pair deep technical craft with a clear-eyed view of your business to build intelligence that feels inevitable.',
      'How an engagement runs: Map, Design, Deploy, Evolve.',
      'Built for the edge: native, not bolted on; specific, not generic; human, by design.',
    ],
    priority: '0.7',
  },
  '/about': {
    title: 'About ARTAXEN — AI Systems Studio, Established 2024',
    description:
      'ARTAXEN is an AI systems studio established in 2024. We design, develop, and automate AI systems that turn complex operations into a competitive advantage.',
    heading: 'Infrastructure for intelligence.',
    summary: [
      'ARTAXEN is an AI systems studio. We design, develop, and automate AI systems that turn complex operations into a competitive advantage.',
      'What we believe: AI is not a feature, it is a new operating layer. The most powerful technology disappears into the work. The best systems amplify human judgment.',
    ],
    priority: '0.6',
  },
  '/contact': {
    title: 'Contact ARTAXEN — Start Your AI Project on WhatsApp or Email',
    description:
      'Tell ARTAXEN about your project. Message us on WhatsApp or email to discuss a website or app, workflow automation, or custom AI agents for your business.',
    heading: "Ready to build what's next?",
    summary: [
      "Tell us where you want to go. Whether you need a full-scale AI application, end-to-end workflow automation, or custom conversational AI agents, we'll architect the exact system.",
      `WhatsApp: ${PHONE}. Email: ${EMAIL}.`,
    ],
    priority: '0.7',
  },
  '/pay': {
    title: 'Pay an Invoice — ARTAXEN',
    description: 'Secure client payment page for ARTAXEN invoices.',
    heading: 'Pay your invoice.',
    summary: ['Enter the amount we agreed and continue to a secure checkout to complete the payment.'],
    index: false,
  },
}

const serviceName = (service) => service.title.join(' ')
const hostOf = (url) => new URL(url).host
const titleCase = (text) => text.replace(/\b[a-z]/g, (letter) => letter.toUpperCase())

// One page per service: /services/<slug>.
const servicePages = Object.fromEntries(
  services.map((service) => [
    servicePath(service),
    {
      label: serviceName(service),
      title: service.seoTitle,
      description: service.seoDescription,
      heading: serviceName(service),
      summary: [
        service.lede,
        service.copy,
        `What is included: ${service.included.map((item) => `${item.title} — ${item.copy}`).join(' ')}`,
        `How it works: ${service.steps.map((step, i) => `${i + 1}. ${step.title}. ${step.copy}`).join(' ')}`,
        `Who it is for: ${service.audience.join('; ')}.`,
        ...service.faqs.map((faq) => `${faq.q} ${faq.a}`),
      ],
      priority: '0.8',
    },
  ]),
)

// One page per project: /projects/<slug>.
const projectPages = Object.fromEntries(
  projects.map((project) => [
    projectPath(project),
    {
      label: project.name,
      title: `${project.name} — ${titleCase(project.kind)} Website Design | ARTAXEN`,
      description: `${project.name}: ${project.summary[0].toLowerCase()}${project.summary.slice(1)} A concept project by ARTAXEN.`,
      heading: `${project.name} — ${project.kind}`,
      summary: [
        project.summary,
        ...project.overview,
        `What we built: ${project.built.map((item) => `${item.title} — ${item.copy}`).join(' ')}`,
        `Live site: ${hostOf(project.url)}`,
      ],
      image: `${SITE_URL}/assets/projects/${project.slug}.webp`,
      priority: '0.6',
    },
  ]),
)

export const pages = { ...mainPages, ...servicePages, ...projectPages }

export const notFound = {
  title: 'Page not found — ARTAXEN',
  description: 'The page you were looking for does not exist or has moved.',
  index: false,
}

export const canonical = (path) => SITE_URL + (path === '/' ? '/' : path)

/** schema.org description of the business, read by Google for the knowledge panel and rich results. */
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: 'ARTAXEN AI Systems',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/icons/favicon-192.png`,
  image: OG_IMAGE,
  description: pages['/'].description,
  slogan: 'Infrastructure for intelligence.',
  foundingDate: '2024',
  email: EMAIL,
  telephone: PHONE,
  sameAs: SAME_AS,
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    telephone: PHONE,
    email: EMAIL,
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Core services',
    itemListElement: services.map((service) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: serviceName(service), description: service.copy, url: SITE_URL + servicePath(service) },
    })),
  },
}

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: ['Artaxen', 'ARTAXEN AI Systems', 'artaxen.com'],
  url: `${SITE_URL}/`,
  publisher: { '@id': `${SITE_URL}/#organization` },
}

const crumbs = (...trail) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...trail].map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: canonical(path),
  })),
})

/** Structured data for a page: what it is, where it sits in the site, and its questions and answers. */
export function schemasFor(path) {
  if (path === '/') return [organizationSchema, websiteSchema]

  const service = services.find((item) => servicePath(item) === path)
  if (service) {
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${canonical(path)}#service`,
        name: serviceName(service),
        serviceType: serviceName(service),
        description: service.seoDescription,
        url: canonical(path),
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: 'Worldwide',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${serviceName(service)}: what is included`,
          itemListElement: service.included.map((item) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: item.title, description: item.copy },
          })),
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: service.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      },
      crumbs(['Services', '/services'], [serviceName(service), path]),
    ]
  }

  const project = projects.find((item) => projectPath(item) === path)
  if (project) {
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        '@id': `${canonical(path)}#project`,
        name: `${project.name} — ${project.kind} website`,
        headline: `${project.name}: ${project.headline.join(' ')}`,
        description: project.summary,
        genre: project.kind,
        url: canonical(path),
        image: [project.slug, `${project.slug}-2`, `${project.slug}-3`].map((file) => `${SITE_URL}/assets/projects/${file}.webp`),
        sameAs: project.url,
        creator: { '@id': `${SITE_URL}/#organization` },
      },
      crumbs(['Projects', '/projects'], [project.name, path]),
    ]
  }

  if (path === '/services') return [crumbs(['Services', path])]
  if (path === '/projects') return [crumbs(['Projects', path])]
  return []
}
