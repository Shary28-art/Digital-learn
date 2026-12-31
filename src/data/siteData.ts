import type {
  BlogPost,
  Course,
  FreeCourse,
  GalleryItem,
  IconName,
  ImpactStat,
  LmsCourseProgress,
  NavItem,
  ProgramFaq,
  ProgramStep,
  ProjectStory,
  SubscriptionProgram,
  Testimonial,
} from '../types';
import { loadStoredSiteContent } from '../utils/siteContentStorage';

const DEFAULT_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', path: '/home', routeKey: 'home' },
  { label: 'Training', path: '/courses', routeKey: 'courses' },
  { label: 'Programs', path: '/programs', routeKey: 'programs' },
  { label: 'LMS', path: '/lms', routeKey: 'lms' },
  { label: 'Internships', path: '/internships', routeKey: 'internships' },
  { label: 'Career', path: '/career', routeKey: 'career' },
  { label: 'Blog', path: '/blog', routeKey: 'blog' },
  { label: 'About', path: '/about', routeKey: 'about' },
];

const DEFAULT_TRUST_DOMAINS: readonly { label: string; query: string }[] = [
  { label: 'CYBER SECURITY', query: 'Cyber' },
  { label: 'CLOUD COMPUTING', query: 'Cloud' },
  { label: 'DATA SCIENCE', query: 'Data' },
  { label: 'AI / ML', query: 'AI' },
  { label: 'SOFTWARE & TECH', query: 'Software' },
  { label: 'CAREER DEVELOPMENT', query: '' },
];

const DEFAULT_IMPACT_STATS: readonly ImpactStat[] = [
  { value: '5,000+', label: 'Students & interns', detail: 'Learning across tracks' },
  { value: '200+', label: 'Projects & assignments', detail: 'Hands-on deliverables' },
  { value: '7', label: 'Countries reached', detail: 'Global learner community' },
  { value: '6+', label: 'Technology domains', detail: 'Industry-aligned paths' },
];

