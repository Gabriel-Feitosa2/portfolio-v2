import { SkillItem } from '../types';

export const skillsData: SkillItem[] = [
  // Frontend Core
  { name: 'React.js', category: 'frontend', level: 98, iconName: 'Atom', highlight: true },
  { name: 'TypeScript', category: 'frontend', level: 92, iconName: 'Code2', highlight: true },
  { name: 'JavaScript (ES6+)', category: 'frontend', level: 95, iconName: 'FileCode', highlight: true },
  { name: 'Vite', category: 'frontend', level: 95, iconName: 'Zap', highlight: true },
  { name: 'Tailwind CSS', category: 'frontend', level: 94, iconName: 'Palette', highlight: true },
  { name: 'HTML5 & CSS3', category: 'frontend', level: 96, iconName: 'Layout' },
  { name: 'Next.js & SSR', category: 'frontend', level: 85, iconName: 'Globe' },
  { name: 'Design Systems & a11y', category: 'frontend', level: 90, iconName: 'Eye' },

  // Mobile
  { name: 'React Native', category: 'mobile', level: 90, iconName: 'Smartphone', highlight: true },
  { name: 'Expo', category: 'mobile', level: 88, iconName: 'Boxes' },
  { name: 'Mobile UI/UX', category: 'mobile', level: 90, iconName: 'Layers' },
  { name: 'App State & Caching', category: 'mobile', level: 89, iconName: 'Database' },

  // Back-End, AI & Data
  { name: 'Node.js', category: 'backend-ai', level: 88, iconName: 'Server', highlight: true },
  { name: 'Generative AI & LLMs', category: 'backend-ai', level: 90, iconName: 'Bot', highlight: true },
  { name: 'RAG Pipelines & Search', category: 'backend-ai', level: 88, iconName: 'BrainCircuit', highlight: true },
  { name: 'REST APIs & WebSockets', category: 'backend-ai', level: 92, iconName: 'Network' },
  { name: 'Data Visualization', category: 'backend-ai', level: 90, iconName: 'BarChart3' },

  // Tools & Protocols
  { name: 'Git & GitHub', category: 'tools', level: 95, iconName: 'GitBranch', highlight: true },
  { name: 'CI/CD & DevOps Basics', category: 'tools', level: 82, iconName: 'Terminal' },
  { name: 'Testing (Jest / Vitest)', category: 'tools', level: 84, iconName: 'CheckCircle2' },
  { name: 'Figma & UI Prototyping', category: 'tools', level: 86, iconName: 'PenTool' },
];

export const softSkillsData = [
  {
    title: { pt: 'Liderança Técnica & Projetos', en: 'Technical Leadership & Project Management' },
    desc: {
      pt: 'Capacidade de coordenar demandas, orientar decisões arquiteturais e manter foco em metas estratégicas.',
      en: 'Ability to guide architecture, coordinate deliverables, and maintain sharp focus on strategic milestones.'
    },
    icon: 'Compass'
  },
  {
    title: { pt: 'Colaboração Interdisciplinar', en: 'Interdisciplinary Collaboration' },
    desc: {
      pt: 'Sinergia ágil contínua entre equipes de design, engenharia de IA, back-end e stakeholders de negócio.',
      en: 'Fluid collaboration bridging AI engineering, UI designers, back-end teams, and business stakeholders.'
    },
    icon: 'Users'
  },
  {
    title: { pt: 'Resolução de Problemas Críticos', en: 'Critical Problem Solving' },
    desc: {
      pt: 'Abordagem analítica para diagnosticar gargalos de performance, bugs complexos e desenhar soluções escaláveis.',
      en: 'Analytical approach to diagnosing performance bottlenecks, resolving edge-cases, and engineering robust solutions.'
    },
    icon: 'Cpu'
  },
  {
    title: { pt: 'Comunicação Assertiva & Eficaz', en: 'Effective & Assertive Communication' },
    desc: {
      pt: 'Facilidade em articular conceitos técnicos complexos com clareza para equipes técnicas e não-técnicas.',
      en: 'Skill in articulating intricate technical concepts clearly for both engineering and executive audiences.'
    },
    icon: 'Radio'
  },
  {
    title: { pt: 'Aprendizado Acelerado & Proatividade', en: 'Rapid Learning & Proactivity' },
    desc: {
      pt: 'Rápida assimilação de novas tecnologias, frameworks e paradigmas emergentes (ex: IA Generativa e RAG).',
      en: 'Rapid assimilation of emerging tech paradigms, frameworks, and agentic AI architectures.'
    },
    icon: 'Flame'
  },
  {
    title: { pt: 'Atenção Cirúrgica aos Detalhes', en: 'Meticulous Attention to Detail' },
    desc: {
      pt: 'Obsessão por acabamento de interface, fidelidade de protótipos, microinterações fluidas e código limpo.',
      en: 'High standards for UI fidelity, micro-interactions, responsive precision, and clean code hygiene.'
    },
    icon: 'Sparkles'
  }
];
