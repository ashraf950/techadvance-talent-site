import {
    Brain, Sparkles, Cloud, Code2, Building2, ShieldCheck, Globe2, Compass,
    UserPlus, BadgeCheck, UsersRound, Building, Coffee, Server, Database, Smartphone,
    TestTube2, LineChart, Network,
} from 'lucide-react';

export const EMAIL = 'tags@techadvanceglobalsolutions.com';
export const LINKEDIN = 'https://www.linkedin.com/company/tech-advance-global-solutions';
export const FORM_ENDPOINT = 'https://formspree.io/f/xovozqky';

export const nav = [
    { name: 'Hire Talent', path: '/hire-talent' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Careers', path: '/careers' },
];

/* ---------- Talent ---------- */

export const hiringModels = [
    {
        id: 'contract', icon: UserPlus, title: 'Contract staffing', tagline: 'Specialists who plug straight into your team.',
        desc: 'Add pre-screened engineers on a contract basis to cover peaks, skills gaps or new initiatives — and scale up or down as your priorities change.',
        points: ['Flexible duration', 'Fast ramp-up', 'Works in your tools & rituals', 'Replacement support'],
        best: 'Short-term needs, skills gaps, project peaks',
    },
    {
        id: 'permanent', icon: BadgeCheck, title: 'Permanent recruitment', tagline: 'The right long-term hire, shortlisted for you.',
        desc: 'We run the search end-to-end — sourcing, technical screening and culture-fit interviews — so you only spend time on candidates worth meeting.',
        points: ['Role scoping with you', 'Technical assessment', 'Curated shortlist', 'Offer & onboarding support'],
        best: 'Core roles, leadership & niche skills',
    },
    {
        id: 'teams', icon: UsersRound, title: 'Dedicated project teams', tagline: 'A complete squad, accountable for delivery.',
        desc: 'A cross-functional team — engineers, QA, business analyst and a lead — assembled around your goals and working in agile sprints with you.',
        points: ['Cross-functional squad', 'Agile delivery', 'Single point of contact', 'Transparent reporting'],
        best: 'New products, modernisation, defined projects',
    },
    {
        id: 'centre', icon: Building, title: 'Dedicated delivery centre', tagline: 'Your own engineering hub in India.',
        desc: 'We set up, staff and run a delivery centre that works to your standards and culture — with our Brussels office keeping collaboration with European teams close.',
        points: ['Setup & hiring', 'Operations, HR & compliance', 'Scales with you', 'Option to transfer in-house'],
        best: 'Long-term capacity at scale',
    },
];

export const roleGroups = [
    { icon: Coffee, title: 'Java & Full Stack', skills: ['Java', 'Spring Boot', 'Microservices', 'React', 'Angular'] },
    { icon: Server, title: 'Mainframe & Legacy', skills: ['COBOL', 'JCL', 'DB2', 'CICS', 'Modernisation'] },
    { icon: Brain, title: 'AI & Machine Learning', skills: ['Python', 'ML models', 'LLMs / GenAI', 'MLOps', 'NLP'] },
    { icon: Database, title: 'Data Engineering', skills: ['Spark', 'SQL', 'ETL pipelines', 'Data warehouses', 'BI'] },
    { icon: Cloud, title: 'Cloud & DevOps', skills: ['AWS', 'Azure', 'Kubernetes', 'Terraform', 'CI/CD'] },
    { icon: Smartphone, title: 'Web & Mobile', skills: ['React Native', 'Flutter', 'iOS', 'Android', 'Node.js'] },
    { icon: TestTube2, title: 'Quality Engineering', skills: ['Test automation', 'Selenium', 'Performance', 'API testing'] },
    { icon: LineChart, title: 'Business Analysis', skills: ['Payments', 'Banking', 'Requirements', 'Agile / Scrum'] },
    { icon: Network, title: 'Architecture', skills: ['Solution design', 'Cloud architecture', 'Integration', 'Security'] },
];

export const hiringSteps = [
    { k: 'Understand', d: 'We scope the role with you — skills, seniority, team fit, timeline and budget.' },
    { k: 'Source', d: 'We search our network and the market across India for people who match.' },
    { k: 'Screen', d: 'Technical assessment and structured interviews filter for skill and attitude.' },
    { k: 'Shortlist', d: 'You receive a focused shortlist with clear profiles — and interview only the best.' },
    { k: 'Onboard', d: 'We handle offers, paperwork and onboarding, and stay close as they ramp up.' },
];

export const comparison = [
    ['Time spent screening', 'Your team reviews every CV', 'You meet a curated shortlist'],
    ['Technical vetting', 'Varies by interviewer', 'Structured, role-specific assessment'],
    ['Scaling up or down', 'Slow and costly', 'Flexible models that change with you'],
    ['Reach', 'Local market only', 'Indian talent, working with European teams'],
    ['After the hire', 'You are on your own', 'Ongoing support and replacement help'],
];

export const faqs = [
    { q: 'What kinds of roles do you hire for?', a: 'Mainly technology roles — Java and full-stack engineers, mainframe/COBOL specialists, data and AI engineers, cloud and DevOps engineers, QA, business analysts and architects — from early-career to senior and leadership levels.' },
    { q: 'Can your engineers work with teams in Europe?', a: 'Yes. Our engineers are based in India and regularly work alongside European teams. Our Brussels office helps coordinate engagements and keep collaboration close.' },
    { q: 'Which hiring model should I choose?', a: 'Contract staffing suits short-term needs and skills gaps; permanent recruitment suits core long-term roles; project teams suit defined deliverables; a dedicated delivery centre suits long-term capacity at scale. We will recommend one after a short call.' },
    { q: 'Do you also deliver projects, not just people?', a: 'Yes. Alongside talent, we deliver AI & data, cloud & DevOps, product engineering, enterprise modernisation and cybersecurity projects end-to-end.' },
    { q: 'How do I get started?', a: 'Send us a brief through the Hire Talent form or email us. We will set up a short call to understand the role and agree next steps.' },
];

/* ---------- Services ---------- */

export const services = [
    { slug: 'ai-data', icon: Brain, title: 'AI & Data', desc: 'Machine-learning models, data platforms and analytics that turn information into decisions.', points: ['Predictive models', 'Data pipelines', 'Analytics & BI', 'MLOps'] },
    { slug: 'generative-ai', icon: Sparkles, title: 'Generative AI & Automation', desc: 'Copilots, AI agents and intelligent automation embedded in real workflows — with guardrails.', points: ['LLM apps & RAG', 'AI agents', 'RPA', 'Document intelligence'] },
    { slug: 'cloud', icon: Cloud, title: 'Cloud & DevOps', desc: 'Resilient, cost-aware platforms on AWS, Azure and GCP with automated delivery pipelines.', points: ['Migration', 'Kubernetes', 'CI/CD & IaC', 'Observability'] },
    { slug: 'engineering', icon: Code2, title: 'Product Engineering', desc: 'Web, mobile and custom software built by agile squads, from idea to launch and beyond.', points: ['Web & mobile apps', 'APIs', 'Ecommerce', 'UX & QA'] },
    { slug: 'modernisation', icon: Building2, title: 'Enterprise Modernisation', desc: 'Careful evolution of core systems — mainframe and COBOL to modern Java and cloud.', points: ['Mainframe & COBOL', 'Java re-platforming', 'Payments', 'Core banking'] },
    { slug: 'security', icon: ShieldCheck, title: 'Cybersecurity & Compliance', desc: 'Security designed into every layer, AI-assisted threat detection and GDPR-aware practices.', points: ['Secure architecture', 'DevSecOps', 'Threat detection', 'Compliance'] },
    { slug: 'consulting', icon: Compass, title: 'IT Consulting & Strategy', desc: 'Roadmaps that connect technology choices to business outcomes, and support through delivery.', points: ['Tech & AI strategy', 'Architecture', 'Agile transformation', 'Process digitisation'] },
    { slug: 'global-delivery', icon: Globe2, title: 'Global Delivery', desc: 'India-based engineering capacity with European coordination from our Brussels office.', points: ['Offshore delivery', 'Delivery centres', 'Follow-the-sun', 'EU coordination'] },
];

export const skillsTicker = ['Java', 'Spring Boot', 'React', 'Angular', 'Node.js', 'Python', 'COBOL', 'DB2', 'AWS', 'Azure', 'GCP', 'Kubernetes', 'Terraform', 'Spark', 'Power BI', 'LLMs', 'Flutter', 'Selenium', 'Kafka', 'PostgreSQL'];

export const jobs = [
    { title: 'Java Full Stack Developer', exp: '5–10 years', type: 'Full Time', location: 'Noida', team: 'Engineering' },
    { title: 'Mainframe COBOL Developers', exp: '5–10 years', type: 'Full Time', location: 'Noida', team: 'Engineering' },
    { title: 'Technical Architect', exp: '10–12 years', type: 'Full Time', location: 'Noida', team: 'Architecture' },
    { title: 'Business Analyst (Payments)', exp: '10–12 years', type: 'Full Time', location: 'Noida', team: 'Consulting' },
    { title: 'Management Trainees', exp: 'Fresher – 2 years', type: 'Full Time', location: 'Noida', team: 'Early careers' },
];

export const offices = [
    { code: 'IN', city: 'Noida', country: 'India', role: 'Headquarters · Talent & Delivery', company: 'Techadvance Global Solutions Pvt Ltd', address: ['UTC, Plot No. B-35, IC-914, Tower A, Block D', 'Sector 132, Noida – 201301', 'Gautam Buddha Nagar, Uttar Pradesh, India'] },
    { code: 'BE', city: 'Brussels', country: 'Belgium', role: 'European Office · Client Partnerships', company: 'Techadvance Global Solutions SRL', address: ['Rue Léopold Lenders 6/89', '1210 Saint-Josse-ten-Noode', 'Brussels, Belgium'] },
];