const DEFAULT_COURSES: readonly Course[] = [
  {
    id: '0',
    slug: 'cyber-security',
    title: 'Cyber Security',
    icon: 'shield',
    theme: 'cobalt',
    level: 'Beginner → Advanced',
    duration: '12 Weeks',
    projectsCount: 6,
    summary:
      'Networking, Linux, ethical hacking, vulnerability assessment, security testing and security tools.',
    overview:
      'Build practical defensive and offensive security skills through guided labs, real network topologies, and structured assessment reports you can showcase to employers.',
    tags: ['Practical Labs', 'Projects', 'Guidance'],
    outcomes: [
      'Structured curriculum',
      'Practical assignments and labs',
      'Portfolio-ready projects',
      'Guidance and feedback',
      'Career-focused practice',
      'Certificate / completion record subject to program requirements',
    ],
    syllabus: [
      { id: 'cs-1', title: 'Networking & Linux Security Foundations', duration: '2 wks' },
      { id: 'cs-2', title: 'Threat Modeling & Reconnaissance', duration: '2 wks' },
      { id: 'cs-3', title: 'Vulnerability Assessment & Tooling', duration: '3 wks' },
      { id: 'cs-4', title: 'Web Application Security Testing', duration: '3 wks' },
      { id: 'cs-5', title: 'Capstone Assessment & Reporting', duration: '2 wks' },
    ],
  },
  {
    id: '1',
    slug: 'cloud-computing',
    title: 'Cloud Computing',
    icon: 'cloud',
    theme: 'teal',
    level: 'Beginner → Advanced',
    duration: '10 Weeks',
    projectsCount: 5,
    summary:
      'Cloud platforms, infrastructure, deployment concepts, cloud security and practical environments.',
    overview:
      'Master modern cloud architecture, IAM governance, compute/storage services, and deployment workflows inside practical sandbox environments.',
    tags: ['Cloud Labs', 'Architecture', 'Guidance'],
    outcomes: [
      'Structured curriculum',
      'Practical assignments and labs',
      'Portfolio-ready projects',
      'Guidance and feedback',
      'Career-focused practice',
      'Certificate / completion record subject to program requirements',
    ],
    syllabus: [
      { id: 'cc-1', title: 'Cloud Fundamentals & Core Services', duration: '2 wks' },
      { id: 'cc-2', title: 'Networking, VPCs & Identity Governance', duration: '2 wks' },
      { id: 'cc-3', title: 'Deployment & Scaling Patterns', duration: '2 wks' },
      { id: 'cc-4', title: 'Cloud Security & Cost Optimization', duration: '2 wks' },
      { id: 'cc-5', title: 'Production Architecture Capstone', duration: '2 wks' },
    ],
  },
  {
    id: '2',
    slug: 'data-science',
    title: 'Data Science',
    icon: 'chart',
    theme: 'amber',
    level: 'Beginner → Intermediate',
    duration: '10 Weeks',
    projectsCount: 5,
    summary:
      'Python, analytics, visualization, data processing and data-driven decision making.',
    overview:
      'Turn raw datasets into actionable business insights using Python, statistical reasoning, exploratory analysis, and portfolio-ready dashboards.',
    tags: ['Python', 'Analytics', 'Dashboards'],
    outcomes: [
      'Structured curriculum',
      'Practical assignments and labs',
      'Portfolio-ready projects',
      'Guidance and feedback',
      'Career-focused practice',
      'Certificate / completion record subject to program requirements',
    ],
    syllabus: [
      { id: 'ds-1', title: 'Python & Data Wrangling Essentials', duration: '2 wks' },
      { id: 'ds-2', title: 'Exploratory Data Analysis & Statistics', duration: '2 wks' },
      { id: 'ds-3', title: 'Data Visualization & Storytelling', duration: '2 wks' },
      { id: 'ds-4', title: 'SQL & Analytics Workflows', duration: '2 wks' },
      { id: 'ds-5', title: 'Business Insight Dashboard Project', duration: '2 wks' },
    ],
  },
  {
    id: '3',
    slug: 'ai-machine-learning',
    title: 'AI / Machine Learning',
    icon: 'cpu',
    theme: 'indigo',
    level: 'Intermediate',
    duration: '12 Weeks',
    projectsCount: 4,
    summary:
      'AI concepts, data preparation, machine learning models and practical applications.',
    overview:
      'Go beyond surface-level tutorials by building, evaluating, and iterating on real machine learning pipelines with documented experiment notebooks.',
    tags: ['Models', 'Datasets', 'Applied AI'],
    outcomes: [
      'Structured curriculum',
      'Practical assignments and labs',
      'Portfolio-ready projects',
      'Guidance and feedback',
      'Career-focused practice',
      'Certificate / completion record subject to program requirements',
    ],
    syllabus: [
      { id: 'ai-1', title: 'Feature Engineering & Data Pipelines', duration: '2 wks' },
      { id: 'ai-2', title: 'Supervised Learning & Model Tuning', duration: '3 wks' },
      { id: 'ai-3', title: 'Unsupervised Learning & Clustering', duration: '2 wks' },
      { id: 'ai-4', title: 'Evaluation Metrics & Error Analysis', duration: '2 wks' },
      { id: 'ai-5', title: 'End-to-End Applied AI Portfolio Project', duration: '3 wks' },
    ],
  },
  {
    id: '4',
    slug: 'software-tech-training',
    title: 'Software / Tech Training',
    icon: 'code',
    theme: 'teal',
    level: 'Beginner → Advanced',
    duration: '10 Weeks',
    projectsCount: 6,
    summary:
      'Programming and software skills with structured exercises, assignments and projects.',
    overview:
      'Strengthen your core engineering mindset with clean code exercises, problem solving, version control, and real collaborative assignments.',
    tags: ['Engineering', 'Projects', 'Guidance'],
    outcomes: [
      'Structured curriculum',
      'Practical assignments and labs',
      'Portfolio-ready projects',
      'Guidance and feedback',
      'Career-focused practice',
      'Certificate / completion record subject to program requirements',
    ],
    syllabus: [
      { id: 'sw-1', title: 'Programming Logic & Data Structures', duration: '2 wks' },
      { id: 'sw-2', title: 'Version Control & Collaborative Git', duration: '2 wks' },
      { id: 'sw-3', title: 'Application Architecture & APIs', duration: '2 wks' },
      { id: 'sw-4', title: 'Testing, Debugging & Code Quality', duration: '2 wks' },
      { id: 'sw-5', title: 'Team Capstone Implementation', duration: '2 wks' },
    ],
  },
  {
    id: '5',
    slug: 'devops-foundations',
    title: 'DevOps Foundations',
    icon: 'settings',
    theme: 'amber',
    level: 'Intermediate',
    duration: '8 Weeks',
    projectsCount: 4,
    summary:
      'Automation, CI/CD, containers, cloud environments and deployment workflows.',
    overview:
      'Bridge software and infrastructure by automating build pipelines, containerizing applications, and maintaining observable cloud deployments.',
    tags: ['CI/CD', 'Containers', 'Automation'],
    outcomes: [
      'Structured curriculum',
      'Practical assignments and labs',
      'Portfolio-ready projects',
      'Guidance and feedback',
      'Career-focused practice',
      'Certificate / completion record subject to program requirements',
    ],
    syllabus: [
      { id: 'do-1', title: 'Linux Automation & Scripting Basics', duration: '2 wks' },
      { id: 'do-2', title: 'Containerization with Docker', duration: '2 wks' },
      { id: 'do-3', title: 'CI/CD Pipeline Design', duration: '2 wks' },
      { id: 'do-4', title: 'Monitoring, Logging & Reliability', duration: '2 wks' },
    ],
  },
];

