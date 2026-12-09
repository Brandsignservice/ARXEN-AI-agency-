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

// The project showcase and the three core services, with the copy for each one's
// own page, live in src/data/ (the build script reads the same files).
export { projects, projectBySlug, projectPath } from './data/projects.mjs'
export { services, serviceBySlug, servicePath } from './data/services.mjs'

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
