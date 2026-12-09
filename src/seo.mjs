// Search and sharing metadata for every page. Used in two places:
//  - in the browser (main.jsx) to update the <head> as the visitor moves between pages
//  - at build time (scripts/seo-build.mjs) to write one HTML file per page, the sitemap and robots.txt
// Keep it free of JSX and browser APIs so Node can import it too.

export const SITE_URL = 'https://artaxen.com'
export const SITE_NAME = 'ARTAXEN'
export const OG_IMAGE = `${SITE_URL}/og.png`

const EMAIL = 'arxenaiservices@gmail.com'
const PHONE = '+8801912504891'
const SAME_AS = ['https://www.instagram.com/arxenai', 'https://www.linkedin.com/in/rifat-kai-50a211390']

// `index: false` keeps a page out of search results and the sitemap.
// `summary` is the plain-text content shown to crawlers that do not run JavaScript.
export const pages = {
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
  logo: `${SITE_URL}/icons/apple-touch-icon.png`,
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
    itemListElement: [
      ['Website and App Development', 'Custom web and mobile applications with AI capabilities engineered into the foundation.'],
      ['AI Automation Workflows', 'Automated pipelines built with n8n, Make.com and Zapier that connect tools, sync data and run operations.'],
      ['AI Agents and Chatbots', 'Multi-agent systems and conversational chatbots trained on your data, working around the clock.'],
    ].map(([name, description]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, description, url: `${SITE_URL}/services` } })),
  },
}

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  publisher: { '@id': `${SITE_URL}/#organization` },
}