const DEFAULT_SUBSCRIPTION_PROGRAMS: readonly SubscriptionProgram[] = [
  {
    id: 'kids',
    badge: 'KIDS',
    name: 'Kids Training',
    subtitle: 'Young Innovators Track',
    audience: 'For school learners & parents',
    description:
      'Age-appropriate technology learning with guided practice, projects and a foundation for future-ready skills.',
    price: '₹499',
    cadence: '/ month',
    priceNote: 'Cancel or upgrade anytime',
    icon: 'sparkles',
    theme: 'cobalt',
    ctaLabel: 'Start Kids Plan',
    features: [
      'Age-appropriate guided lessons',
      'Hands-on starter projects',
      'Safe, structured curriculum',
      'Progress snapshots for parents',
    ],
  },
  {
    id: 'annual',
    badge: 'MOST POPULAR',
    name: 'Annual Pack',
    subtitle: 'All-Access Membership',
    audience: 'Best for students & career builders',
    description:
      'Year-round learning access with self-paced courses, selected live sessions, practical projects and certificates.',
    price: '₹4,999',
    cadence: '/ year',
    priceNote: 'Equals ~₹416 / month • Save all year',
    icon: 'award',
    theme: 'teal',
    featured: true,
    ctaLabel: 'Choose Annual Pack',
    features: [
      'Full self-paced course library',
      'Selected live mentor sessions',
      'Practical projects & assignments',
      'Certificates on completion',
    ],
  },
  {
    id: 'usa-internship',
    badge: 'GLOBAL',
    name: 'Global Internship',
    subtitle: '6-Month Experience Track',
    audience: 'For portfolio & global readiness',
    description:
      'A structured 6-month experience with practical assignments, project work, mentorship and professional documentation.',
    price: '$100',
    cadence: '/ month',
    priceNote: 'Guided cohort • Verified record',
    icon: 'rocket',
    theme: 'violet',
    ctaLabel: 'Explore Internship',
    ctaRoute: '/internships',
    features: [
      '6-month structured roadmap',
      'Real-world practical assignments',
      'Mentor feedback & code reviews',
      'Professional documentation & record',
    ],
  },
];

const DEFAULT_PROGRAM_STEPS: readonly ProgramStep[] = [
  {
    step: '01',
    title: 'Choose your track',
    description: 'Pick Kids Training, Annual Pack, or the 6-month Global Internship based on your goal.',
    icon: 'compass',
  },
  {
    step: '02',
    title: 'Learn & ship projects',
    description: 'Follow structured modules, complete guided assignments, and build real deliverables.',
    icon: 'code',
  },
  {
    step: '03',
    title: 'Document & grow',
    description: 'Earn completion records, sharpen your profile, and move confidently toward opportunities.',
    icon: 'trending',
  },
];

