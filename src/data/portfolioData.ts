import robotPortraitUrl from '../assets/images/rohit_robot_portrait_1794810275349.jpg';

export type LogoKey =
  | 'chandigarh-university'
  | 'gdg'
  | 'trailhead'
  | 'github'
  | 'vscode'
  | 'salesforce'
  | 'leetcode'
  | 'postman'
  | 'mongodb'
  | 'mysql'
  | 'vercel'
  | 'google-cloud'
  | 'autocad'
  | 'google-colab'
  | 'google-ai-studio'
  | 'github-copilot'
  | 'codechef'
  | 'hackerrank';

export interface NavItem {
  label: string;
  href: string;
}

export interface OrganizationItem {
  id: string;
  name: string;
  context: string;
  logoKey: LogoKey;
  url?: string;
}

export interface PlatformItem {
  id: string;
  name: string;
  logoKey: LogoKey;
  url?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  // Set imageUrl to e.g. '/certificates/cert-1.png' when you add your certificate images
  imageUrl: string | null;
  credentialUrl?: string | null;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  techStack: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  previewType: 'campus-pulse' | 'business-analytics' | 'buy-card';
  imageUrl?: string | null;
  architectureNote: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  metric?: string;
  description: string;
  linkLabel?: string;
  linkUrl?: string | null;
}

export interface EducationEntry {
  id: string;
  institution: string;
  qualification: string;
  location: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
}

export const personalInfo = {
  brandMark: 'ROHIT.',
  fullName: 'Rohit Raj',
  headline: 'Computer Science Student | Aspiring Software Engineer',
  availability: 'Open to Software Engineering Internships · Class of 2028',
  heroIntro:
    'I enjoy building practical software solutions, solving complex problems, and exploring the technologies that power modern applications. My journey revolves around software development, backend engineering, and continuous learning.',
  email: 'rohiitsiingh96@gmail.com',
  location: 'Mohali, Punjab, India',
  humanPortraitUrl: '/assets/aistudio/ProfileImage_da18cc7f.jpeg',
  robotPortraitUrl,
  // Google Docs or Google Drive share link — automatically converted to a direct PDF download.
  resumeUrl:
    'https://docs.google.com/document/d/12-yfvmH057dNpkUO7CAcRzBjCSNzTgEvtyGeZ8Un7UE/edit?usp=sharing' as string | null,
  copyrightYear: 2026,
};

export function getDirectResumeDownloadUrl(url: string | null): string | null {
  if (!url) return null;

  const docsMatch = url.match(/docs\.google\.com\/document\/d\/([a-zA-Z0-9_-]+)/);
  if (docsMatch?.[1]) {
    return `https://docs.google.com/document/d/${docsMatch[1]}/export?format=pdf`;
  }

  const driveMatch =
    url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (url.includes('drive.google.com') && driveMatch?.[1]) {
    return `https://drive.google.com/uc?export=download&id=${driveMatch[1]}`;
  }

  return url;
}

