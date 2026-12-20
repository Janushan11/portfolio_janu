/*
 * Project data: the single source for the project cards and the details modal.
 * Facts come from the CV and from each repository's README. Keep it that way:
 * only add claims that the code or the CV supports.
 *
 * categories: fullstack | qa | other | design
 * image: path under /assets/img; fit: 'cover' (photo/cover) or 'contain' (square artwork)
 */
window.PROJECTS = [
  {
    id: 'skill-nest',
    featured: true,
    title: 'Skill Nest: Internship Management Platform',
    short: 'Skill Nest',
    categories: ['fullstack', 'qa'],
    image: '/assets/img/covers/skill-nest.svg',
    period: 'Feb 2026 – May 2026',
    badge: 'Team of 4 · Top contributor',
    role: 'Full-stack developer and integration lead',
    stack: ['React (Vite)', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'shadcn/ui', 'JWT', 'Playwright'],
    summary: 'A MERN platform for interns, supervisors, HR and administrators. It covers internship posts, applications, leave requests, daily diaries, skill assessments and reports.',
    bullets: [
      'Led the integration of all team modules into a single MERN platform, as the top code contributor in a team of four.',
      'Developed REST APIs and role-based dashboards for internship posts, applications, leave requests, daily diaries, skill assessments, feedback and supervisor reports.',
      'Secured the platform with JWT authentication, bcrypt password hashing, protected routes and admin-managed roles and permissions.',
      'Built admin-controlled feature flags, system activity logs, a CV builder with PDF export (jsPDF) and email notifications using Nodemailer and Resend.',
      'Automated quality checks with 40+ Playwright end-to-end and smoke tests covering authentication and core user journeys.'
    ],
    github: 'https://github.com/Janushan11/Intern_Management_system'
  },
  {
    id: 'smart-campus',
    featured: true,
    title: 'Smart Campus Operations Hub',
    short: 'Smart Campus Hub',
    categories: ['fullstack'],
    image: '/assets/img/covers/smart-campus.svg',
    period: 'Feb 2026 – Apr 2026',
    badge: 'Team of 4',
    role: 'Full-stack developer: notifications and authentication',
    stack: ['Spring Boot', 'Spring Security', 'React (Vite)', 'MySQL', 'Spring Data JPA', 'Material UI', 'GitHub Actions'],
    summary: 'A Spring Boot REST API and React client for campus resource bookings, maintenance tickets and notifications, with role-based access control and CI.',
    bullets: [
      'Co-developed a full-stack system for campus resource bookings, maintenance tickets and notifications in a team of four.',
      'Built the notification management module and fixed authentication flows using Spring Security, JWT and Google OAuth 2.0 sign-in.',
      'Enforced role-based access control for USER, ADMIN and TECHNICIAN roles across both the REST API and the React client.',
      'Modelled MySQL data with Spring Data JPA, documented endpoints with Swagger/OpenAPI and ran automated builds through GitHub Actions CI.'
    ],
    github: 'https://github.com/Janushan11/it3030-paf-2026-smart-campus-group-Y3S2-WE-95'
  },
  {
    id: 'hotel',
    featured: true,
    title: 'Hotel Management System',
    short: 'Hotel Management',
    categories: ['fullstack'],
    image: '/assets/img/projects/hotel.webp',
    period: 'Jan 2026',
    badge: 'Deployed on Vercel',
    role: 'Full-stack developer',
    stack: ['React (Vite)', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Leaflet', 'Vercel'],
    summary: 'A hotel platform with room and property listings, online booking, customer profiles, employee management and guest feedback.',
    bullets: [
      'Built a hotel management platform covering room and property listings, online booking, customer profiles, employee management and guest feedback.',
      'Implemented dynamic room pricing with price history, PDF booking invoices, Leaflet property maps and automated email confirmations.',
      'Protected the API with JWT authentication, permission-based admin access, rate limiting and request validation (Joi, express-validator), and deployed the frontend on Vercel.'
    ],
    github: 'https://github.com/Janushan11/Hotel-Management-System'
  },
  {
    id: 'helping-birds',
    featured: true,
    title: 'Helping Birds Web Application',
    short: 'Helping Birds',
    categories: ['fullstack'],
    image: '/assets/img/projects/helping-birds.webp',
    period: 'May 2025',
    role: 'Full-stack developer',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    summary: 'A community platform that connects people who need assistance with volunteers and donors.',
    bullets: [
      'Developed a community platform connecting people who need assistance with volunteers and donors.',
      'Implemented an admin workflow to review submissions and verify support listings, keeping the platform secure and trustworthy.'
    ],
    github: null
  },
  {
    id: 'venus',
    featured: true,
    title: 'Venus PC Care Web Application',
    short: 'Venus PC Care',
    categories: ['fullstack'],
    image: '/assets/img/projects/venus.webp',
    period: 'Nov 2024',
    role: 'Full-stack developer',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    summary: 'A content catalogue where users browse the latest movies and games, filter by category and explore New Arrivals. Admins manage it all from a panel.',
    bullets: [
      'Built a content catalogue where users browse the latest movies and games, filter by category and view New Arrivals.',
      'Created an admin panel to add, update and delete content with images and descriptions, and to manage categories in real time.'
    ],
    github: 'https://github.com/Janushan11/venus-pc-care'
  },
  {
    id: 'playwright-tamil',
    featured: true,
    title: 'Playwright E2E Suite: Thanglish → Tamil',
    short: 'Playwright E2E Suite',
    categories: ['qa'],
    image: '/assets/img/covers/playwright-tamil.svg',
    period: '2026',
    badge: 'Test automation',
    role: 'QA automation',
    stack: ['Playwright', 'JavaScript', 'Node.js', 'Chromium', 'Firefox'],
    summary: 'Automated end-to-end tests for a Thanglish-to-Tamil conversion web app, covering conversion accuracy, UI stability and usability across browsers.',
    bullets: [
      'Wrote Playwright test cases for the accuracy of the Thanglish-to-Tamil conversion.',
      'Covered the stability and usability of the UI, scoping out backend API, performance and security testing on purpose.',
      'Configured the suite to run in Chromium and Firefox, with documented install and run steps.'
    ],
    github: 'https://github.com/Janushan11/Playwright-Assignment-1-IT23344860'
  },

  /* ---------- More from GitHub ---------- */
  {
    id: 'jarvis',
    title: 'JARVIS: Local-first AI Assistant',
    short: 'JARVIS',
    categories: ['other'],
    image: '/assets/img/covers/jarvis.svg',
    period: '2026 · active',
    badge: 'Personal project',
    role: 'Solo developer',
    stack: ['Python', 'FastAPI', 'WebSocket', 'SQLite', 'Ollama', 'pytest'],
    summary: 'A free, local-first personal AI assistant with a terminal chat, a voice mode with a wake word, PC control commands and a FastAPI + WebSocket server.',
    bullets: [
      'Terminal chat plus an API server (POST /chat, WebSocket /ws) built with FastAPI.',
      'Voice mode with a "Hey Jarvis" wake word, push-to-talk, interruption and follow-up listening.',
      'PC control skills (apps, web search, system stats, volume and brightness, file search) with confirmation prompts and folder safety limits.',
      'Pluggable LLM providers, including local models through Ollama; memory in SQLite; tests with pytest.'
    ],
    github: 'https://github.com/Janushan11/Javis'
  },
  {
    id: 'web-perf',
    title: 'Web Performance Optimization Lab',
    short: 'Web Performance Lab',
    categories: ['other'],
    image: '/assets/img/covers/web-perf.svg',
    period: 'Jan 2026',
    role: 'Developer',
    stack: ['Laravel 9', 'PHP', 'Blade', 'MySQL', 'Tailwind CSS'],
    summary: 'A demo app that measures web optimisation techniques before and after: caching, eager vs lazy loading (N+1) and query optimisation.',
    bullets: [
      'Compares unoptimised and optimised load times, and cached and uncached responses.',
      'Shows N+1 query problems and how eager loading fixes them.',
      'Tracks page load time, database query count and memory usage.'
    ],
    github: 'https://github.com/Janushan11/Web-Performance-Optimization-Lab'
  },
  {
    id: 'trade',
    title: 'Trade Analyze System',
    short: 'Trade Analyze',
    categories: ['fullstack', 'other'],
    image: '/assets/img/covers/trade.svg',
    period: '2026 · in progress',
    badge: 'In progress',
    role: 'Developer',
    stack: ['React (Vite)', 'Node.js', 'Express.js', 'Socket.io', 'MongoDB', 'Python', 'Docker'],
    summary: 'A full-stack trading analysis dashboard that streams real-time market data over WebSockets to a React frontend with charts, backed by a Python analysis engine.',
    bullets: [
      'Express API with Socket.io real-time streaming and MongoDB models for saved signals.',
      'React + Vite frontend with candlestick charts (Lightweight Charts) and Recharts analytics.',
      'Separate Python analysis service, with Docker Compose for local setup.'
    ],
    github: 'https://github.com/Janushan11/Trade-Analyze-system'
  },
  {
    id: 'cctv',
    title: 'Shoplifting Detection: CCTV Demo',
    short: 'CCTV Detection Demo',
    categories: ['fullstack', 'other'],
    image: '/assets/img/covers/cctv.svg',
    period: '2026 · in progress',
    badge: 'In progress',
    role: 'Developer',
    stack: ['React', 'Vite', 'Express.js', 'Python AI service'],
    summary: 'A demo monitoring dashboard for a shoplifting-detection system: a React frontend, an Express backend and a separate AI service that processes video.',
    bullets: [
      'React + Vite dashboard for camera feeds and alerts.',
      'Express backend that connects the UI to a separate AI detection service.'
    ],
    github: 'https://github.com/Janushan11/Demo_ccttv'
  },
  {
    id: 'php-login',
    title: 'Secure PHP Login System',
    short: 'PHP Login System',
    categories: ['other'],
    image: '/assets/img/covers/php-login.svg',
    period: 'Jan 2026',
    role: 'Developer',
    stack: ['PHP', 'MySQL', 'Sessions'],
    summary: 'A simple, secure login and registration system in procedural PHP and MySQL.',
    bullets: [
      'Password hashing with password_hash() (bcrypt) and session-based authentication.',
      'Prepared statements against SQL injection, and input sanitisation against XSS.',
      'Creates the database and table automatically on first run.'
    ],
    github: 'https://github.com/Janushan11/website-features'
  },

  /* ---------- UI/UX design work (from the existing portfolio) ---------- */
  {
    id: 'mercury',
    title: 'Mercury FM: Smart Booking & Management System',
    short: 'Mercury FM',
    categories: ['fullstack', 'design'],
    image: '/assets/img/design/mercury-fm.webp',
    fit: 'contain',
    period: 'Academic project',
    role: 'Full-stack developer',
    stack: ['React JS', 'Node JS', 'Express JS', 'MongoDB'],
    summary: 'A booking and management system for radio station operations, with user management, booking scheduling and admin controls.',
    bullets: [
      'User management, booking scheduling and administrative controls for radio station operations.'
    ],
    github: null
  },
  {
    id: 'jobfinder-ui',
    title: 'Job Finder: UI Wireframe',
    short: 'Job Finder UI',
    categories: ['design'],
    image: '/assets/img/design/job-finder-ui.webp',
    period: 'UI/UX case study',
    role: 'UI/UX designer',
    stack: ['Wireframing', 'UI design'],
    summary: 'A detailed wireframe for a job finder app, showing its layout, structure, user flow, screen designs and navigation patterns.',
    bullets: ['Screen-by-screen wireframes showing layout, structure and user flow.'],
    pdf: '/job%20finder%20ui%20wireframe.pdf',
    github: null
  },
  {
    id: 'jobfinder-ux',
    title: 'Job Finder: UX Design',
    short: 'Job Finder UX',
    categories: ['design'],
    image: '/assets/img/design/job-finder-ux.webp',
    fit: 'contain',
    period: 'UI/UX case study',
    role: 'UI/UX designer',
    stack: ['UX design', 'User research'],
    summary: 'A user experience design for a job finder platform, focused on the user journey, interaction patterns and easy navigation.',
    bullets: ['User journey and interaction patterns that help job seekers find opportunities quickly.'],
    pdf: '/job%20finder%20ux%20design.pdf',
    github: null
  },
  {
    id: 'wireframe',
    title: 'UI Wireframe Design',
    short: 'UI Wireframes',
    categories: ['design'],
    image: '/assets/img/design/wireframe.webp',
    fit: 'contain',
    period: 'UI/UX',
    role: 'UI/UX designer',
    stack: ['Wireframing', 'Prototyping'],
    summary: 'Wireframes showing the structural layout and information architecture of web application interfaces.',
    bullets: ['Detailed screen mockups and user flow diagrams.'],
    pdf: '/wireframe.pdf',
    github: null
  },
  {
    id: 'logo',
    title: 'Venus PC Care: Logo Design',
    short: 'Logo Design',
    categories: ['design'],
    image: '/assets/img/design/logo.webp',
    fit: 'contain',
    period: 'Brand identity',
    role: 'Designer',
    stack: ['Logo design', 'Brand identity'],
    summary: 'A logo for Venus PC Care that combines a mouse and a game controller for a PC accessories and gaming brand.',
    bullets: ['Simple, memorable mark built for a gaming and PC-care audience.'],
    github: null
  }
];
