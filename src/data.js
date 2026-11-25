// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Aleena Caranguian',
  firstName: 'Aleena',
  photo: '/aleena.jpg',
  resume: "/Aleena's Resume.pdf", // the PDF in /public
  resumeDownloadName: 'Aleena-Caranguian-Resume.pdf', // the name it saves as
  roles: ['Business Analyst', 'Product Manager', 'Project Manager'],
  intro:
    'Year 3 NUS Business Analytics student working where data, technology and business meet. I turn ambiguous problems into clear solutions for technical and non-technical teams.',
  location: 'Based in Singapore 🇸🇬',
  badge: null, // optional tag under your photo, e.g. { logo: '/logos/shopee.png', text: 'Incoming BA Intern @ Shopee' }
  availability: 'Looking for Business Analyst, Product Management or Data Analyst opportunities for Summer 2027 (May – Aug)'
};

// Not currently shown on the site (removed from Home on request). Kept here in case you want it back.
export const skills = [
  { group: 'Data & Analytics', items: ['SQL', 'Python', 'R', 'Excel', 'Tableau', 'Power BI', 'Google Analytics'] },
  {
    group: 'Software Development',
    items: ['TypeScript', 'JavaScript', 'Java', 'React', 'Next.js', 'React Native', 'Vue.js', 'HTML/CSS', 'Git', 'Azure DevOps', 'MongoDB', 'Supabase', 'Firebase', 'Figma']
  },
  { group: 'Automation', items: ['Power Automate', 'n8n'] },
  { group: 'Languages', items: ['English (Native)', 'French (Advanced)', 'Tagalog (Advanced)'] }
];

// Newest first
export const experience = [
  {
    role: 'Business Analyst Intern',
    org: 'Shopee',
    team: 'Regional SPX Express',
    logo: '/logos/shopee.png',
    status: 'Incoming',
    date: 'Jan 2027 – Apr 2027',
    location: 'Singapore',
    points: [
      'Joining the Regional SPX Express team, which works across business, operations and product to make e-commerce delivery faster, more reliable and more cost-effective',
      'Will analyse large delivery datasets with SQL and Python to find issues and drive improvements with measurable impact',
      'Will run geospatial analysis of each market’s network to optimise first- and last-mile delivery speed and cost',
      'Will coordinate tech roll-outs across markets, from UAT and training materials to tracking impact after launch'
    ],
    tags: ['Logistics', 'Data Analytics', 'Operations', 'Geospatial']
  },
  {
    role: 'Product Innovation Intern',
    org: 'Central Provident Fund',
    logo: '/logos/cpf.png',
    status: 'Current',
    team: 'AI Enablement Office',
    date: 'May 2026 – Present',
    location: 'Singapore',
    points: [
      'Eliminated a combined 20 hours of manual Finance processing weekly by architecting and deploying 2 AI-integrated workflow automations in Power Automate and n8n, with custom Python/JavaScript nodes',
      'Prototyped a proof-of-concept full-stack budgeting app (Next.js, TypeScript, MongoDB) to replace manual Excel roll-ups and email query chains between Finance and department teams; built automated cloud cost data retrieval, threaded comments and versioned budget proposals',
      "Spearheaded the department's AI playbook to drive adoption of available AI tools and spread best practices through colleagues' shared prompts, bots and skills; built its RAG chatbot, grounding an LLM's answers through BM25 retrieval, with a weekly scraper that keeps tool data current",
      'Gathered requirements through stakeholder interviews and user journey mapping and led product demos across all 4 projects, taking 2 workflow automations through UAT to production rollout',
      'Analysed programme feedback in Excel to recommend improvements for an internal innovation programme'
    ],
    tags: ['Product', 'Automation', 'AI', 'Full-Stack', 'Stakeholder Management']
  }
];

export const projectFilters = ['All', 'Product/Dev', 'Data Analytics', 'Marketing'];

