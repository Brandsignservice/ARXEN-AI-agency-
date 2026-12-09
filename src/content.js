// All site copy lives here so it can be edited without touching layout code.

export const EMAIL = 'arxenaiservices@gmail.com'

export const SOCIAL = {
  whatsapp: { label: 'WhatsApp', handle: '+880 1912 504891', href: 'https://wa.me/8801912504891' },
  instagram: { label: 'Instagram', handle: '@arxenai', href: 'https://www.instagram.com/arxenai' },
  linkedin: { label: 'LinkedIn', handle: 'Rifat Kai • ARXEN AI', href: 'https://www.linkedin.com/in/rifat-kai-50a211390' },
}

// Client payments (the /pay page). The checkout link must point at a Polar
// product priced as "Pay what you want", so the client can choose the amount.
export const PAY = {
  checkoutUrl: 'https://buy.polar.sh/polar_cl_qj12ZnqYtbVZXDmGHqFHwrspHrP9BoMXtSw9r25VBxe',
  currency: 'USD', // must match the currency of the Polar product
  symbol: '$',
  min: 1,
  max: 100000,
}

// Pages shown in the navigation, in order.
/** WhatsApp chat link that opens with `text` already typed in. */
export const whatsappLink = (text) => `${SOCIAL.whatsapp.href}?text=${encodeURIComponent(text)}`

/** Where the main "WhatsApp us" buttons (navigation and the closing band) lead. */
export const CONVERSATION_URL = whatsappLink("Hi ARTAXEN, I'd like to talk about a project.")

export const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/services', label: 'Services' },
  { href: '/approach', label: 'Approach' },
  { href: '/pay', label: 'Pay' },
]

// Browser tab titles per page.
export const titles = {
  '/': 'ARTAXEN — AI Systems',
  '/projects': 'Projects — ARTAXEN',
  '/services': 'Services — ARTAXEN',
  '/approach': 'Approach — ARTAXEN',
  '/about': 'About — ARTAXEN',
  '/contact': 'Contact — ARTAXEN',
  '/pay': 'Pay — ARTAXEN',
}

// Showcase on the Projects page, in this order. Each tile shows the image at
// public/assets/projects/<slug>.webp (a 1200x750 capture of the site's front page).
export const projects = [
  { no: '01', slug: 'nexora', name: 'NEXORA', kind: 'Smartwatch launch', url: 'https://nexora-ashy-two.vercel.app' },
  { no: '02', slug: 'velox', name: 'VELOX', kind: 'Hypercar', url: 'https://velox-zeta-five.vercel.app' },
  { no: '03', slug: 'atelier', name: 'ATELIER', kind: 'Architecture & interiors', url: 'https://atelier-ten-blush.vercel.app' },
  { no: '04', slug: 'maison-elan', name: 'MAISON ÉLAN', kind: 'Fashion house', url: 'https://maison-elan-swart.vercel.app' },
  { no: '05', slug: 'syntra-ai', name: 'SYNTRA AI', kind: 'AI platform', url: 'https://syntra-ai-sand.vercel.app' },
  { no: '06', slug: 'aurelia', name: 'AURELIA', kind: 'Luxury travel', url: 'https://aurelia-three-indol.vercel.app' },
  { no: '07', slug: 'monvex', name: 'MONVEX', kind: 'Digital banking', url: 'https://monvex-sand.vercel.app' },
  { no: '08', slug: 'vitalora', name: 'VITALORA', kind: 'Healthcare', url: 'https://vitalora-jade.vercel.app' },
  { no: '09', slug: 'oblivion', name: 'OBLIVION', kind: 'Gaming & esports', url: 'https://oblivion-bay.vercel.app' },
  { no: '10', slug: 'ambertide', name: 'AMBERTIDE', kind: 'Music festival', url: 'https://ambertide.vercel.app' },
]

