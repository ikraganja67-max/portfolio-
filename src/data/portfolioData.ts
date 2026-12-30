export interface KpiStat {
  id: string;
  value: string;
  suffix: string;
  label: string;
  motif: 'shield' | 'sprout' | 'none';
}

export interface CapabilityPillar {
  id: string;
  title: string;
  description: string;
}

export interface PastelSkillCard {
  id: string;
  index: string;
  title: string;
  description: string;
  bgHex: string;
  skills: string[];
  details: string;
}

export interface EducationItem {
  id: string;
  period: string;
  institution: string;
  qualification: string;
  scoreLabel: string;
  scoreValue: string;
  quote: string;
}

export interface HobbyItem {
  id: string;
  title: string;
  description: string;
  dateLabel: string;
  artStyle: 'teal' | 'lavender' | 'peach' | 'sky' | 'rose';
}

export const PROFILE = {
  name: 'Ikra Ganja',
  brandMark: 'Ikra.',
  role: 'BSc.IT Student & Aspiring Web Developer',
  location: 'Surendranagar, Gujarat, India',
  phone: '+91 8735888000',
  email: 'ikraganja67@gmail.com',
  summary:
    "Ambitious and adaptable student currently pursuing a Bachelor's degree in BSC.IT. Possessing strong interpersonal skills and a passion for Web Development, I am eager to kickstart my career and contribute positively to a forward-thinking organization.",
  university: 'C.U. Shah University, Surendranagar',
  degreeSpan: '2024–27',
};

export const VELARA_CREDIT = {
  name: 'Velara.ai',
  email: 'helloo.velara.ai@gmail.com',
  website: 'https://velara-ai.vercel.app/',
  websiteLabel: 'velara-ai.vercel.app',
  instagram: 'https://instagram.com/velara.ai',
  logoSrc: '/velara-logo.png',
  tagline: 'Handcrafted with ❤️ by Velara.ai — Web, 3D & AI Studio.',
};

export const KPI_STATS: KpiStat[] = [
  {
    id: 'sgpa',
    value: '6.76',
    suffix: '',
    label: 'BSC.IT CURRENT\nSGPA (2024–27)',
    motif: 'shield',
  },
  {
    id: 'hsc',
    value: '73.57',
    suffix: '%',
    label: 'HIGHER SECONDARY\nSCORE (HSC)',
    motif: 'none',
  },
  {
    id: 'skills',
    value: '07',
    suffix: '+',
    label: 'TECHNICAL\nSKILLS & TOOLS',
    motif: 'sprout',
  },
  {
    id: 'languages',
    value: '03',
    suffix: '',
    label: 'FLUENT\nLANGUAGES',
    motif: 'none',
  },
];

export const CAPABILITIES: CapabilityPillar[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    description:
      'Building clean, responsive interfaces with HTML, CSS, and JavaScript that deliver smooth, intuitive user experiences.',
  },
  {
    id: 'backend',
    title: 'PHP, Python & MySQL',
    description:
      'Developing organized, digital, and error-free web workflows backed by reliable PHP server logic and MySQL databases.',
  },
  {
    id: 'interpersonal',
    title: 'Adaptable & Multilingual',
    description:
      'Strong interpersonal skills and fluency in English, Gujarati, and Hindi to collaborate effortlessly in modern teams.',
  },
];

export const PASTEL_SKILL_CARDS: PastelSkillCard[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend\nDevelopment',
    description:
      'Structuring semantic web pages, responsive layouts, and interactive browser experiences.',
    bgHex: '#EAF0FF',
    skills: ['HTML', 'CSS', 'JavaScript'],
    details: 'HTML5 semantic structure, responsive CSS styling, and interactive JavaScript DOM logic.',
  },
  {
    id: 'programming',
    index: '02',
    title: 'Programming\nLanguages',
    description:
      'Writing clean server-side web logic in PHP and versatile problem-solving scripts in Python.',
    bgHex: '#FFF1DF',
    skills: ['PHP', 'Python'],
    details: 'PHP CRUD web applications (Library Management System) and core Python programming.',
  },
  {
    id: 'database-tools',
    index: '03',
    title: 'Database &\nPlatforms',
    description:
      'Managing structured relational records in MySQL and developing efficiently in Visual Studio Code.',
    bgHex: '#F1E9FF',
    skills: ['MySQL', 'Visual Studio Code'],
    details: 'Relational table design & queries in MySQL paired with Visual Studio Code development.',
  },
];

export const TECH_STRIP = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'PHP',
  'Python',
  'MySQL',
  'VS Code',
  'English',
  'Gujarati',
  'Hindi',
];