export const socialLinks = {
  github: {
    label: 'GitHub',
    handle: 'github.com/rohiitsiingh96',
    url: 'https://github.com/rohiitsiingh96',
  },
  linkedin: {
    label: 'LinkedIn',
    handle: 'linkedin.com/in/rohiitsiingh96',
    url: 'https://www.linkedin.com/in/rohiitsiingh96/',
  },
  leetcode: {
    label: 'LeetCode',
    handle: 'leetcode.com/u/RohiitSiingh96',
    url: 'https://leetcode.com/u/RohiitSiingh96/',
  },
  codechef: {
    label: 'CodeChef',
    handle: 'codechef.com/users/rohiitsiingh96',
    url: 'https://www.codechef.com/users/rohiitsiingh96',
  },
  hackerrank: {
    label: 'HackerRank',
    handle: 'hackerrank.com/profile/RohiitSingh96',
    url: 'https://www.hackerrank.com/profile/RohiitSingh96',
  },
  email: {
    label: 'Email',
    handle: personalInfo.email,
    url: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personalInfo.email)}`,
    mailtoUrl: `mailto:${personalInfo.email}`,
  },
};

export const navLinks: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#journey' },
  { label: 'Platforms', href: '#platforms' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const aboutData = {
  heading: 'A little about me.',
  paragraphs: [
    "I'm a Computer Science Engineering student at Chandigarh University (Class of 2028) with a strong focus on software engineering and full-stack development. I enjoy understanding how systems work end to end and turning ideas into clean, dependable software.",
    'Through academic coursework and personal builds, I have gained hands-on experience designing practical applications—from user-facing web interfaces to AI-assisted tools, structured backend services, and relational or document databases.',
    'Outside of building applications, I dedicate consistent time to problem-solving and Data Structures & Algorithms across LeetCode, CodeChef, and HackerRank, while continuously exploring backend architecture, database design, cloud computing fundamentals, and modern developer tooling.',
  ],
  highlights: [
    { label: 'University', value: 'Chandigarh University' },
    { label: 'Primary Focus', value: 'Full-Stack & Backend Engineering' },
    { label: 'Core Practice', value: 'Data Structures & Algorithms' },
  ],
};

export const organizations: OrganizationItem[] = [
  {
    id: 'chandigarh-university',
    name: 'Chandigarh University',
    context: 'B.E. Computer Science Engineering',
    logoKey: 'chandigarh-university',
  },
  {
    id: 'google-developer-groups',
    name: 'Google Developer Groups',
    context: 'Developer Community',
    logoKey: 'gdg',
  },
  {
    id: 'salesforce-trailhead',
    name: 'Salesforce Trailhead',
    context: 'Cloud & CRM Learning',
    logoKey: 'trailhead',
  },
];

export const platforms: PlatformItem[] = [
  { id: 'github', name: 'GitHub', logoKey: 'github' },
  { id: 'vscode', name: 'Visual Studio Code', logoKey: 'vscode' },
  { id: 'salesforce', name: 'Salesforce', logoKey: 'salesforce' },
  { id: 'trailhead', name: 'Trailhead', logoKey: 'trailhead' },
  { id: 'leetcode', name: 'LeetCode', logoKey: 'leetcode' },
  { id: 'codechef', name: 'CodeChef', logoKey: 'codechef' },
  { id: 'hackerrank', name: 'HackerRank', logoKey: 'hackerrank' },
  { id: 'postman', name: 'Postman', logoKey: 'postman' },
  { id: 'mongodb', name: 'MongoDB', logoKey: 'mongodb' },
  { id: 'mysql', name: 'MySQL', logoKey: 'mysql' },
  { id: 'vercel', name: 'Vercel', logoKey: 'vercel' },
  { id: 'google-cloud', name: 'Google Cloud', logoKey: 'google-cloud' },
  { id: 'google-colab', name: 'Google Colab', logoKey: 'google-colab' },
  { id: 'google-ai-studio', name: 'Google AI Studio', logoKey: 'google-ai-studio' },
  { id: 'github-copilot', name: 'GitHub Copilot', logoKey: 'github-copilot' },
  { id: 'autocad', name: 'AutoCAD', logoKey: 'autocad' },
];

// 10 editable certification template slots — replace imageUrl, title, issuer, and year with your actual certificates.
export const certifications: CertificationItem[] = [
  {
    id: 'cert-01',
    title: 'Certification Template 01',
    issuer: 'Issuer / Platform (Add Soon)',
    year: '2025',
    imageUrl: null,
    credentialUrl: null,
  },
  {
    id: 'cert-02',
    title: 'Certification Template 02',
    issuer: 'Issuer / Platform (Add Soon)',
    year: '2025',
    imageUrl: null,
    credentialUrl: null,
  },
  {
    id: 'cert-03',
    title: 'Certification Template 03',
    issuer: 'Issuer / Platform (Add Soon)',
    year: '2025',
    imageUrl: null,
    credentialUrl: null,
  },
  {
    id: 'cert-04',
    title: 'Certification Template 04',
    issuer: 'Issuer / Platform (Add Soon)',
    year: '2025',
    imageUrl: null,
    credentialUrl: null,
  },
  {
    id: 'cert-05',
    title: 'Certification Template 05',
    issuer: 'Issuer / Platform (Add Soon)',
    year: '2025',
    imageUrl: null,
    credentialUrl: null,
  },
  {
    id: 'cert-06',
    title: 'Certification Template 06',
    issuer: 'Issuer / Platform (Add Soon)',
    year: '2025',
    imageUrl: null,
    credentialUrl: null,
  },
  {
    id: 'cert-07',
    title: 'Certification Template 07',
    issuer: 'Issuer / Platform (Add Soon)',
    year: '2025',
    imageUrl: null,
    credentialUrl: null,
  },
  {
    id: 'cert-08',
    title: 'Certification Template 08',
    issuer: 'Issuer / Platform (Add Soon)',
    year: '2025',
    imageUrl: null,
    credentialUrl: null,
  },
  {
    id: 'cert-09',
    title: 'Certification Template 09',
    issuer: 'Issuer / Platform (Add Soon)',
    year: '2025',
    imageUrl: null,
    credentialUrl: null,
  },
  {
    id: 'cert-10',
    title: 'Certification Template 10',
    issuer: 'Issuer / Platform (Add Soon)',
    year: '2025',
    imageUrl: null,
    credentialUrl: null,
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    skills: ['C++', 'Java', 'JavaScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    skills: ['HTML', 'CSS', 'React', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    skills: ['Node.js', 'Express.js', 'Spring Boot', 'REST APIs'],
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: ['MongoDB', 'MySQL'],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman'],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'campus-pulse',
    title: 'Campus Pulse',
    category: 'Full-Stack Web Application',
    description:
      'A digital campus platform that helps students discover university events and manage lost-and-found information.',
    features: [
      'Campus event discovery with structured listings',
      'Lost and found reporting and item tracking',
      'User authentication and protected student actions',
      'Full-stack client-server architecture',
      'Persistent database integration for events and reports',
    ],
    techStack: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    githubUrl: 'https://github.com/rohiitsiingh96/Campus-Pulse',
    liveUrl: 'https://cupulse.in',
    previewType: 'campus-pulse',
    imageUrl: '/assets/aistudio/image_df596034.png',
    architectureNote:
      'Designed around a modular REST API separating event feeds, lost-and-found submissions, and authenticated student workflows.',
  },
  {
    id: 'business-data-analytics',
    title: 'Business Data Analytics',
    category: 'Salesforce CRM & Analytics',
    description:
      'A Salesforce-based student analytics and management solution designed to organize student information and generate useful insights.',
    features: [
      'Custom Salesforce objects modeled for student records',
      'Structured student data management workflows',
      'Data integrity enforced via custom validation rules',
      'Interactive reports and executive dashboards',
      'Student performance analytics and tracking',
    ],
    techStack: ['Salesforce', 'Custom Objects', 'Validation Rules', 'Reports & Dashboards'],
    githubUrl: null,
    liveUrl: null,
    previewType: 'business-analytics',
    imageUrl: '/assets/aistudio/image_62983fe8.png',
    architectureNote:
      'Built on Salesforce Platform using custom data models, declarative validation rules, and summary reports for clear operational visibility.',
  },
  {
    id: 'buy-card',
    title: 'Buy Card',
    category: 'AI-Powered Financial Web Application',
    description:
      'A website that integrates an AI API chatbot to recommend the best credit card available for your specific needs while providing practical tips to recover your credit score and key financial facts.',
    features: [
      'AI chatbot integration via API for real-time financial Q&A',
      'Personalized credit card recommendations tailored to user needs',
      'Actionable guidance on recovering and improving credit scores',
      'Clear financial facts and card benefit comparisons',
      'Responsive conversational interface built for everyday clarity',
    ],
    techStack: ['React', 'Tailwind CSS', 'JavaScript', 'AI API', 'REST APIs'],
    githubUrl: null, // Replace with your actual repository URL under https://github.com/rohiitsiingh96
    liveUrl: null,
    previewType: 'buy-card',
    architectureNote:
      'Connects a structured frontend advisory interface to an AI API backend prompt layer that evaluates spending preferences, matches suitable credit cards, and surfaces actionable credit-score recovery tips.',
  },
];

export const achievementsData = {
  heading: 'Beyond Development',
  subtitle:
    'Consistent problem-solving across competitive programming platforms, open-source exploration, and community engagement.',
  items: [
    {
      id: 'leetcode',
      title: 'LeetCode Profile',
      metric: '250+ Problems Solved', // Editable placeholder
      description:
        'Practicing algorithmic problem-solving across arrays, trees, graphs, dynamic programming, and sliding window patterns using C++ and Java.',
      linkLabel: 'View LeetCode Profile',
      linkUrl: socialLinks.leetcode.url,
    },
    {
      id: 'codechef',
      title: 'CodeChef Profile',
      description:
        'Solving competitive programming challenges and participating in rated problem-solving practice to strengthen logic and speed.',
      linkLabel: 'View CodeChef Profile',
      linkUrl: socialLinks.codechef.url,
    },
    {
      id: 'hackerrank',
      title: 'HackerRank Profile',
      description:
        'Practicing foundational programming, SQL queries, and algorithmic problem sets across structured skill tracks.',
      linkLabel: 'View HackerRank Profile',
      linkUrl: socialLinks.hackerrank.url,
    },
    {
      id: 'github',
      title: 'GitHub Profile',
      description:
        'Maintaining personal full-stack applications, AI-powered tools, and version-controlled academic repositories.',
      linkLabel: 'View GitHub Profile',
      linkUrl: socialLinks.github.url,
    },
    {
      id: 'dsa',
      title: 'Data Structures & Algorithms Practice',
      description:
        'Building strong fundamentals in time-space complexity analysis, recursion, greedy algorithms, and foundational system design concepts.',
    },
    {
      id: 'community',
      title: 'Open Source & Developer Communities',
      description:
        'Exploring open-source codebases, learning collaborative Git workflows, and engaging with Google Developer Groups and campus tech discussions.',
    },
  ] as AchievementItem[],
};

export const educationData: { heading: string; entries: EducationEntry[] } = {
  heading: 'Education',
  entries: [
    {
      id: 'graduation',
      institution: 'Chandigarh University',
      qualification: 'Bachelor of Engineering in Computer Science Engineering',
      location: 'Mohali, Punjab, India',
      period: '2024 – 2028',
      scoreLabel: 'CGPA',
      scoreValue: '7.64',
    },
    {
      id: 'senior-secondary',
      institution: 'Sree Ayyappa Public School',
      qualification: 'Class 12th (Senior Secondary)',
      location: 'Bokaro, Jharkhand',
      period: '2022 – 2024',
      scoreLabel: 'Percentage',
      scoreValue: '76.8%',
    },
    {
      id: 'secondary',
      institution: 'DAV Public School',
      qualification: 'Class 10th (Secondary)',
      location: 'Nabinagar, Bihar',
      period: '2022',
      scoreLabel: 'Percentage',
      scoreValue: '85.2%',
    },
  ],
};
