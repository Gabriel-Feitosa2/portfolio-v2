import { Experience } from '../types';

export const experienceData: Experience[] = [
  {
    id: 'impar-ia',
    company: 'Ímpar',
    role: {
      pt: 'Desenvolvedor Front-End Pleno — Time de IA',
      en: 'Mid-Senior Front-End Developer — AI Team',
    },
    period: {
      pt: '03/2025 – Presente',
      en: '03/2025 – Present',
    },
    location: 'Fortaleza, CE (Híbrido / Remoto)',
    badge: {
      pt: 'Missão Atual',
      en: 'Current Deployment',
    },
    description: {
      pt: 'Atuação direta na concepção e desenvolvimento de soluções com Inteligência Artificial Generativa, RAG, gamificação e visualização de big data.',
      en: 'Engineering Generative AI products, RAG pipelines, gamification engines, and large-scale data visualization dashboards.',
    },
    achievements: [
      {
        pt: 'Desenvolvimento do Gamabot: solução completa de chatbot corporativo com LLMs e RAG para recuperar dados de documentos com personas especializadas.',
        en: 'Developed Gamabot: end-to-end enterprise chatbot using LLMs and RAG for deep document querying with custom personas.',
      },
      {
        pt: 'Idealização e criação da plataforma Game Sek para criação de jogos corporativos interativos, reduzindo tempo de produção de campanhas.',
        en: 'Created Game Sek platform for corporate gamified communication, drastically cutting internal campaign launch times.',
      },
      {
        pt: 'Liderança no front-end da plataforma de benchmarking para a Vale integrada ao Gamabot, com foco em visualização de grandes volumes de dados.',
        en: 'Led front-end development for the Vale benchmarking analytics hub, delivering rapid multi-filter big data rendering.',
      }
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'LLMs / RAG', 'Node.js', 'Tailwind CSS', 'Vector Search', 'Chart Telemetry']
  },
  {
    id: 'tecnorise',
    company: 'Tecnorise',
    role: {
      pt: 'Desenvolvedor Front-End Pleno',
      en: 'Mid-Senior Front-End Developer',
    },
    period: {
      pt: '04/2024 – 02/2025',
      en: '04/2024 – 02/2025',
    },
    location: 'Fortaleza, CE',
    badge: {
      pt: 'Modernização & Mobile',
      en: 'Modernization & Mobile',
    },
    description: {
      pt: 'Liderança técnica na modernização de sistemas web legados para React e Vite e manutenção de aplicativos React Native.',
      en: 'Technical execution of legacy modernization to React + Vite and maintenance of cross-platform React Native apps.',
    },
    achievements: [
      {
        pt: 'Migração de mais de 15 telas e fluxos críticos com aumento expressivo em velocidade e experiência do usuário.',
        en: 'Migrated 15+ mission-critical views to React + Vite, drastically enhancing app speed and user experience.',
      },
      {
        pt: 'Desenvolvimento do front-end do programa de indicação de parceiros "Indicou, Fechou, Ganhou" com componentes reutilizáveis.',
        en: 'Delivered the complete frontend for the "Indicou, Fechou, Ganhou" referral reward program.',
      },
      {
        pt: 'Correção de bugs e aprimoramentos nos apps móveis de Morador, Síndico e Guarita em React Native.',
        en: 'Engineered stability updates and performance fixes across mobile applications in React Native.',
      }
    ],
    technologies: ['React', 'Vite', 'React Native', 'TypeScript', 'Tailwind CSS', 'Git', 'REST APIs']
  },
  {
    id: 'merx',
    company: 'MERX',
    role: {
      pt: 'Desenvolvedor Front-End',
      en: 'Front-End Developer',
    },
    period: {
      pt: '08/2022 – 04/2024',
      en: '08/2022 – 04/2024',
    },
    location: 'Fortaleza, CE',
    badge: {
      pt: 'Fintech & Agro ESG',
      en: 'Fintech & Agro ESG',
    },
    description: {
      pt: 'Construção de interfaces web e mobile de alto impacto para o setor agrofinanceiro com React e React Native.',
      en: 'Built high-impact web and mobile applications for agro-financial workflows using React and React Native.',
    },
    achievements: [
      {
        pt: 'Desenvolvimento do módulo de antecipação de pagamentos contratuais em estreita colaboração com times de back-end e design.',
        en: 'Delivered contract payment anticipation engine, streamlining client financial workflows.',
      },
      {
        pt: 'Criação do Relatório ESG automatizado para geração rápida de diagnósticos ambientais de propriedades rurais.',
        en: 'Engineered automated ESG analytics and reporting engine for agricultural compliance assessment.',
      },
      {
        pt: 'Adoção rigorosa de padrões de usabilidade, acessibilidade (a11y) e boas práticas de engenharia de software.',
        en: 'Enforced rigorous standards for accessibility (a11y), responsive performance, and UI usability.',
      }
    ],
    technologies: ['React', 'React Native', 'JavaScript', 'Node.js', 'CSS3', 'REST APIs', 'ESG Data']
  },
  {
    id: 'ifce',
    company: 'IFCE Maracanaú',
    role: {
      pt: 'Desenvolvedor Front-End',
      en: 'Front-End Developer & Lead',
    },
    period: {
      pt: '01/2022 – 06/2022',
      en: '01/2022 – 06/2022',
    },
    location: 'Maracanaú, CE',
    badge: {
      pt: 'Educação & Gestão',
      en: 'Institutional Systems',
    },
    description: {
      pt: 'Liderança no desenvolvimento do sistema institucional de gestão acadêmica e operacional do campus.',
      en: 'Led the development of the campus institutional administrative and academic platform.',
    },
    achievements: [
      {
        pt: 'Liderança no desenvolvimento de sistema em React para controle de matrículas, notas, frequência e bolsas.',
        en: 'Led React architecture for student admissions, grade tracking, attendance, and scholarship management.',
      },
      {
        pt: 'Criação de módulos para gestão de estoque e cardápio do restaurante acadêmico.',
        en: 'Developed inventory and meal scheduling system for the university dining hall.',
      }
    ],
    technologies: ['React', 'JavaScript', 'HTML5', 'CSS3', 'State Management']
  }
];
