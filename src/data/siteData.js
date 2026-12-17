export const WHATSAPP_NUMBER = '917522957617';
export const WHATSAPP_DISPLAY = '+91 7522957617';
export const BUSINESS_EMAIL = 'contact.sstechvision@gmail.com';
export const SOCIAL_LINKS = {
  github: 'https://github.com/SsTechVision/profile-',
  linkedin: 'https://www.linkedin.com/in/ss-tech-vision-343b80456',
  instagram: 'https://www.instagram.com/ss.techvision/',
};
export const WHATSAPP_MESSAGE =
  'Hello SS TechVision, I am interested in your services. Please share more details.';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export const SERVICES = [
  {
    id: 'website-development',
    title: 'Website Development',
    icon: 'Globe',
    shortDesc:
      'Fast, SEO-ready, mobile-responsive business websites crafted to convert visitors into leads.',
    benefits: [
      'Responsive on mobile, tablet & desktop',
      'Clean SEO structure & fast page load',
      'Lead-focused layout with WhatsApp CTA',
    ],
    techStack: ['React.js', 'Tailwind CSS', 'Vite', 'HTML5/CSS3'],
    cta: 'Start Your Website',
  },
  {
    id: 'web-application-development',
    title: 'Web Application Development',
    icon: 'LayoutDashboard',
    shortDesc:
      'Scalable, interactive web apps, dashboards, and SaaS portals tailored to your workflows.',
    benefits: [
      'Role-based access & secure authentication',
      'Real-time data & clean state management',
      'Modular, maintainable architecture',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MySQL'],
    cta: 'Build a Web App',
  },
  {
    id: 'mobile-application-development',
    title: 'Mobile Application Development',
    icon: 'Smartphone',
    shortDesc:
      'Cross-platform Android and iOS mobile apps with smooth UI and reliable backend sync.',
    benefits: [
      'Single codebase for Android & iOS',
      'Offline-friendly & push notifications',
      'App Store & Play Store deployment guidance',
    ],
    techStack: ['React Native', 'REST APIs', 'Firebase', 'Node.js'],
    cta: 'Discuss Mobile App',
  },
  {
    id: 'ecommerce-development',
    title: 'E-Commerce Website Development',
    icon: 'ShoppingCart',
    shortDesc:
      'Complete online stores with product catalogs, cart, checkout, and payment gateway integration.',
    benefits: [
      'Easy product & inventory management',
      'Secure payment gateway integration',
      'Order tracking & customer notifications',
    ],
    techStack: ['React.js', 'Node.js', 'MySQL', 'Razorpay / Stripe'],
    cta: 'Launch Your Store',
  },
  {
    id: 'custom-software-development',
    title: 'Custom Software Development',
    icon: 'Code2',
    shortDesc:
      'Bespoke software solutions built around your exact business rules, automation, and reporting needs.',
    benefits: [
      'Eliminates manual repetitive work',
      'Built to scale with your team',
      'Full ownership of your custom workflow',
    ],
    techStack: ['JavaScript', 'Node.js', 'Express.js', 'MySQL'],
    cta: 'Request Custom Software',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    icon: 'Palette',
    shortDesc:
      'Modern, intuitive user interfaces and prototypes designed for clarity, trust, and high conversion.',
    benefits: [
      'User-centered wireframes & flows',
      'Consistent design system & typography',
      'Accessible contrast & mobile-first layouts',
    ],
    techStack: ['Figma', 'Tailwind CSS', 'Design Systems', 'Prototyping'],
    cta: 'Design My Product',
  },
  {
    id: 'api-integration',
    title: 'API Integration',
    icon: 'Plug',
    shortDesc:
      'Seamless integration of payment gateways, WhatsApp, SMS, CRM, and third-party REST APIs.',
    benefits: [
      'Reliable error handling & retries',
      'Secure token & webhook verification',
      'Clean documentation & testing',
    ],
    techStack: ['REST APIs', 'Axios', 'Node.js', 'Webhooks'],
    cta: 'Integrate APIs',
  },
  {
    id: 'database-development',
    title: 'Database Development',
    icon: 'Database',
    shortDesc:
      'Structured, normalized, and high-performance database schemas with backup and query optimization.',
    benefits: [
      'Normalized relational data modeling',
      'Indexed queries for fast responses',
      'Data integrity & backup planning',
    ],
    techStack: ['MySQL', 'SQL', 'Indexing', 'Data Modeling'],
    cta: 'Architect Database',
  },
  {
    id: 'website-maintenance',
    title: 'Website Maintenance & Support',
    icon: 'Wrench',
    shortDesc:
      'Ongoing updates, security checks, bug fixes, and performance monitoring to keep your site healthy.',
    benefits: [
      'Regular backups & uptime checks',
      'Content updates & feature tweaks',
      'Priority WhatsApp & phone support',
    ],
    techStack: ['Git', 'CI/CD', 'Performance Audits', 'Monitoring'],
    cta: 'Get Support Plan',
  },
  {
    id: 'digital-solutions',
    title: 'Digital Solutions',
    icon: 'Sparkles',
    shortDesc:
      'End-to-end digital transformation consulting, domain/hosting setup, and lead-generation funnels.',
    benefits: [
      'Domain, SSL & hosting guidance',
      'Google-friendly technical setup',
      'Conversion-focused digital strategy',
    ],
    techStack: ['SEO Basics', 'Analytics', 'Cloud Hosting', 'WhatsApp Funnels'],
    cta: 'Explore Digital Solutions',
  },
];

export const PACKAGES = [
  {
    id: 'starter',
    badge: 'Launch Offer',
    name: 'Starter Website',
    priceLabel: 'Starting at ₹500',
    subtitle: 'Ideal for local businesses, freelancers & quick online presence',
    features: [
      'Clean single-page or starter layout',
      'Mobile-responsive design',
      'Direct WhatsApp & call integration',
      'Basic contact / inquiry section',
      'Fast loading & SEO-ready tags',
    ],
    disclaimer:
      'Starting price for a basic package. Domain, hosting, extra pages, or custom features are quoted separately.',
    cta: 'Claim ₹500 Starter',
    highlighted: false,
  },
  {
    id: 'growth',
    badge: 'Most Popular',
    name: 'Business Growth Site',
    priceLabel: 'Custom Quote',
    subtitle: 'Built for growing companies needing multi-page conversion funnels',
    features: [
      'Multi-page architecture (Home, About, Services, Contact)',
      'Custom UI/UX tailored to your brand',
      'Lead capture forms with validation',
      'Technical SEO & performance optimization',
      'Interactive portfolio / gallery & FAQs',
    ],
    disclaimer: 'Tailored pricing based on page count, integrations, and content scope.',
    cta: 'Request Growth Quote',
    highlighted: true,
  },
  {
    id: 'custom-software',
    badge: 'Full-Stack',
    name: 'Web App / E-Commerce',
    priceLabel: 'Custom Quote',
    subtitle: 'For startups and enterprises requiring dynamic backends & APIs',
    features: [
      'React.js frontend + Node.js / Express APIs',
      'MySQL database design & admin dashboard',
      'Payment gateway & third-party APIs',
      'Authentication & role-based permissions',
      'Deployment & ongoing support options',
    ],
    disclaimer: 'Scoped via milestone plan after a free technical consultation.',
    cta: 'Discuss Custom Build',
    highlighted: false,
  },
];

export const INDUSTRIES = [
  {
    name: 'Startups & SaaS Founders',
    desc: 'MVPs, landing pages, and scalable dashboards engineered to launch fast.',
    icon: 'Rocket',
  },
  {
    name: 'Local Shops & Clinics',
    desc: 'Digital storefronts, appointment inquiry pages, and instant WhatsApp leads.',
    icon: 'Store',
  },
  {
    name: 'E-Commerce & Retail',
    desc: 'Product catalogs, carts, inventory tools, and smooth online checkout.',
    icon: 'ShoppingBag',
  },
  {
    name: 'Education & Coaching',
    desc: 'Course showcases, student inquiry portals, and clean content hubs.',
    icon: 'GraduationCap',
  },
  {
    name: 'Consultants & Agencies',
    desc: 'High-trust portfolio websites that convert visitors into booked calls.',
    icon: 'Briefcase',
  },
  {
    name: 'Operations & Logistics',
    desc: 'Custom internal software, billing workflows, and MySQL reporting tools.',
    icon: 'Building2',
  },
];

export const FAQS = [
  {
    q: 'What is included in the ₹500 starting website package?',
    a: '₹500 is our starting price for a basic starter website package designed to get your business online quickly with a mobile-responsive layout and WhatsApp/contact integration. Final pricing depends on the number of pages, custom features, domain, hosting, and specific project requirements.',
  },
  {
    q: 'Do you also provide a Free Website or Technical Audit?',
    a: 'Yes! Inspired by agency best practices, you can request a Free Website & Tech Audit for your existing site. We review mobile responsiveness, loading speed, UI clarity, and basic SEO structure and share practical recommendations.',
  },
  {
    q: 'How long does it take to build a website or web application?',
    a: 'A starter business website typically takes a few days once content and requirements are finalized. Multi-page sites usually take 1–2 weeks, while custom web apps, e-commerce platforms, or software systems are planned with clear weekly milestones.',
  },
  {
    q: 'Do you work with clients outside India?',
    a: 'Yes. SS TechVision serves startups, entrepreneurs, and established businesses both across India and internationally with transparent communication via WhatsApp, calls, and scheduled video reviews.',
  },
  {
    q: 'What happens after my website goes live?',
    a: 'We offer dedicated Website Maintenance and Support plans covering updates, backups, bug fixes, and feature enhancements so your digital presence stays fast and secure.',
  },
];

export const ESTIMATOR_TYPES = [
  { id: 'starter', label: 'Starter Business Website', baseDays: '3–5 Days', tierHint: 'Starts at ₹500 (basic package)' },
  { id: 'business', label: 'Multi-Page Company Website', baseDays: '7–14 Days', tierHint: 'Custom Quotation' },
  { id: 'ecommerce', label: 'E-Commerce Storefront', baseDays: '2–4 Weeks', tierHint: 'Custom Quotation' },
  { id: 'webapp', label: 'Custom Web App / Software', baseDays: '3–6 Weeks', tierHint: 'Milestone-Based Quote' },
];

export const ESTIMATOR_FEATURES = [
  { id: 'whatsapp', label: 'WhatsApp Lead Funnel' },
  { id: 'seo', label: 'Technical SEO Setup' },
  { id: 'admin', label: 'Admin Dashboard' },
  { id: 'payments', label: 'Payment Gateway (Razorpay/Stripe)' },
  { id: 'database', label: 'MySQL Database & REST API' },
  { id: 'uiux', label: 'Custom Figma UI/UX Prototype' },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Understand Requirements',
    description:
      'We listen to your business goals, target audience, and feature needs to define a clear scope.',
  },
  {
    step: '02',
    title: 'Plan and Design',
    description:
      'We structure the architecture, user flows, and modern UI/UX layouts before writing code.',
  },
  {
    step: '03',
    title: 'Development',
    description:
      'Clean, modular frontend and backend engineering using modern frameworks and best practices.',
  },
  {
    step: '04',
    title: 'Testing',
    description:
      'Rigorous responsiveness, cross-browser, form validation, and performance testing.',
  },
  {
    step: '05',
    title: 'Deployment',
    description:
      'Smooth launch with domain, SSL, and production optimization so your site is live and fast.',
  },
  {
    step: '06',
    title: 'Maintenance & Support',
    description:
      'Continuous updates, monitoring, and reliable post-launch support as your business grows.',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Affordable Solutions',
    description:
      'Transparent pricing with business websites starting at just ₹500 for basic packages.',
    icon: 'BadgeIndianRupee',
  },
  {
    title: 'Modern Technology',
    description:
      'Built with React.js, Vite, Tailwind CSS, Node.js, and MySQL for speed and reliability.',
    icon: 'Cpu',
  },
  {
    title: 'Responsive Design',
    description:
      'Every layout adapts seamlessly across smartphones, tablets, laptops, and large screens.',
    icon: 'MonitorSmartphone',
  },
  {
    title: 'Transparent Communication',
    description:
      'Clear timelines, honest estimates, and direct updates via WhatsApp and phone.',
    icon: 'MessageSquareCheck',
  },
  {
    title: 'Quality-Focused Development',
    description:
      'Clean, reusable codebases designed for maintainability, accessibility, and SEO.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Reliable Support',
    description:
      'Dedicated post-launch assistance so you are never left alone after deployment.',
    icon: 'Headphones',
  },
];