const DEFAULT_PROGRAM_FAQS: readonly ProgramFaq[] = [
  {
    id: 'faq-switch',
    question: 'Can I start free on the LMS before choosing a program?',
    answer:
      'Yes. Free self-paced starter courses let you experience DigitalEarn’s structure and learning style before subscribing to the Annual Pack or Global Internship.',
  },
  {
    id: 'faq-diff',
    question: 'What is the difference between Annual Pack and Global Internship?',
    answer:
      'The Annual Pack gives you 12 months of broad course access, selected live sessions, and projects for continuous skill-building. The Global Internship is a focused 6-month guided experience centered on industry tasks, mentor reviews, career positioning, and verified documentation.',
  },
  {
    id: 'faq-cert',
    question: 'Do all three plans include certificates or completion records?',
    answer:
      'Yes. All membership tracks include certificates or completion records subject to completing required assignments and projects.',
  },
  {
    id: 'faq-live',
    question: 'How do live mentor sessions and feedback work?',
    answer:
      'Kids Training includes guided check-ins, the Annual Pack features selected live group Q&A sessions, and Global Internship participants receive dedicated mentor reviews on practical tasks.',
  },
];

const DEFAULT_COMPARISON_ROWS: readonly {
  feature: string;
  kids: string | boolean;
  annual: string | boolean;
  internship: string | boolean;
}[] = [
  { feature: 'Self-paced LMS access', kids: true, annual: true, internship: true },
  { feature: 'Hands-on practical projects', kids: 'Starter', annual: 'Full library', internship: 'Industry tasks' },
  { feature: 'Selected live sessions', kids: true, annual: true, internship: true },
  { feature: 'Dedicated mentor feedback', kids: 'Guided', annual: 'Group Q&A', internship: true },
  { feature: 'Career & resume positioning', kids: false, annual: 'Core guides', internship: true },
  { feature: 'Completion certificate', kids: true, annual: true, internship: 'Verified record' },
  { feature: 'Recommended commitment', kids: 'Monthly', annual: '12 Months', internship: '6 Months' },
];

