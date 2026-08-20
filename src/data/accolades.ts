import { Accolade } from '../types';

export const accoladesData: Accolade[] = [
  {
    id: 'unifor-degree',
    type: 'education',
    title: {
      pt: 'Análise e Desenvolvimento de Sistemas',
      en: 'Analysis and Systems Development',
    },
    institution: 'UNIFOR (Universidade de Fortaleza)',
    period: '2022 – 2025',
    description: {
      pt: 'Formação superior com foco em engenharia de software, modelagem de sistemas, algoritmos, arquitetura web moderna e bancos de dados.',
      en: 'Higher education focused on software engineering, distributed systems, algorithms, modern web architecture, and databases.',
    },
    badge: {
      pt: 'Graduação Superior',
      en: 'Higher Degree',
    },
    iconName: 'GraduationCap'
  },
  {
    id: 'solar-hackathon',
    type: 'award',
    title: {
      pt: '4º Lugar & Menção Honrosa // Hackathon Solar Coca-Cola',
      en: '4th Place & Honorable Mention // Solar Coca-Cola Hackathon',
    },
    institution: 'Solar Coca-Cola Brasil',
    period: '2023',
    description: {
      pt: 'Desenvolvimento em ritmo acelerado de uma solução inovadora para otimização logística e experiência do cliente, destacando-se entre dezenas de equipes participantes.',
      en: 'Rapid-paced engineering of an innovative digital solution for logistics optimization and customer experience, recognized among dozens of competitive teams.',
    },
    badge: {
      pt: 'Prêmio de Inovação',
      en: 'Innovation Laureate',
    },
    iconName: 'Trophy'
  },
  {
    id: 'english-advanced',
    type: 'language',
    title: {
      pt: 'Inglês // Avançado (C1/Proficiente)',
      en: 'English // Advanced (C1/Proficient)',
    },
    institution: 'Fluência Técnica & Profissional',
    description: {
      pt: 'Capacidade plena de leitura de documentações técnicas complexas, escrita de código/documentação e comunicação fluida em ambientes globais.',
      en: 'Full technical and conversational fluency for global engineering collaboration, architectural reviews, and documentation.',
    },
    badge: {
      pt: 'Comunicação Global',
      en: 'Global Telemetry',
    },
    iconName: 'Globe2'
  },
  {
    id: 'portuguese-native',
    type: 'language',
    title: {
      pt: 'Português // Nativo',
      en: 'Portuguese // Native',
    },
    institution: 'Língua Materna',
    description: {
      pt: 'Excelente articulação verbal e escrita, redação técnica e liderança em projetos locais e regionais.',
      en: 'Native proficiency with strong technical articulation, documentation, and interpersonal clarity.',
    },
    badge: {
      pt: 'Nativo',
      en: 'Native Speaker',
    },
    iconName: 'MessageSquare'
  }
];
