/**
 * Portfolio Data
 * Centralized, type-safe data structure for all portfolio information
 */

export interface PersonalInfo {
  name: string;
  title: string;
  subtitle: string;
  description: string;
  location: string;
  phone: string;
  email: string;
  profileImage: string;
  resumeUrl: string;
}

// Dynamically resolve Hasini_Kadali.pdf. If missing, it safely falls back to empty string.
const resumeFiles = import.meta.glob('../assets/resume/Hasini_Kadali.pdf', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const resolvedResumeUrl = Object.values(resumeFiles)[0] || '';

// Dynamically resolve profile picture
const profileFiles = import.meta.glob('../assets/profile/profile.jpg', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const resolvedProfileImage = Object.values(profileFiles)[0] || '';

// Dynamically resolve project images
const project1Files = import.meta.glob('../assets/projects/project1.png', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const resolvedProject1Img = Object.values(project1Files)[0] || '';

const project2Files = import.meta.glob('../assets/projects/project2.png', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const resolvedProject2Img = Object.values(project2Files)[0] || '';

const project3Files = import.meta.glob('../assets/projects/project3.png', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const resolvedProject3Img = Object.values(project3Files)[0] || '';

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface AboutSection {
  title: string;
  education: {
    degree: string;
    specialization: string;
    school: string;
    cgpa: string;
  };
  experience: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  items: string[];
}

export interface ExperienceItem {
  title: string;
  company: string;
  duration: string;
  icon: string;
  responsibilities: string[];
  certificateUrl?: string;
}

export interface ProjectItem {
  id: number;
  title: string;
  description: string;
  icon: string;
  technologies: string[];
  github: string;
  // Set liveDemo to null when the live demo is not yet available.
  // The Projects component will render a disabled "Coming Soon" button instead.
  liveDemo: string | null;
  image: string;
  duration?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  details: string;
  metricLabel: string;
  metricValue: string;
  duration: string;
}

export interface CertificationItem {
  title: string;
  subtitle: string;
  type: string;
  icon: string;
  items: string[];
  verificationUrl?: string;
  category: 'certification' | 'internship' | 'hackathon';
}

export interface HackathonItem {
  name: string;
  description: string;
  date: string;
}

export interface LearningItem {
  technology: string;
  description: string;
}

export interface ContactFormField {
  id: string;
  name: string;
  type: string;
  label: string;
  placeholder: string;
  required: boolean;
  rows?: number;
}

export interface ContactInfo {
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  location: string;
  formFields: ContactFormField[];
  submitButtonText: string;
}

export interface NavMenuItem {
  label: string;
  href: string;
}

// ==========================================
// CENTRAL CONFIGURATION & SOCIAL LINKS
// ==========================================
// To update your GitHub profile URL, change the value below:
export const GITHUB_PROFILE_URL = 'https://github.com/hasinikadali2005-code';

// Personal Information
export const personalInfo: PersonalInfo = {
  name: 'Kadali Hasini',
  title: 'Computer Science Student',
  subtitle: 'Artificial Intelligence & Machine Learning | Java Full Stack Developer',
  description:
    'I am a B.Tech Computer Science (AI & ML) student passionate about software development, machine learning, and full-stack web development. I enjoy building practical applications that solve real-world problems and continuously learning new technologies.',
  location: 'Hyderabad, India',
  phone: '+91 6305889880',
  email: 'hasinikadali2005@gmail.com',
  profileImage: resolvedProfileImage, 
  resumeUrl: resolvedResumeUrl, 
};

// Social Links
export const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    url: GITHUB_PROFILE_URL,
    icon: 'github',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/hasini-kadali-46a81135a',
    icon: 'linkedin',
  },
  {
    name: 'Email',
    url: 'mailto:hasinikadali2005@gmail.com',
    icon: 'email',
  },
];

// About Section
export const about: AboutSection = {
  title: 'About Me',
  education: {
    degree: 'B.Tech Computer Science',
    specialization: 'Artificial Intelligence & Machine Learning',
    school: 'MLR Institute of Technology',
    cgpa: '8.96',
  },
  experience:
    'I have experience developing machine learning applications, web applications, and automation tools through internships and academic projects. I\'m passionate about creating practical solutions that solve real-world problems.',
};

// Skills
export const skills: SkillCategory[] = [
  {
    title: 'Programming Languages',
    icon: '💻',
    items: ['Java', 'Python', 'SQL'],
  },
  {
    title: 'Frameworks',
    icon: '⚙️',
    items: ['React', 'Flask', 'Spring Boot'],
  },
  {
    title: 'Database',
    icon: '🗄️',
    items: ['MySQL'],
  },
  {
    title: 'Tools',
    icon: '🛠️',
    items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Excel'],
  },
  {
    title: 'Core Subjects',
    icon: '📚',
    items: [
      'OOP',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
      'Machine Learning',
    ],
  },
];

// Experience
export const experience: ExperienceItem[] = [
  {
    title: 'AI/ML Intern',
    company: 'Infosys Springboard',
    duration: 'February 2026 – April 2026',
    icon: '🤖',
    responsibilities: [
      'Developed an end-to-end Machine Learning application using Python in Jupyter Notebook, implementing data preprocessing, feature engineering, model training, and performance evaluation.',
      'Performed data cleaning and exploratory data analysis (EDA) on real-world datasets using Pandas, NumPy, and Matplotlib, improving data quality and model reliability.',
    ],
    certificateUrl: 'https://drive.google.com/file/d/1YIKF-WC5bNxnn2VJ7yO6AVNIqXB6YnM2/view?usp=sharing',
  },
  {
    title: 'ServiceNow Virtual Internship',
    company: 'ServiceNow University & SmartBridge',
    duration: 'May 2026',
    icon: '☁️',
    responsibilities: [
      'Learned ServiceNow platform fundamentals and IT Service Management (ITSM) concepts.',
      'Created basic workflows, forms, and service requests in a guided virtual environment.',
      'Gained hands-on experience with workflow automation and enterprise service management.',
    ],
    certificateUrl: 'https://drive.google.com/file/d/1JpMYLX_g8BwCwNNxZwGl8fX1lJUYWoxG/view?usp=sharing',
  },
];

// Projects
// To update a project link, change the github or liveDemo value below.
// Set liveDemo to null to show a disabled "Coming Soon" button.
export const projects: ProjectItem[] = [
  {
    id: 1,
    title: 'Restaurant Competitor Price Watcher',
    duration: 'February 2024',
    description:
      'Developed a web-based price monitoring system that automated competitor restaurant data collection using web scraping, enabling real-time price comparison and market analysis. Built a Flask application with structured data storage in MySQL, providing actionable pricing insights through automated data processing and reporting.',
    icon: '🍔',
    technologies: ['Python', 'Flask', 'BeautifulSoup', 'MySQL', 'HTML', 'CSS'],
    // GitHub repo: https://github.com/hasinikadali2005-code/PriceWatcher_AI
    github: 'https://github.com/hasinikadali2005-code/PriceWatcher_AI',
    // Live demo not yet available — set to null to show "Coming Soon" button
    liveDemo: null,
    image: resolvedProject1Img,
  },
  {
    id: 2,
    title: 'Oil Spill Detection',
    duration: 'February 2026 – April 2026',
    description:
      'Designed and deployed a machine learning-based oil spill detection system using satellite imagery, incorporating image preprocessing, feature extraction, and classification techniques. Developed a Flask web application for real-time image analysis, improving environmental monitoring through accurate and automated spill identification.',
    icon: '🛰️',
    technologies: ['Python', 'TensorFlow', 'OpenCV', 'Flask'],
    // GitHub repo: https://github.com/hasinikadali2005-code/AI-Oil-Spill-Guard
    github: 'https://github.com/hasinikadali2005-code/AI-Oil-Spill-Guard',
    // Live demo: https://oil-spill-detector-4d7e.onrender.com/
    liveDemo: 'https://oil-spill-detector-4d7e.onrender.com/',
    image: resolvedProject2Img,
  },
  {
    id: 3,
    title: 'Smart Traffic Signal System',
    duration: 'December 2025 – February 2026',
    description:
      'Developed an intelligent traffic management system that optimized signal timing using real-time vehicle density analysis to reduce congestion and waiting time. Implemented adaptive traffic control algorithms and simulated multiple traffic scenarios to improve road efficiency and traffic flow.',
    icon: '🚦',
    technologies: ['Python', 'Machine Learning', 'OpenCV'],
    // GitHub repo: https://github.com/hasinikadali2005-code/traffic-project
    github: 'https://github.com/hasinikadali2005-code/traffic-project',
    // Live demo: https://traffic-project-blue.vercel.app/
    liveDemo: 'https://traffic-project-blue.vercel.app/',
    image: resolvedProject3Img,
  },
];

// Education
export const education: EducationItem[] = [
  {
    degree: 'B.Tech',
    institution: 'MLR Institute of Technology',
    details: 'Computer Science (Artificial Intelligence & Machine Learning)',
    metricLabel: 'CGPA',
    metricValue: '8.96',
    duration: '2023 – 2027',
  },
  {
    degree: 'Intermediate',
    institution: 'Narayana Junior College',
    details: 'MPC (Maths, Physics, Chemistry)',
    metricLabel: 'Percentage',
    metricValue: '96%',
    duration: '2021 – 2023',
  },
  {
    degree: 'SSC',
    institution: 'S.V Model High School',
    details: 'Secondary School Certification',
    metricLabel: 'CGPA',
    metricValue: '10',
    duration: '2021',
  },
];

// Certifications
// Note: To update/replace a certificate file, overwrite the file in src/assets/certificates
export const certifications: CertificationItem[] = [
  // ── Certifications ─────────────────────────────────────────────
  {
    title: 'Artificial Intelligence Fundamentals',
    subtitle: 'IBM SkillsBuild',
    type: 'Certification',
    icon: '🏅',
    category: 'certification',
    items: [
      'Gained knowledge of AI concepts, machine learning, deep learning, and real-world AI applications.',
    ],
    verificationUrl: 'https://drive.google.com/file/d/1yZDqlc1OpQHBJ7r9H3Bdo5pYddwTKVXC/view',
  },
  {
    title: 'Python Programming',
    subtitle: 'Cisco Networking Academy',
    type: 'Certification',
    icon: '💻',
    category: 'certification',
    items: [
      'Developed proficiency in Python programming, including variables, control flow, functions, and data structures.',
      'Strengthened problem-solving skills through hands-on coding exercises and logical implementation.',
    ],
    verificationUrl: 'https://drive.google.com/file/d/1FtvNZAolmftiH_v2iud2Zn2R22R3-GEv/view',
  },
  // ── Internships ─────────────────────────────────────────────────
  {
    title: 'AI/ML Intern',
    subtitle: 'Infosys Springboard',
    type: 'Internship',
    icon: '🤖',
    category: 'internship',
    items: [
      'Developed an end-to-end Machine Learning application using Python in Jupyter Notebook, implementing data preprocessing, feature engineering, model training, and performance evaluation.',
      'Performed data cleaning and exploratory data analysis (EDA) on real-world datasets using Pandas, NumPy, and Matplotlib, improving data quality and model reliability.',
    ],
    verificationUrl: 'https://drive.google.com/file/d/1YIKF-WC5bNxnn2VJ7yO6AVNIqXB6YnM2/view?usp=sharing',
  },
  {
    title: 'ServiceNow Virtual Internship',
    subtitle: 'ServiceNow University & SmartBridge',
    type: 'Internship',
    icon: '☁️',
    category: 'internship',
    items: [
      'Learned ServiceNow platform fundamentals and IT Service Management (ITSM) concepts.',
      'Created basic workflows, forms, and service requests in a guided virtual environment.',
      'Gained hands-on experience with workflow automation and enterprise service management.',
    ],
    verificationUrl: 'https://drive.google.com/file/d/1JpMYLX_g8BwCwNNxZwGl8fX1lJUYWoxG/view?usp=sharing',
  },
  // ── Hackathons & Workshops ───────────────────────────────────────
  {
    title: 'Fire Flow',
    subtitle: 'GDGC MLRIT',
    type: 'Participation',
    icon: '🔥',
    category: 'hackathon',
    items: [
      'Technical event focused on workflow automation and rapid incident response.',
    ],
    verificationUrl: 'https://drive.google.com/file/d/16CJnbxsc9EjcvqJOacY2gt76TioHnwr0/view?usp=sharing',
  },
  {
    title: 'Student Workshop on Machine Learning',
    subtitle: 'MLR Institute of Technology',
    type: 'Participation',
    icon: '🤖',
    category: 'hackathon',
    items: [
      'Immersive coding lab focused on computer vision models and dataset tuning.',
    ],
    verificationUrl: 'https://drive.google.com/file/d/1ZLhzgAKiKBay3cfs7lYcuqKcfikbqSir/view?usp=sharing',
  },
  {
    title: 'Hack with AI',
    subtitle: 'KLH Hyderabad',
    type: 'Participation',
    icon: '🚀',
    category: 'hackathon',
    items: [
      'AI-focused hackathon conducted at KLH Hyderabad.',
    ],
    verificationUrl: 'https://d8it4huxumps7.cloudfront.net/lambda-pdfs/certificate-images/5ea64316-f8a2-4dde-a6d7-8208ac3b8d27.pdf',
  },
];

// Hackathons & Workshops
export const hackathons: HackathonItem[] = [
  {
    name: 'Fire Flow',
    description: 'A technical event conducted by GDGC MLRIT.',
    date: '2026',
  },
  {
    name: 'Machine Learning Workshop',
    description: 'Student Workshop on Machine Learning conducted at MLRIT.',
    date: '2026',
  },
  {
    name: 'Hack with AI',
    description: 'An AI-focused hackathon conducted at KLH Hyderabad.',
    date: '2026',
  },
];

// Current Learning
export const currentLearning: LearningItem[] = [
  {
    technology: 'Advanced Machine Learning',
    description: 'Deepening skillsets in transformers, neural nets, and LLM fine-tuning techniques.',
  },
  {
    technology: 'Full Stack Development',
    description: 'Strengthening spring boot microservices and React architecture concepts.',
  },
  {
    technology: 'Cloud Computing',
    description: 'Investigating AWS services, EC2 deployments, and serverless compute schemas.',
  },
];

// Contact Information
export const contactInfo: ContactInfo = {
  email: 'hasinikadali2005@gmail.com',
  phone: '+91 6305889880',
  github: GITHUB_PROFILE_URL,
  linkedin: 'https://www.linkedin.com/in/hasini-kadali-46a81135a',
  location: 'Hyderabad, India',
  formFields: [
    {
      id: 'name',
      name: 'name',
      type: 'text',
      label: 'Name',
      placeholder: 'Enter your name',
      required: true,
    },
    {
      id: 'email',
      name: 'email',
      type: 'email',
      label: 'Email',
      placeholder: 'Enter your email',
      required: true,
    },
    {
      id: 'message',
      name: 'message',
      type: 'textarea',
      label: 'Message',
      placeholder: 'Enter your message',
      rows: 6,
      required: true,
    },
  ],
  submitButtonText: 'Send Message',
};

// Navigation Menu
export const navMenu: NavMenuItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
];

// Interests
export const interests: string[] = [
  'Software Development',
  'Artificial Intelligence',
  'Machine Learning',
  'Full Stack Development',
  'Problem Solving',
];
