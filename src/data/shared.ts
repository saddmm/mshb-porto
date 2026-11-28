import type { SharedData } from './types';

export const sharedData: SharedData = {
  person: {
    fullName: 'Muhammad Saddam Heykal Bustomy',
    monogram: 'MSHB',
    rolePrimary: 'SOFTWARE ENGINEER',
    roleSecondary: 'BACKEND SYSTEMS / DESKTOP APPS / HARDWARE INTEGRATION',
    country: 'INDONESIA',
    city: 'Pasuruan',
    email: 'sadam.abc25@gmail.com',
    githubUser: 'saddmm',
    githubUrl: 'https://github.com/saddmm',
    linkedinUser: 'saddmm',
    linkedinUrl: 'https://linkedin.com/in/saddmm',
    cvUrl: 'https://drive.google.com/file/d/1sk4qSQb4lak1Ixl0CjRDJoxGf9CnWtaI/view?usp=drivesdk',
  },
  education: {
    degree: 'S1 Informatika',
    institution: 'Universitas Muhammadiyah Sidoarjo',
    gpa: '3.80 / 4.00',
    program: 'Bangkit Academy 2024, Cloud Computing Learning Path',
  },
  experiences: [
    {
      id: 'EXP-01',
      period: '2026.02 - 2026.10',
      company: 'Fingerspot.io',
      role: 'Programmer',
      systemCategory: 'IoT Device Middleware & Biometric Attendance Platform',
    },
    {
      id: 'EXP-02',
      period: '2025.04 - 2025.07',
      company: 'PT. Era Kita Indonesia',
      role: 'QA Engineer & Backend Developer',
      systemCategory: 'Public Transit Real-time Bus Tracking Service',
    },
  ],
  caseStudies: [
    {
      id: 'posyandu-api-service',
      num: '01',
      name: 'Posyandu API Service',
      category: 'Public Health Backend & Child Growth Calculator',
      year: '2024',
      layout: 'split',
      stack: ['Go (Fiber)', 'MySQL', 'GORM', 'JWT', 'Docker', 'Linux VPS'],
      diagram: {
        width: 820,
        height: 230,
        nodes: [
          { id: 'client', x: 20, y: 81, w: 155, h: 68 },
          { id: 'gateway', x: 265, y: 81, w: 170, h: 68 },
          { id: 'engine', x: 545, y: 24, w: 255, h: 68 },
          { id: 'db', x: 545, y: 138, w: 255, h: 68 },
        ],
        edges: [
          { from: 'client', to: 'gateway', style: 'solid' },
          { from: 'gateway', to: 'engine', style: 'solid' },
          { from: 'gateway', to: 'db', style: 'solid' },
        ],
      },
    },
    {
      id: 'chatbot-academic',
      num: '02',
      name: 'Chatbot Academic',
      category: 'Campus Q&A Assistant & Local AI',
      year: '2025',
      layout: 'wide',
      stack: ['Python', 'LangGraph', 'Ollama', 'Vector Storage', 'FastAPI', 'React.js'],
      diagram: {
        width: 860,
        height: 245,
        nodes: [
          { id: 'ui', x: 20, y: 88, w: 155, h: 68 },
          { id: 'graph', x: 265, y: 88, w: 195, h: 68 },
          { id: 'vector', x: 560, y: 24, w: 280, h: 68 },
          { id: 'llm', x: 560, y: 152, w: 280, h: 68 },
        ],
        edges: [
          { from: 'ui', to: 'graph', style: 'solid' },
          { from: 'graph', to: 'vector', style: 'dashed' },
          { from: 'vector', to: 'llm', style: 'solid' },
          { from: 'graph', to: 'llm', style: 'solid' },
        ],
      },
    },
    {
      id: 'eyecon-api',
      num: '03',
      name: 'EYECON API',
      category: 'Eye Photo Screening API',
      year: '2024',
      layout: 'inverted',
      repoUrl: 'https://github.com/EYECON-Capstone',
      stack: ['Node.js', 'Express.js', 'TensorFlow.js', 'Google Cloud Run', 'Docker'],
      diagram: {
        width: 900,
        height: 200,
        nodes: [
          { id: 'mobile', x: 16, y: 66, w: 156, h: 68 },
          { id: 'express', x: 250, y: 66, w: 176, h: 68 },
          { id: 'tfjs', x: 504, y: 66, w: 176, h: 68 },
          { id: 'result', x: 752, y: 66, w: 132, h: 68 },
        ],
        edges: [
          { from: 'mobile', to: 'express', style: 'solid' },
          { from: 'express', to: 'tfjs', style: 'solid' },
          { from: 'tfjs', to: 'result', style: 'solid' },
        ],
      },
    },
  ],
  skills: [
    {
      number: '01',
      title: 'LANGUAGES',
      skills: ['Go', 'TypeScript', 'JavaScript', 'Python', 'PHP', 'C#', 'SQL'],
    },
    {
      number: '02',
      title: 'APPLICATION LAYER',
      skills: ['React.js', 'Electron.js', 'Next.js', 'Tailwind CSS', 'HTML5/CSS3'],
    },
    {
      number: '03',
      title: 'BACKEND & RUNTIME',
      skills: ['Go Fiber', 'Go Gin', 'Express.js', 'ASP.NET Core', 'Laravel', 'Node.js', 'PocketBase'],
    },
    {
      number: '04',
      title: 'MESSAGING & COMMUNICATION',
      skills: ['NATS JetStream', 'GraphQL', 'REST API', 'WebSocket', 'gRPC', 'Firebase Cloud Messaging (FCM)'],
    },
    {
      number: '05',
      title: 'DATABASE & STORAGE',
      skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Google Cloud Firestore', 'SQLite', 'AWS S3 / MinIO'],
    },
    {
      number: '06',
      title: 'CLOUD & INFRASTRUCTURE',
      skills: ['Google Cloud Platform (GCP)', 'Google Cloud Run', 'Docker', 'Linux Server (Ubuntu/Debian)', 'Nginx Reverse Proxy'],
    },
    {
      number: '07',
      title: 'ENGINEERING TOOLS',
      skills: ['Git', 'Postman', 'OpenCode', '9router', 'Agent CLI', 'Atlas DB Migrations', 'Bitbucket Pipelines'],
    },
  ],
};