export const PROJECT_DETAILS = {
  title: 'Library Management System',
  year: '2026',
  stackLabel: 'PHP · MySQL · HTML · CSS · JavaScript',
  summary:
    'A Library Management project built using PHP, designed to simplify library operations by managing book records, issuing and returning books, and tracking member details efficiently, making the process organized, digital, and error-free.',
  bullets: [
    'Managing complete book records and inventory digitally',
    'Streamlined issuing and returning books workflow',
    'Tracking member details efficiently and error-free',
  ],
  showcaseCards: [
    {
      id: 'lms-core',
      title: 'Library Management System',
      tag: '2026',
      hasArrow: true,
      art: 'teal' as const,
      summary:
        'End-to-end PHP & MySQL web application built to digitize library operations with organized, error-free record-keeping.',
    },
    {
      id: 'book-records',
      title: 'Book Records & Catalog',
      tag: 'PHP',
      hasArrow: false,
      art: 'iridescent' as const,
      summary:
        'Structured catalog management to add, search, update, and monitor book inventory in real time.',
    },
    {
      id: 'issue-return',
      title: 'Issuing & Returning Flow',
      tag: 'MySQL',
      hasArrow: false,
      art: 'peach' as const,
      summary:
        'Digital book issue and return tracking backed by relational MySQL tables to eliminate manual errors.',
    },
    {
      id: 'member-tracking',
      title: 'Member Details Tracking',
      tag: 'CRUD',
      hasArrow: false,
      art: 'mosaic' as const,
      summary:
        'Centralized member directory tracking borrower profiles, active issues, and return history cleanly.',
    },
  ],
};

export const EDUCATION: EducationItem[] = [
  {
    id: 'bscit',
    period: '2024–27',
    institution: 'C.U. Shah University, Surendranagar',
    qualification: 'Bachelor of Science in Technology (BSc.IT)',
    scoreLabel: 'SGPA',
    scoreValue: '6.76',
    quote:
      'Currently pursuing my Bachelor of Science in Technology (2024–27) at C.U. Shah University, Surendranagar with an SGPA of 6.76—building strong foundations in Web Development, Python, PHP, and MySQL.',
  },
  {
    id: 'hsc',
    period: 'HSC',
    institution: 'GyanGuru Higher Secondary School',
    qualification: 'Higher Secondary Certificate (HSC)',
    scoreLabel: 'Score',
    scoreValue: '73.57%',
    quote:
      'Completed my Higher Secondary Certificate (HSC) from GyanGuru Higher Secondary School with 73.57%, strengthening analytical thinking and computer science fundamentals.',
  },
  {
    id: 'ssc',
    period: 'SSC',
    institution: "St. Xaviour's School",
    qualification: 'Secondary School Certificate (SSC)',
    scoreLabel: 'Score',
    scoreValue: '65.17%',
    quote:
      "Completed my Secondary School Certificate (SSC) at St. Xaviour's School with 65.17%, developing strong interpersonal communication and curiosity for technology.",
  },
];

export const LANGUAGES = [
  { name: 'English', native: 'English' },
  { name: 'Gujarati', native: 'ગુજરાતી' },
  { name: 'Hindi', native: 'हिन्दी' },
];

export const HOBBIES: HobbyItem[] = [
  {
    id: 'garba',
    title: 'Dancing Garba & celebrating cultural festivals',
    description:
      'Passionate about dancing Garba and celebrating traditional cultural festivals with joy and community spirit.',
    dateLabel: 'Culture & Rhythm',
    artStyle: 'lavender',
  },
  {
    id: 'photography',
    title: 'Photography enthusiast capturing candid views',
    description:
      'Capturing candid moments and scenic views—sharpening my eye for framing, balance, and visual detail.',
    dateLabel: 'Visual Framing',
    artStyle: 'sky',
  },
  {
    id: 'music',
    title: 'Listening to Gujarati songs & diverse music',
    description:
      'Listening to Gujarati songs and enjoying diverse genres of music for relaxation and fresh inspiration.',
    dateLabel: 'Music & Focus',
    artStyle: 'peach',
  },
  {
    id: 'typing',
    title: 'Practicing typing for speed & accuracy',
    description:
      'Practicing typing regularly to improve speed and accuracy—turning ideas into clean code faster.',
    dateLabel: 'Precision',
    artStyle: 'teal',
  },
  {
    id: 'travel',
    title: 'Traveling to learn new cultures & views',
    description:
      'Traveling to explore new places, connect with people, and learn new cultures and perspectives.',
    dateLabel: 'Exploration',
    artStyle: 'rose',
  },
];