const DEFAULT_BLOGS: readonly BlogPost[] = [
  {
    id: 'b1',
    slug: 'from-fundamentals-to-practical-security-projects',
    category: 'Cyber Security',
    title: 'From Fundamentals to Practical Security Projects',
    excerpt:
      'How hands-on labs and structured practice turn cybersecurity concepts into usable skills.',
    theme: 'cobalt',
    readTime: '5 min read',
    date: 'Dec 2026',
    paragraphs: [
      'DigitalEarn’s learning philosophy connects knowledge to practical application. Learners progress from foundational concepts to structured practice, project work and professional development.',
      'In cybersecurity, memorizing terminology only gets you through the first interview question. Real confidence comes from setting up isolated lab networks, enumerating services, validating vulnerabilities responsibly, and documenting clear remediation steps.',
      'Each completed lab becomes a concrete artifact you can talk through with hiring managers — showing how you think, investigate, and communicate risk.',
    ],
    focusPoints: [
      'Understand the fundamentals',
      'Practice with realistic tasks',
      'Build project evidence',
      'Document the outcome',
      'Connect learning to career goals',
    ],
  },
  {
    id: 'b2',
    slug: 'build-a-professional-profile',
    category: 'Career Development',
    title: 'Build a Professional Profile That Shows What You Can Do',
    excerpt:
      'Projects, resume positioning, LinkedIn and strategic applications that connect learning to opportunity.',
    theme: 'teal',
    readTime: '6 min read',
    date: 'Dec 2026',
    paragraphs: [
      'A strong technical profile does more than list course titles. It tells a concise story of the problems you have practiced solving and the measurable outcomes you delivered.',
      'Align your resume bullets with role descriptions, keep your LinkedIn headline specific to your target domain, and link directly to clean project write-ups and repositories.',
      'Consistent, evidence-backed positioning helps recruiters quickly recognize your readiness for internships and entry-level roles.',
    ],
    focusPoints: [
      'Highlight concrete project outcomes',
      'Keep your resume ATS-friendly',
      'Optimize LinkedIn headlines & skills',
      'Track applications systematically',
      'Rehearse crisp project walkthroughs',
    ],
  },
  {
    id: 'b3',
    slug: 'project-based-learning-ai-data',
    category: 'AI & Data',
    title: 'Why Project-Based Learning Matters in AI & Data',
    excerpt:
      'Moving from tutorials to datasets, experiments and portfolio-ready outcomes.',
    theme: 'amber',
    readTime: '5 min read',
    date: 'Nov 2026',
    paragraphs: [
      'Watching tutorials feels productive, yet real data science and AI fluency starts when you encounter messy data, ambiguous questions, and imperfect model metrics.',
      'Working through end-to-end projects teaches feature cleaning, baseline benchmarking, visualization storytelling, and honest evaluation of trade-offs.',
      'By documenting your experiments clearly, you create a portfolio that demonstrates practical judgment rather than copy-pasted code.',
    ],
    focusPoints: [
      'Start with messy, realistic datasets',
      'Establish simple baselines first',
      'Communicate findings visually',
      'Document failed experiments & fixes',
      'Connect insights to business impact',
    ],
  },
  {
    id: 'b4',
    slug: 'beginners-roadmap-to-cloud-skills',
    category: 'Cloud',
    title: 'A Beginner’s Roadmap to Cloud Skills',
    excerpt:
      'A practical journey from cloud basics to deployment, security and real project work.',
    theme: 'cobalt',
    readTime: '7 min read',
    date: 'Nov 2026',
    paragraphs: [
      'Cloud engineering can feel overwhelming because of the sheer number of services on modern platforms. The secret is focusing on core primitives first: identity, networking, compute, and storage.',
      'Once those foundations click, deploying repeatable workloads, applying least-privilege security, and automating pipelines become natural next steps.',
      'Pair every concept with a small deployed project so you can explain architectural decisions with confidence.',
    ],
    focusPoints: [
      'Master identity & access fundamentals',
      'Build virtual networking fluency',
      'Deploy and monitor sample services',
      'Apply cloud security best practices',
      'Track cost and scaling trade-offs',
    ],
  },
];

const DEFAULT_FREE_COURSES: readonly FreeCourse[] = [
  {
    id: 'free-cyber',
    title: 'Cyber Security Basics',
    description: 'Foundations, safe practices and beginner terminology.',
    icon: 'lock',
    duration: '2.5 hrs',
    lessonsCount: 4,
    softCard: true,
    modules: [
      { id: 'fc-1', title: 'Core Security Principles (CIA Triad)', duration: '28 min' },
      { id: 'fc-2', title: 'Common Threats & Phishing Hygiene', duration: '35 min' },
      { id: 'fc-3', title: 'Networking Ports & Safe Configurations', duration: '42 min' },
      { id: 'fc-4', title: 'First Security Checklist Mini-Lab', duration: '45 min' },
    ],
  },
  {
    id: 'free-python',
    title: 'Python Starter',
    description: 'Beginner Python concepts with practical exercises.',
    icon: 'terminal',
    duration: '3 hrs',
    lessonsCount: 4,
    modules: [
      { id: 'fp-1', title: 'Variables, Types & Control Flow', duration: '40 min' },
      { id: 'fp-2', title: 'Functions & Reusable Modules', duration: '45 min' },
      { id: 'fp-3', title: 'Working with Lists & Dictionaries', duration: '45 min' },
      { id: 'fp-4', title: 'Build a CLI Data Summary Script', duration: '50 min' },
    ],
  },
  {
    id: 'free-cloud',
    title: 'Cloud Fundamentals',
    description: 'Understand cloud concepts and real-world career paths.',
    icon: 'cloud',
    duration: '2 hrs',
    lessonsCount: 4,
    modules: [
      { id: 'fcl-1', title: 'IaaS, PaaS & SaaS Explained', duration: '25 min' },
      { id: 'fcl-2', title: 'Regions, Compute & Object Storage', duration: '30 min' },
      { id: 'fcl-3', title: 'Shared Responsibility Security Model', duration: '30 min' },
      { id: 'fcl-4', title: 'Choosing a Cloud Career Track', duration: '35 min' },
    ],
  },
];

