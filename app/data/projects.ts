export interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  links: { github?: string; live?: string };
  stats: Record<string, string>;
  timeframe: string;
  featured?: boolean;
  context?: string;
  media?: { src: string; alt: string };
  details?: { label: string; text: string }[];
}
export const projects: Project[] = [
  {
    title: 'AI Agent Arena',
    context: 'Independent project',
    featured: true,
    details: [
      {
        label: 'Problem',
        text: 'Let engineers compete against prompt-engineered AI agents in real time.',
      },
      {
        label: 'Approach',
        text: 'Parallel streaming LLM code generation, a battle engine, and sandboxed Python execution.',
      },
      {
        label: 'Engineering constraint',
        text: 'Performance contributes to the score only after a solution passes correctness validation.',
      },
    ],
    category: 'AI/LLM',
    description:
      'A real-time platform where engineers compete against prompt-engineered AI agents. A battle engine supports parallel, streaming LLM code generation and sandboxed Python execution, with correctness-gated performance scoring.',
    image: '⌘',
    technologies: ['React', 'TypeScript', 'Node.js', 'Socket.IO', 'LLMs'],
    links: {},
    stats: {},
    timeframe: 'February 2026',
  },
  {
    title: 'Machine Learning-Based Brain Tumor Detection',
    context: 'Academic project',
    details: [
      {
        label: 'Approach',
        text: 'Preprocess MRI images and compare VGG-16, SVM, and Random Forest classifiers.',
      },
      {
        label: 'Reported results',
        text: '96% Random Forest accuracy and 91.5% SVM accuracy in this academic project. These results do not establish clinical effectiveness.',
      },
    ],
    category: 'Machine Learning',
    description:
      'Developed and evaluated VGG-16, SVM, and Random Forest classifiers for MRI-based brain tumor detection. Achieved 96% Random Forest and 91.5% SVM accuracy after image preprocessing.',
    image: '🧠',
    technologies: ['Python', 'TensorFlow', 'CNN', 'SVM', 'Random Forest', 'VGG-16'],
    links: { github: 'https://github.com/vrajkothari/ML_brain_tumor_detection' },
    stats: {
      accuracy: '96%',
      models: '3',
    },
    timeframe: 'Fall 2024',
  },
  {
    title: 'Automotive LIDAR System',
    context: 'Georgia Tech VIP',
    category: 'Robotics',
    description:
      'Built an automotive LiDAR system for real-time obstacle detection and avoidance. Data processing and hyperspectral imaging improved detection accuracy by over 20%.',
    image: '🚗',
    technologies: ['Python', 'ROS', 'LiDAR', 'Computer Vision', 'Hyperspectral Imaging'],
    links: {},
    stats: {
      improvement: '20%+',
      status: 'Completed',
    },
    timeframe: 'Spring 2024 – Spring 2025',
  },
  {
    title: 'AI Checkout Assistant',
    context: 'URBN hackathon',
    category: 'AI/LLM',
    description:
      'Built an LLM-powered checkout assistant to explore agentic commerce at URBN. Placed second out of 18 hackathon teams.',
    image: '🤖',
    technologies: ['LLMs', 'JavaScript', 'TypeScript', 'Vue.js', 'AI/ML APIs'],
    links: {},
    stats: {
      placement: '2nd/18',
    },
    timeframe: 'Summer 2025',
  },
  {
    title: 'Dungeon Crawler Simulation',
    context: 'Team project',
    category: 'Game Development',
    description:
      'Led a team of five developers building a 2D Android dungeon crawler in Java, with enemy logic and a persistent leaderboard.',
    image: '🎮',
    technologies: ['Java', 'Android Studio', 'Git', 'JUnit', 'Agile'],
    links: {},
    stats: {
      team: '5 devs',
      features: '10+',
    },
    timeframe: 'Fall 2023',
  },
  {
    title: 'Dynamic Payments Ordering System',
    context: 'URBN internship',
    category: 'Full Stack',
    description:
      'Designed and implemented a dynamic payment type sorting system to optimize checkout experience by intelligently ordering payment methods based on various factors.',
    image: '💳',
    technologies: ['Vue.js', 'TypeScript', 'JavaScript', 'Payment APIs'],
    links: {},
    stats: {
      impact: 'Production',
    },
    timeframe: 'Summer 2025',
  },
  {
    title: 'AWS Photo Validation System',
    context: 'CBORD internship',
    category: 'Cloud/AI',
    description:
      'Integrated AWS Rekognition to automate photo validation for campus card systems, reducing manual validation time by 50% while improving accuracy.',
    image: '📸',
    technologies: ['AWS Rekognition', 'Python', 'Java', 'AWS Lambda', 'S3', 'SQL'],
    links: {},
    stats: {
      efficiency: '50%+',
    },
    timeframe: 'Summer 2024',
  },
];
