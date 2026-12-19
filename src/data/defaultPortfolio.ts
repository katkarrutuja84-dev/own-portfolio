import { PortfolioData } from '../types';
import courtBanner from '../assets/images/basketball_hero_banner_1797674980850.jpg';
import leatherMacro from '../assets/images/basketball_leather_macro_1797674980593.jpg';
import hoopTwilight from '../assets/images/basketball_hoop_twilight_1797674981210.jpg';
import bounceMotion from '../assets/images/basketball_bounce_motion_1797674981202.jpg';
import projectDesk from '../assets/images/project_desk_minimal_1797674980095.jpg';
import projectGeometry from '../assets/images/project_geometry_abstract_1797674979933.jpg';

export const ASSETS = {
  courtBanner,
  leatherMacro,
  hoopTwilight,
  bounceMotion,
  projectDesk,
  projectGeometry,
};

export const DEFAULT_PORTFOLIO: PortfolioData = {
  profile: {
    name: '[YOUR NAME]',
    brandShort: 'COURT & CODE',
    roleLine: 'Computer Engineering Student | Aspiring Developer | Basketball Enthusiast',
    tagline: 'CODE WITH LOGIC. PLAY WITH PASSION. GROW WITH PURPOSE.',
    locationLabel: 'Dr. D. Y. Patil College of Engineering',
    heroPhotoUrl: null,
    aboutPhotoUrl: null,
    aboutParagraphs: [
      'I am a Computer Engineering student at Dr. D. Y. Patil College of Engineering, passionate about technology, programming, problem-solving, and continuous learning.',
      'I enjoy exploring programming languages, developing my technical skills, and understanding how technology can solve real-world problems.',
      'Beyond academics, basketball is one of my biggest interests. It has helped me appreciate teamwork, discipline, consistency, leadership, and the importance of continuous improvement.',
      'I believe in maintaining a balance between technology, creativity, and sports.',
    ],
  },
  education: {
    institution: 'Dr. D. Y. Patil College of Engineering',
    degree: 'Computer Engineering',
    status: 'Currently Pursuing',
    academicYear: '[Add Academic Year]',
    graduationYear: '[Add Graduation Year]',
    grade: '[Add CGPA or Percentage]',
    coursework: [
      '[Add Course 1 — e.g., Data Structures]',
      '[Add Course 2 — e.g., Object-Oriented Programming]',
      '[Add Course 3 — e.g., Database Systems]',
      '[Add Course 4 — e.g., Computer Networks]',
    ],
  },
  skills: [
    {
      id: 'skill-c',
      name: 'C',
      category: 'Programming Languages',
      level: 'Beginner',
      progress: 45,
      note: 'Core syntax, pointers, loops, and structured problem solving.',
    },
    {
      id: 'skill-cpp',
      name: 'C++',
      category: 'Programming Languages',
      level: 'Beginner',
      progress: 45,
      note: 'Foundations of object-oriented programming and standard logic.',
    },
    {
      id: 'skill-python',
      name: 'Python',
      category: 'Programming Languages',
      level: 'Beginner',
      progress: 50,
      note: 'Clean scripting, algorithmic practice, and rapid prototyping.',
    },
    {
      id: 'skill-java',
      name: 'Java',
      category: 'Programming Languages',
      level: 'Beginner',
      progress: 40,
      note: 'Classes, inheritance, and core computer engineering coursework.',
    },
    {
      id: 'skill-html',
      name: 'HTML',
      category: 'Web Development',
      level: 'Intermediate',
      progress: 65,
      note: 'Semantic document structure, accessible markup, and forms.',
    },
    {
      id: 'skill-css',
      name: 'CSS',
      category: 'Web Development',
      level: 'Intermediate',
      progress: 60,
      note: 'Responsive layouts with Flexbox, Grid, and modern styling.',
    },
    {
      id: 'skill-ps',
      name: 'Problem Solving',
      category: 'Additional Interests',
      level: 'Exploring',
      progress: 50,
      note: 'Breaking real-world challenges into clear, logical steps.',
    },
    {
      id: 'skill-dsa',
      name: 'Data Structures & Algorithms',
      category: 'Additional Interests',
      level: 'Exploring',
      progress: 40,
      note: 'Building strong intuition around arrays, lists, trees, and complexity.',
    },
    {
      id: 'skill-sd',
      name: 'Software Development',
      category: 'Additional Interests',
      level: 'Exploring',
      progress: 45,
      note: 'Learning how maintainable applications are planned and built.',
    },
    {
      id: 'skill-wd',
      name: 'Web Development',
      category: 'Additional Interests',
      level: 'Exploring',
      progress: 55,
      note: 'Creating responsive, fast, user-friendly web experiences.',
    },
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'Sample Project One',
      label: 'Sample Placeholder',
      description:
        'Replace this card with a real software or programming project you build. Describe the problem you solved, what you learned, and how you tested it.',
      technologies: ['C++', 'Logic', 'Placeholder'],
      imageUrl: ASSETS.projectDesk,
      githubUrl: '',
      liveDemoUrl: '',
      isPlaceholder: true,
    },
    {
      id: 'proj-2',
      title: 'Sample Project Two',
      label: 'Sample Placeholder',
      description:
        'Use this slot to showcase a Data Structures, Python, or coursework project. Click the Edit Portfolio button to add your real title, summary, and links.',
      technologies: ['Python', 'Algorithms', 'Placeholder'],
      imageUrl: ASSETS.projectGeometry,
      githubUrl: '',
      liveDemoUrl: '',
      isPlaceholder: true,
    },
    {
      id: 'proj-3',
      title: 'Sample Project Three',
      label: 'Sample Placeholder',
      description:
        'Showcase a responsive web application built with HTML, CSS, and JavaScript. Upload a project screenshot and attach your GitHub repository URL here.',
      technologies: ['HTML', 'CSS', 'Placeholder'],
      imageUrl: null,
      githubUrl: '',
      liveDemoUrl: '',
      isPlaceholder: true,
    },
  ],
  basketball: {
    headline: "BEYOND THE CODE, THERE'S THE COURT.",
    description:
      'Basketball is more than just a sport to me. It represents discipline, teamwork, resilience, and the mindset of never giving up. Whether I am coding or playing on the court, I believe in giving my best and improving every day.',
    highlights: [
      {
        title: 'Teamwork',
        text: 'Trusting the pass, communicating clearly, and lifting the entire group toward a shared goal.',
      },
      {
        title: 'Discipline',
        text: 'Showing up for consistent practice, fundamentals, and quiet repetition before the game begins.',
      },
      {
        title: 'Determination',
        text: 'Staying composed under pressure, learning from missed shots, and adapting on the next play.',
      },
      {
        title: 'Sportsmanship',
        text: 'Competing hard with respect for teammates, opponents, coaches, and the spirit of the game.',
      },
    ],
    gallery: [
      {
        id: 'bb-1',
        title: 'Evening Court Focus',
        caption: 'Curated placeholder — upload your own court photo anytime.',
        imageUrl: ASSETS.hoopTwilight,
        isUserUpload: false,
      },
      {
        id: 'bb-2',
        title: 'Rhythm & Repetition',
        caption: 'Curated placeholder — replace or expand with training moments.',
        imageUrl: ASSETS.bounceMotion,
        isUserUpload: false,
      },
    ],
  },
  contact: {
    email: '[your.email@example.com]',
    linkedin: '',
    github: '',
    instagram: '',
    availabilityNote: 'Open to internships, academic collaborations, and learning opportunities.',
  },
  resume: {
    fileName: null,
    dataUrl: null,
    uploadedAt: null,
  },
};