const DEFAULT_INITIAL_LMS_PROGRESS: readonly LmsCourseProgress[] = [
  {
    id: 'lms-1',
    title: 'Cyber Security Fundamentals',
    category: 'Cyber Security',
    progress: 82,
    lessons: [
      { id: 'l1-1', title: 'Networking & Linux Basics', completed: true },
      { id: 'l1-2', title: 'Threat Enumeration Lab', completed: true },
      { id: 'l1-3', title: 'Final Vulnerability Report', completed: false },
    ],
  },
  {
    id: 'lms-2',
    title: 'Python for Data Analysis',
    category: 'Data Science',
    progress: 61,
    lessons: [
      { id: 'l2-1', title: 'DataFrames & Cleaning', completed: true },
      { id: 'l2-2', title: 'Exploratory Charts', completed: true },
      { id: 'l2-3', title: 'Sales Insights Notebook', completed: false },
    ],
  },
  {
    id: 'lms-3',
    title: 'AWS Cloud Foundations',
    category: 'Cloud Computing',
    progress: 44,
    lessons: [
      { id: 'l3-1', title: 'IAM Policies & Roles', completed: true },
      { id: 'l3-2', title: 'VPC Subnets Setup', completed: false },
      { id: 'l3-3', title: 'Static Site & CDN Lab', completed: false },
    ],
  },
  {
    id: 'lms-4',
    title: 'AI / ML Foundations',
    category: 'AI / ML',
    progress: 27,
    lessons: [
      { id: 'l4-1', title: 'Dataset Preparation', completed: true },
      { id: 'l4-2', title: 'Model Training Basics', completed: false },
      { id: 'l4-3', title: 'Evaluation Metrics', completed: false },
    ],
  },
];

const DEFAULT_TESTIMONIALS: readonly Testimonial[] = [
  {
    id: 't1',
    initials: 'QW',
    name: 'Quinton W.',
    role: 'Cybersecurity • Internship Success Story',
    quote: '“Hands-on security labs gave me real, job-ready confidence.”',
    highlight: 'Completed 6 practical assessment projects',
  },
  {
    id: 't2',
    initials: 'AR',
    name: 'Ananya R.',
    role: 'Data Science • Annual Pack Learner',
    quote:
      '“Building real dashboards instead of just watching lectures completely changed how I talk about my skills in interviews.”',
    highlight: 'Built a portfolio of 4 analytics projects',
  },
  {
    id: 't3',
    initials: 'DM',
    name: 'Daniel M.',
    role: 'Cloud Computing • Career Track',
    quote:
      '“The structured roadmap and mentor feedback helped me turn cloud theory into practical deployments I could actually demo.”',
    highlight: 'Deployed multi-tier lab environments',
  },
];

const DEFAULT_PROJECT_STORIES: readonly ProjectStory[] = [
  {
    title: 'Vulnerability Assessment',
    domain: 'Cyber Security',
    icon: 'shield',
    summary: 'Scoped network scan, risk ranking & remediation brief',
  },
  {
    title: 'Data Analysis Dashboard',
    domain: 'Data Science',
    icon: 'chart',
    summary: 'Interactive KPI trends & cohort insights workbook',
  },
  {
    title: 'Cloud Deployment Project',
    domain: 'Cloud Computing',
    icon: 'cloud',
    summary: 'Secure multi-tier cloud environment with IAM controls',
  },
  {
    title: 'Python Analytics Project',
    domain: 'Data Science',
    icon: 'terminal',
    summary: 'Automated ETL pipeline & visual summary report',
  },
];