// link.type: 'repo' | 'presentation' | 'report' | 'video'
export const projects = [
  {
    id: 'little-forest',
    title: 'Digital Marketing Campaign',
    subtitle: 'Little Forest Flowers',
    date: 'Jan 2026 – Jun 2026',
    category: 'Marketing',
    overview: "Diagnosed and fixed underperformance across a florist's digital funnel.",
    problem: "The client's digital funnel was underperforming across its site, content and paid media.",
    solution:
      'Ran a technical SEO audit and campaign data analysis, then designed a prioritised improvement roadmap. Ran a month-long content campaign from an editorial calendar, adjusting format and cadence based on engagement data. Managed Meta and Google Ads with A/B tests and refined targeting.',
    stats: [
      { value: '34.5%', label: 'lower cost per click, at best' },
      { value: '~2×', label: 'click-through rate (~100% lift)' }
    ],
    outcome: '',
    highlights: [
      'Technical SEO audit with a prioritised improvement roadmap',
      'Month-long content campaign run from an editorial calendar',
      'A/B-tested Meta and Google Ads with refined targeting'
    ],
    stack: ['Meta Ads', 'Google Ads', 'Google Analytics', 'WordPress', 'SEO'],
    link: { type: 'presentation', url: 'https://drive.google.com/file/d/1DU6GS1SbzIPTNOftzFYBG2muq8lEjfIR/view?usp=sharing' }
  },
  {
    id: 'homeroots',
    title: 'Homeroots',
    subtitle: 'Home-Based Business Marketplace',
    date: 'Jan 2026 – Jun 2026',
    category: 'Product/Dev',
    overview: 'A full-stack marketplace that helps people discover home-based businesses.',
    problem: 'Home-based businesses are hard to find, with discovery spread across many channels.',
    solution:
      'Led product design and development end to end in Vue.js 3 and Firebase. Built a 6-collection Firestore schema, a multi-criteria search/filter engine, real-time messaging, and an analytics dashboard for business owners (toggleable line and bar charts of enquiry trends and top listings).',
    stats: [
      { value: '6', label: 'Firestore collections' },
      { value: 'Real-time', label: 'buyer–seller messaging' }
    ],
    outcome:
      'A working platform with fast discovery, low-friction enquiries, and a data feedback loop that sellers can use to optimise their listings.',
    highlights: [
      'Led product design and development end to end',
      'Multi-criteria search and filter engine',
      'Seller analytics dashboard with enquiry trends and top listings'
    ],
    stack: ['Vue.js 3', 'Firebase', 'Firestore', 'Chart.js'],
    link: { type: 'report', url: 'https://docs.google.com/document/d/1hYFKHTnSnGnM9m940jc6CFsWI-kavpRlD4kY37DKVc4/edit?usp=sharing' }
  },
  {
    id: 'align',
    title: 'Align',
    subtitle: 'Elderly Care Coordination App · Hack4Good 2026',
    date: 'Jan 2026',
    category: 'Product/Dev',
    overview: 'A caregiver coordination app built at a hackathon.',
    problem: 'Care teams working different shifts lose context at handoffs, and care recipients have little control over who hears what.',
    solution:
      'Voice-recorded care notes with selective sharing and role-based access, real-time group chat (Supabase WebSocket broadcasting with a polling fallback), and Gemini 2.5 Flash analysing shift notes against 30+ field care profiles to produce priority-ranked recommendations.',
    stats: [
      { value: '40+', label: 'API methods' },
      { value: '30+', label: 'care profile fields analysed' }
    ],
    outcome: 'A production-ready full-stack system, deployed on Railway with Gunicorn and health monitoring.',
    highlights: [
      'Voice-recorded care notes with role-based, selective sharing',
      'Real-time group chat with a polling fallback',
      'AI-generated, priority-ranked care recommendations'
    ],
    stack: ['React Native', 'Flask', 'Supabase', 'Gemini AI', 'Railway'],
    link: { type: 'repo', url: 'https://github.com/Aleenacaranguian/Hack4Good' }
  },
  {
    id: 'pawpals',
    title: 'PawPals',
    subtitle: 'Pet-Sitting Marketplace App',
    date: 'May 2025 – Aug 2025',
    category: 'Product/Dev',
    overview: 'A cross-platform app that connects pet owners with trusted sitters.',
    problem: 'Pet owners rely on informal networks to find sitters, with no reliable way to check fit or trust.',
    solution:
      'Multi-criteria search (date range, price, service type, rating) across 8 service types, real-time owner–sitter messaging, matching based on pet health and behaviour attributes across 6 pet types, and a real-time community forum.',
    stats: [
      { value: '8', label: 'service types' },
      { value: '6', label: 'pet types matched' }
    ],
    outcome: 'Safer, more compatible placements, and engagement beyond one-off bookings.',
    highlights: [
      'Search by date range, price, service type and rating',
      'Matching on pet health and behaviour',
      'Real-time messaging and community forum'
    ],
    stack: ['React Native', 'Expo', 'Supabase'],
    link: { type: 'video', url: 'https://drive.google.com/file/d/1ebTnautEojH5bjzh5op4XzITBwUJqj7w/view' }
  },
  {
    id: 'olist',
    title: 'Olist E-Commerce Analytics',
    subtitle: 'Data Analytics · Team of 6',
    date: 'Feb 2025 – May 2025',
    category: 'Data Analytics',
    overview: 'Team of 6 analysing 100K+ Brazilian e-commerce orders across 9 tables.',
    problem: 'Low customer satisfaction and churn, with unclear root causes.',
    solution:
      'SQL, data cleaning, geospatial analysis, regression, and K-means clustering to segment customers and find optimal seller locations near demand hubs.',
    stats: [
      { value: '100K+', label: 'orders analysed' },
      { value: '9', label: 'tables joined' }
    ],
    outcome:
      'Traced low satisfaction to long delivery distances, slow deliveries and seller shortages, then recommended seller incentives, stricter vetting and transparent delivery metrics.',
    highlights: [
      'Customer segmentation with K-means clustering',
      'Geospatial analysis of sellers versus demand hubs',
      'Regression on the drivers of satisfaction'
    ],
    stack: ['SQL', 'Python', 'Tableau', 'K-means', 'Regression'],
    link: { type: 'presentation', url: 'https://canva.link/s0cvrfqplpj693a' }
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio Website',
    subtitle: 'Design and front-end build',
    date: 'Nov 2026',
    category: 'Product/Dev',
    overview: 'This site: a fast, animated portfolio that brings my experience, projects and contact details into one place.',
    problem: 'A resume PDF shows what I did, but not how I think or build. I wanted one link that recruiters can explore in a minute.',
    solution:
      'Designed and built a tabbed single-page site in React, Vite, Tailwind CSS and Framer Motion, with a custom WebGL particle background, light and dark modes, keyboard-accessible tabs and linkable URLs. The contact form runs on a Cloudflare Pages Function, protected by Cloudflare Turnstile, and emails messages through Resend.',
    stats: [
      { value: '5', label: 'linkable tabs, with Back button support' },
      { value: '1', label: 'data file to update all content' }
    ],
    outcome: 'A responsive, accessible portfolio that is easy to keep up to date as I add new work.',
    highlights: [
      'Custom WebGL particle background that reacts to the cursor',
      'Light and dark modes, plus reduced-motion support',
      'Bot-protected contact form on Cloudflare'
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'WebGL', 'Cloudflare'],
    link: null // add { type: 'repo', url: 'https://github.com/…' } once it's on GitHub
  }
];

