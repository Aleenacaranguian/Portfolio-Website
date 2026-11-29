// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Aleena Caranguian',
  firstName: 'Aleena',
  photo: '/aleena.jpg',
  resume: "/Aleena's Resume.pdf", // the PDF in /public
  resumeDownloadName: 'Aleena-Caranguian-Resume.pdf', // the name it saves as
  tagline: 'Business Analytics student exploring', // shown before the typewriter
  roles: ['Business Analysis', 'Product Management', 'Data Analytics'],
  intro:
    'Year 3 NUS Business Analytics student working where data, technology and business meet. I turn ambiguous problems into clear solutions for technical and non-technical teams.',
  location: 'Based in Singapore 🇸🇬',
  badge: null, // optional tag under your photo, e.g. { logo: '/logos/shopee.png', text: 'Incoming BA Intern @ Shopee' }
  availability: 'Looking for Business Analyst, Product Management or Data Analyst opportunities for Summer 2027 (May – Aug)'
};

// Not currently shown on the site (removed from Home on request). Kept here in case you want it back.
// "About me" section on Home (below the landing screen)
export const about = {
  paragraphs: [
    "Thanks for stopping by my page! I'm Aleena, a penultimate-year Business Analytics student at NUS, specialising in Marketing Analytics.",
    'I enjoy being the bridge between business and tech: translating messy, ambiguous problems into clear requirements, data and solutions that both technical and non-technical teams can get behind.',
    "In my free time, you'll probably find me watching crime documentaries or out on a hike, even if it's just around my estate.",
    "I'm always open to new opportunities, or just a chat. Let's connect!"
  ],
  location: 'Singapore',
  languages: 'English, French, Tagalog'
};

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