const DEFAULT_GALLERY_ITEMS: readonly GalleryItem[] = [
  {
    image: '/images/tile-students.jpg',
    label: 'Students Learning',
    alt: 'University students learning programming and cybersecurity together on laptops',
  },
  {
    image: '/images/tile-internship.jpg',
    label: 'Internship Collaboration',
    alt: 'Tech interns and a mentor collaborating around a dashboard monitor',
  },
  {
    image: '/images/tile-career.jpg',
    label: 'Career Development',
    alt: 'Young software professional reviewing their portfolio and preparing for interviews',
  },
  {
    image: '/images/tile-future.jpg',
    label: 'Future-Ready Learning',
    alt: 'Learners in a modern workshop exploring cloud computing and data science concepts',
  },
];

const DEFAULT_INTERNSHIP_DOMAINS: readonly {
  title: string;
  icon: IconName;
  description: string;
}[] = [
  {
    title: 'Cyber Security',
    icon: 'shield',
    description: 'Practical assignments, project work, guidance and portfolio development.',
  },
  {
    title: 'Cloud Computing',
    icon: 'cloud',
    description: 'Practical assignments, project work, guidance and portfolio development.',
  },
  {
    title: 'Data Analytics',
    icon: 'chart',
    description: 'Practical assignments, project work, guidance and portfolio development.',
  },
  {
    title: 'AI / Machine Learning',
    icon: 'cpu',
    description: 'Practical assignments, project work, guidance and portfolio development.',
  },
  {
    title: 'Software / Technology',
    icon: 'code',
    description: 'Practical assignments, project work, guidance and portfolio development.',
  },
  {
    title: 'Digital Marketing',
    icon: 'megaphone',
    description: 'Practical assignments, project work, guidance and portfolio development.',
  },
  {
    title: 'GRC (Governance, Risk & Compliance)',
    icon: 'lock',
    description:
      'Practice risk assessments, compliance reviews, policy documentation and audit evidence.',
  },
];

const DEFAULT_INTERNSHIP_STEPS: readonly { number: number; title: string; description: string }[] = [
  {
    number: 1,
    title: 'Practical Assignments',
    description: 'Structured work designed to develop practical capability and professional confidence.',
  },
  {
    number: 2,
    title: 'Real-World Projects',
    description: 'Structured work designed to develop practical capability and professional confidence.',
  },
  {
    number: 3,
    title: 'Expert Guidance',
    description: 'Structured work designed to develop practical capability and professional confidence.',
  },
  {
    number: 4,
    title: 'Professional Development',
    description: 'Structured work designed to develop practical capability and professional confidence.',
  },
  {
    number: 5,
    title: 'Certification',
    description: 'Program outcomes that help learners document and communicate their experience.',
  },
  {
    number: 6,
    title: 'Professional Recognition',
    description: 'Program outcomes that help learners document and communicate their experience.',
  },
  {
    number: 7,
    title: 'Project Portfolio',
    description: 'Program outcomes that help learners document and communicate their experience.',
  },
  {
    number: 8,
    title: 'Mentorship',
    description: 'Program outcomes that help learners document and communicate their experience.',
  },
];

const DEFAULT_CAREER_SERVICES: readonly { title: string; icon: IconName; description: string }[] = [
  {
    title: 'Resume Optimization',
    icon: 'file',
    description: 'Create an ATS-friendly resume aligned with target roles.',
  },
  {
    title: 'LinkedIn Optimization',
    icon: 'linkedin',
    description: 'Showcase skills, projects, certifications and experience.',
  },
  {
    title: 'Job Application Support',
    icon: 'briefcase',
    description: 'Improve application strategy and stay organized.',
  },
  {
    title: 'Career Guidance',
    icon: 'compass',
    description: 'Understand suitable paths based on skills and goals.',
  },
  {
    title: 'Interview Readiness',
    icon: 'users',
    description: 'Prepare stories and talking points around practical work.',
  },
  {
    title: 'Professional Presence',
    icon: 'award',
    description: 'Build confidence through clear, evidence-based positioning.',
  },
];

