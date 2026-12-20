/**
 * SINGLE SOURCE OF TRUTH — Vishal Bondu Portfolio Data
 *
 * Both Classical Mode and Anime Mode render exclusively from this file.
 * All facts, roles, education, skills, and projects are drawn strictly
 * from Vishal Bondu's resume. Do not invent metrics, employers, or testimonials.
 *
 * Placeholders are clearly marked with TODO / placeholder comments.
 */

export const SECTION_IDS = [
  'hero',
  'about',
  'education',
  'skills',
  'projects',
  'experience',
  'certifications',
  'resume',
  'contact',
];

export const PORTFOLIO_DATA = {
  owner: {
    name: 'Vishal Bondu',
    firstName: 'Vishal',
    lastName: 'Bondu',
    displayTitle: 'VISHAL',
    tagline: 'Digital Marketing | SEO | Marketing Strategy | Business Development',
    roleShort: 'BBA Digital Marketing Student & Strategist',
    phone: '9989653561',
    phoneHref: 'tel:+919989653561',
    email: 'bonduvishal633@gmail.com',
    emailHref: 'mailto:bonduvishal633@gmail.com',
    // TODO: Replace with your live domain once deployed (e.g. 'https://vishalbondu.com')
    liveDomain: 'https://vishalbondu.netlify.app',
    portfolioPlaceholderNote: 'Portfolio link: placeholder — add live domain in src/data/portfolio.js',
    socials: [
      // TODO: Add your real LinkedIn / Instagram / X profile URLs when ready
      { label: 'LinkedIn', url: '', placeholder: 'Add LinkedIn URL' },
      { label: 'Email', url: 'mailto:bonduvishal633@gmail.com', placeholder: '' },
    ],
  },

  summary: {
    headline: 'Customer-first marketing strategy grounded in real search and market research.',
    text: "BBA Digital Marketing student with practical experience in SEO, keyword research, competitor analysis, customer research and client interaction. Experienced in using SEMrush for keyword research and supporting content strategies. Contributed to GymPilot's marketing activities through customer insights, prospective client interactions and product positioning. Interested in digital advertising, customer acquisition and business growth.",
    interests: ['Digital Advertising', 'Customer Acquisition', 'Business Growth'],
  },

  education: [
    {
      id: 'aditya-university',
      institution: 'Aditya University',
      period: '2024–2027',
      degree: 'Bachelor of Business Administration (BBA), Digital Marketing',
      status: 'Pursuing',
      notes: 'Focused on digital marketing frameworks, consumer behaviour, business development, and applied market research.',
    },
    {
      id: 'aditya-junior-college',
      institution: 'Aditya Junior College',
      period: '2021–2024',
      degree: 'Intermediate',
      status: 'Completed',
      notes: 'Foundational academic preparation in commerce and analytical reasoning.',
    },
    {
      id: 'sri-swamy-vivekananda',
      institution: 'Sri Swamy Vivekananda School',
      period: '2020',
      degree: 'Secondary School Certificate (SSC)',
      status: 'Completed',
      notes: 'Secondary education foundation.',
    },
  ],

  skills: [
    {
      id: 'digital-marketing',
      category: 'Digital Marketing',
      code: 'DM-01',
      items: [
        'SEO',
        'Keyword Research',
        'Competitor Analysis',
        'Content Marketing',
        'Social Media Marketing',
        'Affiliate Marketing',
      ],
    },
    {
      id: 'business-strategy',
      category: 'Business & Strategy',
      code: 'BS-02',
      items: [
        'Customer Research',
        'Client Interaction',
        'Target Audience Research',
        'Product Positioning',
        'Marketing Strategy',
      ],
    },
    {
      id: 'advertising',
      category: 'Advertising',
      code: 'AD-03',
      items: [
        'PPC Fundamentals',
        'Digital Advertising Concepts',
      ],
    },
    {
      id: 'tools',
      category: 'Tools',
      code: 'TL-04',
      items: [
        'SEMrush',
        'Canva',
        'MS Excel',
        'MS Word',
        'MS PowerPoint',
        'Video Editing',
      ],
    },
  ],

  projects: [
    {
      id: 'gympilot-gtm',
      code: 'MISSION-01',
      title: 'GymPilot: Go-to-Market and Customer Research',
      subtitle: 'Practical Business Project — Gym Management Platform',
      role: 'Marketing & Business Development',
      tools: ['Customer Research', 'Client Interaction', 'Target Audience Research', 'Product Positioning'],
      problem:
        'Gym owners face day-to-day operational challenges and need clear, practical solutions that address their specific management requirements.',
      approach:
        'Conducted structured customer research to uncover gym owners’ requirements, business challenges, and market opportunities, alongside direct conversations with prospective clients to understand their needs.',
      contribution:
        'Contributed to marketing strategies, target audience identification, and product positioning grounded in customer insights, while supporting product promotion by communicating the value of digital gym management.',
      learning:
        'Gained hands-on clarity on translating direct prospect feedback into sharper product positioning and customer-focused value communication.',
      isPlaceholder: false,
    },
    {
      id: 'csc-seo-research',
      code: 'MISSION-02',
      title: 'SEO Research Work — CSC India Internship',
      subtitle: 'Process Case Study — Council of Skills and Competencies (CSC India)',
      role: 'AI-Driven Digital Marketing Intern',
      tools: ['SEMrush', 'Keyword Research', 'Competitor Analysis', 'Content Planning'],
      problem:
        'Content planning and campaign strategies require evidence-based search demand insights and a clear view of competitor positioning.',
      approach:
        'Used SEMrush to perform keyword research and identify relevant search terms and content opportunities, paired with systematic competitor analysis.',
      contribution:
        'Applied keyword and competitor research insights directly to support content planning, SEO alignment, and broader digital campaign strategies.',
      learning:
        'Strengthened practical workflow skills in turning raw keyword and competitor data into actionable content and social media marketing direction.',
      isPlaceholder: false,
    },
    {
      id: 'future-project-slot',
      code: 'MISSION-03',
      title: 'Upcoming Case Study Slot',
      subtitle: 'Placeholder — Future Digital Marketing / Acquisition Project',
      role: 'Reserved Slot',
      tools: ['Placeholder'],
      problem:
        'Placeholder: Add the business or marketing challenge once the next campaign or project is completed.',
      approach:
        'Placeholder: Document the research method, channels, and tools used.',
      contribution:
        'Placeholder: Record your specific responsibilities and deliverables.',
      learning:
        'Placeholder: Summarize key takeaways and strategic insights.',
      isPlaceholder: true,
    },
  ],

  experience: [
    {
      id: 'csc-india-intern',
      type: 'Internship',
      role: 'AI-Driven Digital Marketing Intern',
      organization: 'Council of Skills and Competencies (CSC India)',
      period: 'Apr 2026 – Jun 2026',
      bullets: [
        'Gained practical exposure to SEO, content marketing, keyword research and social media marketing.',
        'Used SEMrush for keyword research to identify relevant search terms and content opportunities.',
        'Conducted competitor analysis and applied research insights to support content planning and campaign strategies.',
      ],
    },
    {
      id: 'gympilot-project',
      type: 'Practical Business Project',
      role: 'Marketing & Business Development',
      organization: 'GymPilot (Gym Management Platform)',
      period: 'Practical Business Project',
      bullets: [
        'Conducted customer research to understand gym owners’ requirements, business challenges and market opportunities.',
        'Interacted with prospective clients to understand their needs and communicate product features and benefits.',
        'Contributed to marketing strategies, target audience identification and product positioning based on customer insights.',
        'Supported product promotion by identifying potential customers and communicating the value of digital gym management.',
      ],
    },
  ],

  certifications: [
    {
      id: 'coursera-dm',
      title: 'Foundations of Digital Marketing and E-commerce',
      issuer: 'Coursera',
      category: 'Certification',
    },
    {
      id: 'ms-excel',
      title: 'Microsoft Excel Certification: Spreadsheets and Data Analysis',
      issuer: 'Microsoft',
      category: 'Certification',
    },
    {
      id: 'pearson-mepro',
      title: 'Pearson MePro: Employability Skills',
      issuer: 'Pearson',
      category: 'Certification',
    },
    {
      id: 'community-service',
      title: 'Community Service Volunteer: Health and Hygiene Initiative',
      issuer: 'Community Initiative',
      category: 'Activity',
      detail: 'Participated in senior citizen engagement and food distribution.',
    },
  ],

  competencies: [
    'Communication',
    'Teamwork',
    'Creative Thinking',
    'Problem-Solving',
    'Time Management',
    'Adaptability',
  ],

  languages: [
    { name: 'Telugu', level: 'Native' },
    { name: 'English', level: 'Professional' },
    { name: 'Hindi', level: 'Conversational' },
  ],

  resume: {
    fileUrl: '/resume/Vishal_Bondu_Resume.pdf',
    fileName: 'Vishal_Bondu_Resume.pdf',
    note: 'Includes complete BBA Digital Marketing academic record, GymPilot business project, CSC India internship, and certifications.',
  },

  developer: {
    name: 'Raghu Veera Durga Killi',
    shortName: 'Raghu',
    role: 'Full Stack Developer',
    url: 'https://codebyraghu.vercel.app/',
  },
};

export const SECTION_LABELS = {
  classical: {
    hero: 'Overview',
    about: 'About',
    education: 'Education',
    skills: 'Skills',
    projects: 'Projects',
    experience: 'Experience',
    certifications: 'Certifications',
    resume: 'Resume',
    contact: 'Contact',
  },
  anime: {
    hero: 'EXPLORE',
    about: 'ABOUT',
    education: 'TRAINING',
    skills: 'ABILITIES',
    projects: 'WORKS',
    experience: 'FIELD OPS',
    certifications: 'BADGES',
    resume: 'DOSSIER',
    contact: 'CONTACT',
  },
};