export const education = [
  {
    id: 'nus',
    school: 'National University of Singapore',
    short: 'NUS',
    degree: 'BSc Business Analytics',
    specialisation: 'Marketing Analytics Specialisation',
    date: 'Aug 2024 – May 2028',
    score: null, // shown as plain text after the degree, e.g. 'GPA 4.33 / 5'
    activities: [
      {
        year: 'AY 25/26',
        items: [
          { title: 'Captain', org: 'Raffles Hall Netball' },
          { title: 'Vice-Head, Programmes', org: 'Raffles Hall Bash Committee' },
          { title: 'Operations Executive', org: 'NUS StartIT' },
          { title: 'Participant', org: 'Hack4Good' }
        ]
      },
      {
        year: 'AY 24/25',
        items: [
          { title: 'Gemini achievement', org: 'Orbital' },
          { title: 'Member', org: 'Raffles Hall Rag Dance' },
          { title: 'Member', org: 'Raffles Hall Green Committee' },
          { title: 'Member, Programmes', org: 'Raffles Hall Social Committee' },
          { title: 'Member, Programmes', org: 'Raffles Hall Dinner and Dance' },
          { title: 'Member, Sets', org: 'Raffles Hall Musical Production' },
          { title: 'Member', org: 'Raffles Hall Netball' }
        ]
      }
    ]
  },
  {
    id: 'tjc',
    school: 'Temasek Junior College',
    short: 'TJC',
    degree: 'GCE A-Levels',
    specialisation: '',
    date: '', // add your years here, e.g. '2022 – 2023'
    score: '86.25 / 90 rank points',
    activities: [
      {
        year: '',
        items: [
          { title: 'Academic honour', org: "Dean's Lister" },
          { title: 'Team Manager', org: 'Netball' }
        ]
      }
    ]
  }
];

export const contact = {
  email: 'aleenacaranguian@gmail.com',
  phone: '+65 9862 4855',
  phoneHref: 'tel:+6598624855',
  whatsapp: 'https://wa.me/6598624855', // wa.me/6598624855
  telegram: '', // e.g. 'https://t.me/yourusername' — hidden until filled in
  linkedin: 'https://www.linkedin.com/in/aleena-caranguian',
  github: 'https://github.com/Aleenacaranguian',
  location: 'Based in Singapore'
};