export const INTERESTS_LIST = [
  {
    title: 'Programming & Technology',
    description: 'Writing clean code and exploring how software powers everyday systems and ideas.',
    icon: 'code',
  },
  {
    title: 'Basketball',
    description: 'Staying sharp, competitive, and energized through team play and court fundamentals.',
    icon: 'basketball',
  },
  {
    title: 'Learning New Skills',
    description: 'Building new capabilities step by step through coursework, practice, and curiosity.',
    icon: 'book',
  },
  {
    title: 'Problem Solving',
    description: 'Approaching unfamiliar puzzles calmly by decomposing them into manageable parts.',
    icon: 'puzzle',
  },
  {
    title: 'Exploring New Technologies',
    description: 'Keeping up with modern developer tools, web standards, and emerging computing trends.',
    icon: 'compass',
  },
] as const;

export const STRENGTHS_LIST = [
  {
    index: '01',
    title: 'Teamwork',
    description: 'Effective collaborator who values open communication and shared progress.',
  },
  {
    index: '02',
    title: 'Discipline',
    description: 'Committed to structured habits, deadlines, and deliberate daily practice.',
  },
  {
    index: '03',
    title: 'Consistency',
    description: 'Focused on steady, measurable improvement rather than short-term bursts.',
  },
  {
    index: '04',
    title: 'Creativity',
    description: 'Blending engineering logic with thoughtful design and fresh perspectives.',
  },
  {
    index: '05',
    title: 'Adaptability',
    description: 'Comfortable adjusting to new languages, tools, and evolving challenges.',
  },
  {
    index: '06',
    title: 'Continuous Learning',
    description: 'Always curious, asking questions, and seeking feedback to grow stronger.',
  },
] as const;