const DEFAULT_ABOUT_PROCESS: readonly { number: number; title: string; description: string }[] = [
  {
    number: 1,
    title: 'Discover',
    description: 'Identify goals, select the path, build knowledge and apply it through structured practice.',
  },
  {
    number: 2,
    title: 'Choose',
    description: 'Identify goals, select the path, build knowledge and apply it through structured practice.',
  },
  {
    number: 3,
    title: 'Learn',
    description: 'Identify goals, select the path, build knowledge and apply it through structured practice.',
  },
  {
    number: 4,
    title: 'Practice',
    description: 'Identify goals, select the path, build knowledge and apply it through structured practice.',
  },
  {
    number: 5,
    title: 'Build',
    description: 'Create evidence, improve professional presence and keep progressing through guided opportunities.',
  },
  {
    number: 6,
    title: 'Develop',
    description: 'Create evidence, improve professional presence and keep progressing through guided opportunities.',
  },
  {
    number: 7,
    title: 'Grow',
    description: 'Create evidence, improve professional presence and keep progressing through guided opportunities.',
  },
  {
    number: 8,
    title: 'Continue',
    description: 'Create evidence, improve professional presence and keep progressing through guided opportunities.',
  },
];

export const SITE_CONTENT_DEFAULTS = {
  NAV_ITEMS: DEFAULT_NAV_ITEMS,
  TRUST_DOMAINS: DEFAULT_TRUST_DOMAINS,
  IMPACT_STATS: DEFAULT_IMPACT_STATS,
  COURSES: DEFAULT_COURSES,
  SUBSCRIPTION_PROGRAMS: DEFAULT_SUBSCRIPTION_PROGRAMS,
  PROGRAM_STEPS: DEFAULT_PROGRAM_STEPS,
  PROGRAM_FAQS: DEFAULT_PROGRAM_FAQS,
  COMPARISON_ROWS: DEFAULT_COMPARISON_ROWS,
  BLOGS: DEFAULT_BLOGS,
  FREE_COURSES: DEFAULT_FREE_COURSES,
  INITIAL_LMS_PROGRESS: DEFAULT_INITIAL_LMS_PROGRESS,
  TESTIMONIALS: DEFAULT_TESTIMONIALS,
  PROJECT_STORIES: DEFAULT_PROJECT_STORIES,
  GALLERY_ITEMS: DEFAULT_GALLERY_ITEMS,
  INTERNSHIP_DOMAINS: DEFAULT_INTERNSHIP_DOMAINS,
  INTERNSHIP_STEPS: DEFAULT_INTERNSHIP_STEPS,
  CAREER_SERVICES: DEFAULT_CAREER_SERVICES,
  ABOUT_PROCESS: DEFAULT_ABOUT_PROCESS,
};

export const SITE_CONTENT = loadStoredSiteContent(SITE_CONTENT_DEFAULTS);

export const NAV_ITEMS = SITE_CONTENT.NAV_ITEMS;
export const TRUST_DOMAINS = SITE_CONTENT.TRUST_DOMAINS;
export const IMPACT_STATS = SITE_CONTENT.IMPACT_STATS;
export const COURSES = SITE_CONTENT.COURSES;
export const SUBSCRIPTION_PROGRAMS = SITE_CONTENT.SUBSCRIPTION_PROGRAMS;
export const PROGRAM_STEPS = SITE_CONTENT.PROGRAM_STEPS;
export const PROGRAM_FAQS = SITE_CONTENT.PROGRAM_FAQS;
export const COMPARISON_ROWS = SITE_CONTENT.COMPARISON_ROWS;
export const BLOGS = SITE_CONTENT.BLOGS;
export const FREE_COURSES = SITE_CONTENT.FREE_COURSES;
export const INITIAL_LMS_PROGRESS = SITE_CONTENT.INITIAL_LMS_PROGRESS;
export const TESTIMONIALS = SITE_CONTENT.TESTIMONIALS;
export const PROJECT_STORIES = SITE_CONTENT.PROJECT_STORIES;
export const GALLERY_ITEMS = SITE_CONTENT.GALLERY_ITEMS;
export const INTERNSHIP_DOMAINS = SITE_CONTENT.INTERNSHIP_DOMAINS;
export const INTERNSHIP_STEPS = SITE_CONTENT.INTERNSHIP_STEPS;
export const CAREER_SERVICES = SITE_CONTENT.CAREER_SERVICES;
export const ABOUT_PROCESS = SITE_CONTENT.ABOUT_PROCESS;
