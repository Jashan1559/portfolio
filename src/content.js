// Everything on the site comes from this file.
// Edit text here; you shouldn't need to touch the components.
// Lines marked TODO are things only you can fill in.

export const person = {
  firstName: 'Jashan',
  name: 'Jashan Jot Kaur Gill',
  status: 'Open to business analyst roles',
  tagline: 'I turn what users say into systems that work.',
  intro:
    'Business analyst and backend developer. I run the user research, write the requirements, design the data model, and then build the services myself.',
  email: 'jashanjotkaur1559@gmail.com',
  linkedin: 'https://linkedin.com/in/jashanjotkaurgill',
  github: '', // TODO: add your GitHub profile URL
  resume: '/Jashan_BA_Resume.pdf', // the PDF in /public
}

export const about = [
  "I'm a computer science graduate who ended up liking the questions before the code as much as the code itself. Why does a user do this? What does the business actually need? What's the smallest thing we can build to find out?",
  'So I do both. At an early-stage startup I took a consumer app from user research to requirements to a running backend. At Innova I built backend services for an aviation maintenance platform.',
]

// Shown in the "currently.txt" window. Keep it to 3–4 short lines.
export const currently = [
  'Building a consumer app at an early-stage startup',
  'Researching how sponsored results and AI overviews shape users\' trust in search engines',
  'Exploring data & analytics with SQL and Tableau',
  'Reading Kokoro by Natsume Sōseki',
]

// Each job is a card; clicking it opens a window with the details.
// icon: 'building' | 'plane' | 'chart' | 'books'
export const experience = [
  {
    id: 'anomo',
    icon: 'building',
    org: 'Anomo Private Limited',
    title: 'Founding Engineer & Business Analyst',
    dates: 'Jun 2026 – present',
    short: 'Taking a consumer food discovery app from user research and requirements to backend architecture.',
    // Kept at the same level of detail as the resume, because the app isn't public yet.
    note: "The app hasn't launched yet, so I'm keeping product details private. Happy to walk through the process in an interview.",
    pipeline: [
      { label: 'User research', detail: 'surveys + interviews' },
      { label: 'BRD & FRD', detail: 'requirements' },
      { label: 'Data model', detail: '10+ tables' },
      { label: 'Services', detail: '5 Spring Boot' },
      { label: 'APIs', detail: '12+ with JWT' },
    ],
    points: [
      'Ran user surveys and in-person interviews, and turned the findings into a BRD and FRD.',
      'Designed a normalized 10+ table PostgreSQL schema with ER diagrams, constraints and indexes.',
      'Split the backend into 5 independent Spring Boot microservices, each owning its own data.',
      'Delivered 12+ REST APIs secured with JWT, each service containerized with Docker.',
    ],
    stack: ['User research', 'BRD / FRD', 'PostgreSQL', 'Spring Boot', 'Docker', 'JWT'],
  },
  {
    id: 'innova',
    icon: 'plane',
    org: 'Innova Solutions',
    title: 'SDE Intern (Backend)',
    dates: 'May 2025 – Mar 2026',
    short: 'Backend services, REST APIs and data workflows for an aviation maintenance (MRO) platform.',
    points: [
      'Built backend services for a platform managing 6,000+ aircraft parts records across maintenance and inventory.',
      'Delivered 15+ REST endpoints for inventory, work orders and maintenance schedules; data retrieval got 30% faster.',
      'Broke monolithic logic into 3 independently deployable modules, cutting deployment dependencies.',
    ],
    stack: ['Java', 'Spring Boot', 'REST APIs', 'SQL'],
  },
]

// Each project is a little file window; clicking it opens the details.
export const projects = [
  {
    id: 'retail',
    icon: 'chart',
    file: 'retail_analysis.sql',
    name: 'Retail Sales Performance Analysis',
    kind: 'Business analytics case study',
    dates: 'Dec 2026',
    short: 'What drives revenue and repeat purchases in 100K+ e-commerce orders.',
    points: [
      'Queried a 100K+ order e-commerce dataset in MySQL using joins, CTEs and window functions.',
      'Built a Tableau dashboard tracking revenue, AOV, repeat-purchase rate and delivery KPIs.',
      'Presented data-backed recommendations on customer retention and regional sales.',
    ],
    stack: ['SQL', 'Excel', 'Tableau'],
    links: [], // TODO: [{ label: 'Tableau dashboard', href: '...' }, { label: 'SQL on GitHub', href: '...' }]
  },
  {
    id: 'libraryhub',
    icon: 'books',
    file: 'libraryhub.java',
    name: 'LibraryHub',
    kind: 'Library management system',
    dates: 'Mar 2026',
    short: 'Book issuing, returns and member rules, built as three services.',
    points: [
      'Defined the entities, relationships and business rules for issuing, returns and member eligibility across 300+ books and 100+ users.',
      'Designed a three-service architecture (Books, Users, Loans) with 15+ REST endpoints.',
      'Documented the API interactions between the services.',
    ],
    stack: ['Spring Boot', 'Microservices', 'MySQL'],
    links: [], // TODO: [{ label: 'Code on GitHub', href: '...' }]
  },
]

export const skills = [
  {
    group: 'Business analysis',
    items: ['Requirements engineering', 'BRD & FRD', 'User stories', 'Acceptance criteria', 'Wireframing', 'Process mapping', 'Stakeholder communication'],
  },
  {
    group: 'Backend & data',
    items: ['Java', 'Spring Boot', 'Microservices', 'REST APIs', 'JWT', 'PostgreSQL', 'MySQL', 'MongoDB', 'ER diagrams'],
  },
  {
    group: 'Analytics & tools',
    items: ['SQL', 'Excel', 'Tableau', 'Docker', 'Git', 'Postman', 'Jira', 'Agile / Scrum'],
  },
]

export const education = {
  school: 'Chitkara University',
  degree: 'B.E. Computer Science and Engineering',
  dates: '2022 – 2026',
  note: 'CGPA 9.04 / 10',
}