// Each project: name, links, what I did (with key highlights), and stack.
// links[].type: 'repo' | 'presentation' | 'report' | 'video' (leave links empty to show none)
export const projects = [
  {
    id: 'little-forest',
    cover: '/projects/little-forest.webp',
    title: 'Digital Marketing Campaign: Little Forest Flowers',
    context: 'NUS IS3150 · Team of 4',
    date: 'Jan 2026 – Apr 2026',
    category: 'Marketing',
    links: [{ type: 'presentation', url: 'https://drive.google.com/file/d/1DU6GS1SbzIPTNOftzFYBG2muq8lEjfIR/view?usp=sharing' }],
    description:
      'Ran a full-funnel digital marketing campaign for Little Forest Flowers, a Singapore florist, across SEO, social content, Google Search and Display ads, and Meta ads.',
    highlights: [
      'Lifted Google Search ad CTR by 30% (1.31% → 1.70%) by adding negative keywords and rewriting ad copy to mirror high-intent searches',
      'Lifted Display ad CTR by 85.9% (1.28% → 2.38%) and doubled engagement time by moving from broad reach to targeted audience segments',
      'Audited the website’s SEO, then fixed the mobile site, page linking and categorisation, and flagged 1,200+ unindexed pages wasting crawl budget',
      'Planned and ran a month-long Instagram and Facebook content calendar with seasonal themes and storytelling reels, growing followers by 8.44%',
      'A/B tested Meta ads and shifted budget to the stronger ad set; found and resolved a GA4 tracking bug that was inflating lead counts'
    ],
    stack: ['Google Ads', 'Google Analytics 4', 'Search Console', 'Meta Ads', 'WordPress', 'SEO']
  },
  {
    id: 'homeroots',
    cover: '/projects/homeroots.webp',
    title: 'Homeroots: Home-Based Business Marketplace',
    context: 'NUS BT3103 · Team of 4',
    date: 'Jan 2026 – Jun 2026',
    category: 'Product/Dev',
    links: [
      { type: 'repo', url: 'https://github.com/BT3103AppDev1/L1_Group_9' },
      { type: 'report', url: 'https://docs.google.com/document/d/1hYFKHTnSnGnM9m940jc6CFsWI-kavpRlD4kY37DKVc4/edit?usp=sharing' }
    ],
    description:
      'Led product design and development of a two-sided marketplace where customers discover home-based businesses, and businesses manage their listings, enquiries and orders in one place.',
    highlights: [
      'Separate customer and business journeys, with sign-up, email verification, password reset and profile setup for each role',
      'Explore page with search suggestions, category tabs and filters for location, delivery or self-pickup, and minimum rating',
      'Real-time chat between customers and businesses, with image messages and unread badges',
      'Enquiry pipeline that lets businesses move each conversation from enquiry to pending to completed',
      'Business dashboard with key stats (listings, new enquiries, monthly orders, average rating) and charts of enquiry trends and top listings',
      'Listings with live availability status, and customer reviews with ratings and photos',
      'Firestore data model across 6 collections (users, businesses, listings, reviews, conversations and messages), with Firebase Storage for images'
    ],
    stack: ['Vue.js 3', 'Vue Router', 'Firebase Auth', 'Firestore', 'Firebase Storage', 'Chart.js']
  },
  {
    id: 'align',
    cover: '/projects/align.webp',
    title: 'Align: Elderly Care Coordination App',
    context: 'Hack4Good 2026 hackathon',
    date: 'Jan 2026',
    category: 'Product/Dev',
    links: [{ type: 'repo', url: 'https://github.com/Aleenacaranguian/Hack4Good' }],
    description:
      'Built a mobile app for elderly-care NPOs that keeps care recipients’ voices and needs connected across caregiver shifts, so they get the care they actually want.',
    highlights: [
      'One-button voice recording for care recipients, who choose exactly which caregivers can hear each recording',
      'Caregivers see their assigned care recipients, shifts by day, and recordings, and write shared notes they can collaborate on',
      'Real-time caregiver group chat over Supabase Broadcast, with a 5-second polling fallback if the live connection drops',
      'Flask API that uses Gemini 2.5 Flash to analyse shift notes against each recipient’s ~30-field care profile (routines, medical needs, communication preferences, sensitive topics) and flag the top priorities for the next shift',
      'Deployed the backend on Railway with Gunicorn and a health-check endpoint'
    ],
    stack: ['React Native', 'Expo', 'Supabase', 'Flask', 'Gemini 2.5 Flash', 'Railway']
  },
  {
    id: 'pawpals',
    cover: '/projects/pawpals.webp',
    title: 'PawPals: Pet-Sitting Marketplace App',
    context: 'NUS Orbital · Project Gemini',
    date: 'May 2025 – Aug 2025',
    category: 'Product/Dev',
    links: [
      { type: 'repo', url: 'https://github.com/Aleenacaranguian/Orbital' },
      { type: 'video', url: 'https://drive.google.com/file/d/1ebTnautEojH5bjzh5op4XzITBwUJqj7w/view' }
    ],
    description:
      'Built a cross-platform app that connects pet owners with trusted sitters within their budget, plus a community where owners share advice.',
    highlights: [
      'Search for sitters by pet type, service type and dates, then filter by price cap and minimum star rating',
      'Supports 6 pet types (dogs, cats, rabbits, birds, reptiles and fish) and 8 services, from dog walking and grooming to boarding and pet transport',
      'Pet profiles capture health and behaviour (sterilisation, transmissible health issues, friendliness with dogs, cats and children), and sitters set which pets they accept',
      'Real-time owner–sitter messaging, and 5-star reviews shown on sitter profiles',
      'Community forum with posts, photos, comments, likes and keyword search, updating live',
      'Supabase backend with auth, Postgres tables for profiles, pets, services, reviews, posts, comments, likes and messages, and photo storage'
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL']
  },
  {
    id: 'olist',
    cover: '/projects/olist.webp',
    title: 'Olist E-Commerce Data Analytics',
    context: 'Team of 6',
    date: 'Feb 2025 – May 2025',
    category: 'Data Analytics',
    links: [{ type: 'presentation', url: 'https://canva.link/s0cvrfqplpj693a' }],
    description:
      'Analysed 100K+ orders from Olist, a Brazilian e-commerce marketplace, to find what drives sales and customer satisfaction, and how the business could do better.',
    highlights: [
      'Cleaned and joined 9 datasets covering orders, products, sellers, customers, payments, reviews and geolocation',
      'Pareto analysis showed that 23% of product categories drive 81% of revenue',
      'Found that product descriptions of about 200–600 characters sell best, and that sales drop sharply once sellers are more than ~500 km from customers',
      'Used geospatial analysis and K-means clustering to pinpoint optimal seller locations near demand hubs in São Paulo and Rio de Janeiro',
      'Showed vouchers drive the highest repeat purchase rate, and recommended a voucher loyalty programme, stricter seller vetting, transparent delivery metrics and campaigns around peaks like Black Friday'
    ],
    stack: ['SQL', 'Python', 'Tableau', 'K-means clustering', 'Pareto analysis', 'Geospatial analysis']
  },
  {
    id: 'portfolio',
    cover: '/projects/portfolio.webp',
    title: 'Personal Portfolio Website',
    context: 'Design and front-end build',
    date: 'Nov 2026',
    category: 'Product/Dev',
    links: [{ type: 'repo', url: 'https://github.com/Aleenacaranguian/Portfolio-Website' }],
    description: 'Designed and built this site: a fast, animated portfolio that brings my experience, projects and contact details into one place.',
    highlights: [
      'Custom WebGL particle background that reacts to the cursor, with light and dark modes',
      'Tabbed layout with linkable URLs, keyboard navigation and reduced-motion support',
      'Contact form on a Vercel serverless function, protected by Cloudflare Turnstile and sent through Resend'
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'WebGL', 'Vercel']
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