// The three core services. `short` is the name used in the footer and the contact form.
export const services = [
  {
    no: '01',
    key: 'build',
    title: ['Website and', 'App Development'],
    short: 'Website and App Development',
    copy: 'We architect and build bespoke, high-performance web and mobile applications with native artificial intelligence capabilities engineered into the foundation.',
    features: [
      'Custom AI web applications & SaaS platforms',
      'Modern, high-conversion responsive UX/UI',
      'Scalable full-stack Next.js & React architectures',
      'Seamless LLM & multimodal API integrations',
    ],
    tags: ['Web & Mobile', 'Next.js / React', 'AI-Native UI', 'Full-Stack'],
  },
  {
    no: '02',
    key: 'automation',
    title: ['AI Automation', 'Workflows'],
    short: 'AI Automation (n8n, Make.com, Zapier)',
    copy: 'We eliminate manual operational drag by building custom automated pipelines using n8n, Make.com, and Zapier to connect tools, sync data, and run operations on autopilot.',
    features: [
      'Enterprise workflow orchestration via n8n & Make.com',
      'Zapier multi-step logic & custom webhooks',
      'Cross-platform CRM, ERP, and database sync',
      'Self-healing, zero-touch operational pipelines',
    ],
    tags: ['n8n', 'Make.com', 'Zapier', 'Pipelines', 'Zero-Touch'],
  },
  {
    no: '03',
    key: 'agents',
    title: ['AI Agents and', 'Chatbots'],
    short: 'AI Agents and Chatbots',
    copy: 'Autonomous multi-agent ecosystems and intelligent conversational chatbots trained on your proprietary data to handle customer inquiries, execute tasks, and operate 24/7.',
    features: [
      '24/7 intelligent customer care & lead generation',
      'Autonomous multi-agent execution & task handoff',
      'RAG systems grounded in your enterprise knowledge',
      'Tool-calling agents with API & database execution',
    ],
    tags: ['Autonomous Agents', '24/7 Chatbots', 'RAG Knowledge', 'Tool Calling'],
  },
]

// Engagement steps on the Approach page. Edit freely to match how you really work.
export const process = [
  { no: '01', title: 'Map', copy: 'We trace how decisions and data actually move through your operation.' },
  { no: '02', title: 'Design', copy: 'We architect the system around the points of real leverage.' },
  { no: '03', title: 'Deploy', copy: 'We ship into production, wired into the tools your team already uses.' },
  { no: '04', title: 'Evolve', copy: 'We measure, tune, and extend the system as it learns.' },
]

export const points = [
  { no: '01', title: 'Native, not bolted on', copy: 'Intelligence designed into the architecture, not layered over the legacy.' },
  { no: '02', title: 'Specific, not generic', copy: 'Purpose-built systems tuned to your world, your workflows, and your decisions.' },
  { no: '03', title: 'Human, by design', copy: 'The best systems amplify human judgment. They do not replace the people who have it.' },
]

// About page.
export const facts = [
  { label: 'Established', value: '2024' },
  { label: 'Focus', value: 'AI systems' },
  { label: 'Core services', value: '03' },
  { label: 'Engagement', value: '04 steps' },
]

export const beliefs = [
  'AI is not a feature. It is a new operating layer.',
  'The most powerful technology disappears into the work.',
  'The best systems amplify human judgment. They do not replace the people who have it.',
]

// Contact page. Edit to match what a new client can really expect.
export const nextSteps = [
  { no: '01', title: 'You write to us', copy: 'Tell us about the operation, the goal, and what is in the way.' },
  { no: '02', title: 'We talk it through', copy: 'A conversation about where intelligence would change the outcome.' },
  { no: '03', title: 'We scope it', copy: 'You get a clear plan: what we build, in what order, and what it takes.' },
]

export const ticker = [
  'Websites and apps',
  'Automation with n8n, Make.com and Zapier',
  'AI agents and chatbots',
  'Infrastructure for intelligence',
  'Native, not bolted on',
  'Human, by design',
]
