export interface ProjectItem {
  id: string;
  frameNumber: string;
  title: string;
  handwrittenNote: string;
  description: string;
  extendedSummary: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  /**
   * Add your actual GitHub repository URL here when ready,
   * e.g. "https://github.com/Arumugam179/taskflow"
   */
  githubUrl: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  skills: string[];
}

export interface CredentialItem {
  index: string;
  title: string;
  issuer: string;
}

export const PORTFOLIO_DATA = {
  identity: {
    brandName: 'P Arumugam',
    displayName: 'P ARUMUGAM',
    roles: [
      'Computer Science Engineering Student',
      'AIML Enthusiast',
      'Developer',
    ],
    handwrittenIntro: 'frame 01 — curious mind, purposeful craft',
    introduction:
      "I enjoy exploring ideas, experimenting with technology and turning concepts into practical solutions. I'm curious about how things work and passionate about creating experiences that go beyond the ordinary.",
    heroBackdropImage:
      '/src/assets/images/hero_cinematic_backdrop_1796454471128.jpg',
  },

  about: {
    handwrittenNote: 'notes from the workbench',
    paragraphs: [
      'I am a B.Tech Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning at REVA University.',
      'I enjoy learning through practical projects, experimenting with new technologies, creative problem-solving and building applications that solve real problems.',
    ],
    /**
     * Personal portrait photograph provided by P Arumugam.
     */
    portraitImage: '/assets/aistudio/image_bd0f1a4d.png',
    portraitCaption: 'P Arumugam · Bengaluru',
  },

  education: {
    institution: 'REVA University',
    degree:
      'B.Tech — Computer Science Engineering (Artificial Intelligence and Machine Learning)',
    status: 'Currently pursuing 3rd semester.',
    location: 'Bengaluru, India',
  },

  skillCategories: [
    {
      id: 'programming',
      label: 'Programming',
      skills: ['Python', 'C', 'JavaScript'],
    },
    {
      id: 'frontend',
      label: 'Frontend',
      skills: ['HTML', 'CSS', 'React', 'Tailwind CSS'],
    },
    {
      id: 'backend',
      label: 'Backend and Database',
      skills: ['Node.js', 'Express.js', 'MySQL', 'Supabase'],
    },
    {
      id: 'tools',
      label: 'Tools',
      skills: ['Git', 'GitHub', 'VS Code'],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: 'taskflow',
      frameNumber: '01',
      title: 'TaskFlow',
      handwrittenNote: 'structured clarity for daily work',
      description:
        'A task management application designed to help users organize and manage their tasks.',
      extendedSummary:
        'TaskFlow focuses on distraction-free task organization—allowing users to structure action items, track progress cleanly, and keep daily priorities in clear view.',
      technologies: ['React', 'JavaScript', 'Tailwind CSS'],
      image: '/src/assets/images/project_taskflow_1796454472602.jpg',
      imageAlt: 'TaskFlow dark-mode task planning interface on a walnut desk',
      githubUrl: '',
    },
    {
      id: 'life-os',
      frameNumber: '02',
      title: 'LIFE OS',
      handwrittenNote: 'habits, rhythm & personal systems',
      description:
        'A productivity dashboard featuring task management, habit tracking, scheduling and productivity insights.',
      extendedSummary:
        'LIFE OS brings together daily task execution, recurring habit loops, scheduling blocks, and focused productivity insights inside a unified personal command center.',
      technologies: ['React', 'Tailwind CSS', 'Node.js', 'Supabase'],
      image: '/src/assets/images/project_lifeos_1796454472360.jpg',
      imageAlt: 'LIFE OS productivity and habit tracking dashboard in warm tungsten light',
      githubUrl: '',
    },
    {
      id: 'budget-box',
      frameNumber: '03',
      title: 'Budget.Box',
      handwrittenNote: 'ledger discipline with real persistence',
      description:
        'A personal expense manager that helps users track transactions and manage their expenses with data persistence.',
      extendedSummary:
        'Budget.Box helps individuals record income and expenditure, review transaction history, and maintain reliable financial records with persistent storage.',
      technologies: ['JavaScript', 'Node.js', 'Express.js', 'MySQL'],
      image: '/src/assets/images/project_budgetbox_1796454472443.jpg',
      imageAlt: 'Minimalist dark hardware and ledger still life representing Budget.Box',
      githubUrl: '',
    },
    {
      id: 'ipl-booking',
      frameNumber: '04',
      title: 'IPL Booking',
      handwrittenNote: 'matchday seat selection flow',
      description: 'A React-based booking application.',
      extendedSummary:
        'IPL Booking delivers an interactive React booking flow designed around matchday schedules, seat selection, and streamlined ticket reservation states.',
      technologies: ['React', 'JavaScript', 'HTML', 'CSS'],
      image: '/src/assets/images/project_iplbooking_1796454475242.jpg',
      imageAlt: 'Cricket stadium illuminated by warm amber floodlights at night',
      githubUrl: '',
    },
  ] as ProjectItem[],

  certifications: [
    {
      index: '01',
      title: 'AI Masterclass',
      issuer: 'GeeksforGeeks and Industry Mentors',
    },
    {
      index: '02',
      title: 'Ignite India 5.0',
      issuer: 'Wadhwani Foundation',
    },
    {
      index: '03',
      title: 'The Complete Data Structures and Algorithms',
      issuer: 'Udemy',
    },
  ] as CredentialItem[],

  achievements: [
    {
      index: '01',
      title: 'Volunteered at Built for Bengaluru',
      issuer: 'Conducted by Google Developer Groups',
    },
    {
      index: '02',
      title: 'Media Team',
      issuer: 'Student Council',
    },
    {
      index: '03',
      title: 'Short Film — First Place',
      issuer: 'Visual Storytelling & Filmmaking',
    },
  ] as CredentialItem[],

  resume: {
    /**
     * Place your resume PDF inside public/resume/ and set the path below,
     * e.g. "/resume/P_Arumugam_Resume.pdf"
     */
    pdfPath: '',
    fileName: 'P_Arumugam_Resume.pdf',
    note: 'A concise overview of my academic foundation in AI & Machine Learning, full-stack projects, technical toolkit, and community involvement.',
  },

  contact: {
    githubUrl: 'https://github.com/Arumugam179',
    githubHandle: 'github.com/Arumugam179',
    linkedinUrl: 'https://www.linkedin.com/in/arumugam-ponnuram-566982377',
    linkedinLabel: 'linkedin.com/in/arumugam-ponnuram',
    /**
     * Replace emailPlaceholder with your real email address and set emailConfigured to true
     * once you are ready to publish your address.
     */
    email: 'ponarumugam179@gmail.com',
    emailPlaceholder: 'ponarumugam179@gmail.com',
  },
} as const;