export const PORTFOLIO_ITEMS = [
  {
    id: 'demo-saas-dashboard',
    title: 'FinTrack Analytics Portal',
    category: 'Web App',
    isDemo: true,
    description:
      'Demonstration concept of a modern SaaS financial & operations dashboard featuring role-based views, interactive KPI cards, and REST API integration.',
    tech: ['React.js', 'Tailwind CSS', 'Node.js', 'MySQL'],
    accent: 'from-[#0D9488] to-[#0284C7]',
    demoUrl: null,
    githubUrl: null,
  },
  {
    id: 'demo-ecommerce-store',
    title: 'UrbanCart E-Commerce Storefront',
    category: 'E-Commerce',
    isDemo: true,
    description:
      'Demonstration concept for a fast, mobile-first online store with category filtering, cart drawer, and checkout flow.',
    tech: ['React.js', 'Vite', 'Express.js', 'Razorpay'],
    accent: 'from-[#4F46E5] to-[#0D9488]',
    demoUrl: null,
    githubUrl: null,
  },
  {
    id: 'demo-local-business',
    title: 'MedCare Clinic & Booking Site',
    category: 'Website',
    isDemo: true,
    description:
      'Demonstration concept of a local business website with service listings, doctor profiles, and instant WhatsApp appointment booking.',
    tech: ['React.js', 'Tailwind CSS', 'WhatsApp API'],
    accent: 'from-[#0284C7] to-[#4F46E5]',
    demoUrl: null,
    githubUrl: null,
  },
  {
    id: 'demo-inventory-software',
    title: 'StockFlow Inventory Manager',
    category: 'Custom Software',
    isDemo: true,
    description:
      'Demonstration concept of a custom inventory and billing system built for small retail and wholesale businesses.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL'],
    accent: 'from-[#0F766E] to-[#4338CA]',
    demoUrl: null,
    githubUrl: null,
  },
];
