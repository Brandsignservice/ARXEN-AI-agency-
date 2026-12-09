// The three core services and the copy for each one's own page (/services/<slug>).
// Plain data only (no JSX, no browser APIs): the site imports it through content.js
// and the build script imports it to write each page's HTML file and the sitemap.
//
// Edit the wording freely. `faqs` are also published to search engines as
// structured data, so keep every answer true to how you really work.

export const services = [
  {
    no: '01',
    key: 'build',
    slug: 'website-app-development',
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

    seoTitle: 'Website & App Development — Custom Sites and Web Apps | ARTAXEN',
    seoDescription:
      'Custom website and app development by ARTAXEN: fast, responsive websites, web apps and SaaS platforms built with React and Next.js, with AI features built in.',
    lede: 'Websites, web apps and SaaS platforms designed and built from scratch: fast, responsive, and ready for AI features from the first line of code.',
    includedIntro: 'One team takes the project from the first sketch to the live product, so design and engineering never pull in different directions.',
    included: [
      { title: 'Brand and marketing websites', copy: 'Company sites, launch pages and product showcases built around one clear message, with the motion and polish that make a brand feel considered.' },
      { title: 'Web applications and SaaS platforms', copy: 'Dashboards, client portals and internal tools with accounts, data and the business logic your operation actually runs on.' },
      { title: 'Mobile-first, responsive interfaces', copy: 'Every screen is designed for the phone first and scaled up, so the experience holds from a small handset to a wide desktop.' },
      { title: 'AI features engineered in', copy: 'Chat, smart search, content generation and recommendations connected through LLM and multimodal APIs as part of the product, not an add-on.' },
      { title: 'UX and UI design', copy: 'Page structure, visual design, typography and interaction designed together, then built exactly as designed.' },
      { title: 'Speed and search foundations', copy: 'Clean semantic markup, page metadata, a sitemap and optimised images, so the site loads quickly and search engines can read it.' },
    ],
    steps: [
      { title: 'Map', copy: 'We learn what the site or app has to do for the business, who will use it, and what it must connect to.' },
      { title: 'Design', copy: 'We shape the structure and the look together, and you see the direction before anything is built.' },
      { title: 'Build', copy: 'We develop it in React and Next.js, review progress with you, and test it across phones, tablets and desktops.' },
      { title: 'Launch and evolve', copy: 'We put it live on your domain, then measure, tune and extend it as the business grows.' },
    ],
    audience: [
      'Businesses launching a new brand, product or service',
      'Companies replacing a slow or dated website',
      'Founders building a first version of a SaaS product',
      'Teams that need a custom dashboard, portal or internal tool',
    ],
    stack: ['React', 'Next.js', 'Node.js', 'LLM APIs', 'Responsive UI', 'Vercel'],
    faqs: [
      {
        q: 'What kinds of websites and apps do you build?',
        a: 'Brand and marketing websites, launch pages, web applications, SaaS platforms, dashboards and client portals. Our project showcase has ten concept sites across ten industries, from a smartwatch launch to digital banking and healthcare.',
      },
      {
        q: 'How long does a website or app take to build?',
        a: 'It depends on the scope. A focused marketing site is a much shorter build than a web application with accounts and data. After the first conversation you get a clear plan: what we build, in what order, and what it takes.',
      },
      {
        q: 'How much does it cost?',
        a: 'Every project is quoted individually, based on what is being built. Message us on WhatsApp with what you have in mind and we will come back with a scope and a price.',
      },
      {
        q: 'Can you add AI features to a website or app we already have?',
        a: 'Yes. A chatbot, AI search, content generation or an automated workflow can be connected to an existing product through its APIs, without rebuilding it.',
      },
      {
        q: 'Will the site work on phones and show up in search engines?',
        a: 'Every build is responsive from small phones to wide desktops, and ships with the technical foundations search engines look for: clean markup, page titles and descriptions, a sitemap and fast loading.',
      },
    ],
  },
  {
    no: '02',
    key: 'automation',
    slug: 'ai-automation',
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

    seoTitle: 'AI Automation Services — n8n, Make.com & Zapier Workflows | ARTAXEN',
    seoDescription:
      'AI automation by ARTAXEN: custom n8n, Make.com and Zapier workflows that connect your tools, sync your data and take repetitive work off your team.',
    lede: 'Custom workflows in n8n, Make.com and Zapier that connect your tools, move your data, and take repetitive work off your team.',
    includedIntro: 'We look for the work your team repeats every day, and turn it into a workflow that runs without anyone starting it.',
    included: [
      { title: 'Lead capture and CRM sync', copy: 'Every form, ad and inbox feeds one pipeline, so new leads reach your CRM with the right owner, status and follow-up.' },
      { title: 'Automated follow-ups', copy: 'Confirmations, reminders and replies sent at the right moment by email or message, without someone remembering to send them.' },
      { title: 'Data sync between tools', copy: 'CRM, ERP, databases and spreadsheets kept in step, so no one copies the same record from one screen to another.' },
      { title: 'AI steps inside the workflow', copy: 'Language models that read, sort, summarise, extract and draft, placed exactly where a person used to do it by hand.' },
      { title: 'Reports and alerts', copy: 'Daily and weekly numbers gathered and delivered automatically, with an alert the moment something needs attention.' },
      { title: 'Error handling and monitoring', copy: 'Retries, fallbacks and failure notifications built in, so a broken step is noticed and fixed instead of silently lost.' },
    ],
    steps: [
      { title: 'Map', copy: 'We trace how the work moves today: which tools, which people, and where the time goes.' },
      { title: 'Design', copy: 'We choose the right platform and lay out the workflow step by step, including what happens when something fails.' },
      { title: 'Build and test', copy: 'We build it in n8n, Make.com or Zapier and run it against real cases before it touches live data.' },
      { title: 'Run and evolve', copy: 'We switch it on, watch how it performs, and extend it as you find the next task worth automating.' },
    ],
    audience: [
      'Teams that copy data between tools by hand',
      'Businesses losing leads to slow follow-up',
      'Operations with reports rebuilt every week',
      'Companies whose apps do not talk to each other',
    ],
    stack: ['n8n', 'Make.com', 'Zapier', 'Webhooks', 'REST APIs', 'LLM APIs'],
    faqs: [
      {
        q: 'What is AI automation?',
        a: 'It is software that carries out a repeated task for you: moving data between tools, sending follow-ups, building reports. Adding AI lets the workflow also handle steps that used to need a person, such as reading a message, sorting it and drafting the reply.',
      },
      {
        q: 'Should we use n8n, Make.com or Zapier?',
        a: 'It depends on the job. Zapier is the quickest for simple connections between popular apps. Make.com handles more complex, branching scenarios. n8n gives the most control and can be self-hosted. We recommend one after looking at your tools and volume.',
      },
      {
        q: 'Which apps can you connect?',
        a: 'Most business tools: CRMs, email, spreadsheets, databases, payment and e-commerce platforms, messaging apps and anything that offers an API or webhooks.',
      },
      {
        q: 'Do we need to replace the tools we already use?',
        a: 'No. Automation sits between the tools you already have and connects them. Your team keeps working where it works today.',
      },
      {
        q: 'What happens when a workflow fails?',
        a: 'Workflows are built with retries, fallbacks and failure alerts, so a problem is seen and handled rather than silently skipped.',
      },
      {
        q: 'How much does an automation cost?',
        a: 'Each workflow is quoted individually, based on how many steps and tools are involved. Tell us the task on WhatsApp and we will come back with a scope and a price.',
      },
    ],
  },
  {
    no: '03',
    key: 'agents',
    slug: 'ai-agents-chatbots',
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

    seoTitle: 'AI Agents & Chatbot Development — Trained on Your Data | ARTAXEN',
    seoDescription:
      'Custom AI agents and chatbots by ARTAXEN, trained on your own data to answer customers, qualify leads and carry out tasks around the clock.',
    lede: 'AI agents and chatbots trained on your own data, built to answer customers, qualify leads and carry out real tasks around the clock.',
    includedIntro: 'From a single support chatbot to a team of agents that hand work to each other, each one is built around your knowledge and your rules.',
    included: [
      { title: 'Customer support chatbots', copy: 'Instant, accurate answers to the questions your team handles every day, at any hour and in your tone of voice.' },
      { title: 'Lead qualification assistants', copy: 'Conversations that ask the right questions, capture the details and pass a ready lead to your team.' },
      { title: 'Knowledge assistants (RAG)', copy: 'Answers drawn from your own documents, policies and product data, so the assistant speaks from your facts instead of guessing.' },
      { title: 'Tool-calling agents', copy: 'Agents that act as well as answer: look up an order, update a record or create a ticket through your APIs and databases.' },
      { title: 'Multi-agent systems', copy: 'Several specialised agents that split a larger job and hand work to each other, each doing one part well.' },
      { title: 'Human handoff and guardrails', copy: 'Clear limits on what the agent may say and do, with a path to a person when a conversation needs one.' },
    ],
    steps: [
      { title: 'Map', copy: 'We define the job: who the agent talks to, what it must know, and what it is allowed to do.' },
      { title: 'Ground', copy: 'We connect it to your documents, product data and systems, so its answers come from your knowledge.' },
      { title: 'Build and test', copy: 'We build the agent and test it against real questions, including the ones it should decline or pass to a person.' },
      { title: 'Deploy and evolve', copy: 'We put it where your customers or team already are, then review conversations and keep improving it.' },
    ],
    audience: [
      'Businesses answering the same questions every day',
      'Teams that need a first response at any hour',
      'Companies with knowledge spread across many documents',
      'Operations that want tasks completed, not just answered',
    ],
    stack: ['LLM APIs', 'RAG', 'Vector search', 'Tool calling', 'Multi-agent', 'Webhooks'],
    faqs: [
      {
        q: 'What is the difference between a chatbot and an AI agent?',
        a: 'A chatbot holds a conversation and answers questions. An AI agent can also take action: look something up in your systems, update a record or complete a task. Many projects use both together.',
      },
      {
        q: 'How is the chatbot trained on our data?',
        a: 'We use retrieval-augmented generation (RAG). Your documents, policies and product information are indexed, and the assistant looks up the relevant parts each time it answers, so replies come from your content and stay current when the content changes.',
      },
      {
        q: 'Where can the chatbot or agent be used?',
        a: 'On your website, in messaging channels such as WhatsApp, or inside the internal tools your team already works in.',
      },
      {
        q: 'What happens when it does not know the answer?',
        a: 'It is designed to say so and hand the conversation to a person, rather than make something up.',
      },
      {
        q: 'What can the agent see and do?',
        a: 'Only what you allow. We agree in advance which sources it can read and which actions it can take, and it works inside those limits.',
      },
      {
        q: 'How much does an AI agent or chatbot cost?',
        a: 'Each one is quoted individually, based on what it has to know and do. Message us on WhatsApp with the use case and we will come back with a scope and a price.',
      },
    ],
  },
]

export const servicePath = (service) => `/services/${service.slug}`
export const serviceBySlug = Object.fromEntries(services.map((service) => [service.slug, service]))
