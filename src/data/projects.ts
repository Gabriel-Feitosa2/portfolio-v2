import { Project } from '../types';

export const projectsData: Project[] = [
  {
    id: 'gamabot-ai',
    title: 'Gamabot // Enterprise AI & RAG Assistant',
    category: 'ai',
    badge: {
      pt: 'IA & RAG Corporativo',
      en: 'Enterprise AI & RAG',
    },
    shortDescription: {
      pt: 'Solução completa de chatbot corporativo utilizando LLMs e RAG para recuperar informações de documentos internos com agentes/personas especializados.',
      en: 'Enterprise conversational AI platform powered by LLMs and RAG for deep document intelligence and customized domain-specific personas.',
    },
    fullDescription: {
      pt: 'O Gamabot é um ecossistema inteligente de suporte e recuperação de conhecimento empresarial. Ele combina modelos de linguagem avançados (LLMs) com pipelines de RAG (Retrieval-Augmented Generation), permitindo o upload de múltiplos formatos de arquivos e a criação de personas/agentes dedicados para cada departamento, garantindo respostas altamente contextuais, seguras e precisas.',
      en: 'Gamabot is an intelligent corporate knowledge retrieval ecosystem. It leverages cutting-edge LLMs with RAG pipelines, enabling multi-format document ingestion and dynamic persona specialization for diverse business units, delivering precise, contextualized, and compliant intelligence.',
    },
    features: [
      {
        pt: 'Pipeline RAG integrado para indexação e consulta em tempo real de documentos corporativos.',
        en: 'Integrated RAG pipeline for real-time document indexing and semantic retrieval.',
      },
      {
        pt: 'Módulo de personas e agentes customizados por contexto de negócio.',
        en: 'Customizable AI personas and agents tailored for distinct enterprise scenarios.',
      },
      {
        pt: 'Interface conversacional futurista e responsiva com streaming de respostas por token.',
        en: 'Futuristic and responsive conversational UI featuring low-latency token streaming.',
      },
      {
        pt: 'Controle de acesso granular e proteção de dados confidenciais.',
        en: 'Granular access control and enterprise-grade data privacy enforcement.',
      }
    ],
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'LLM / RAG', 'Node.js', 'Vector Search'],
    metrics: {
      pt: '+70% de agilidade no acesso ao conhecimento interno',
      en: '+70% boost in corporate knowledge retrieval speed',
    },
    featured: true,
    accentColor: 'cyan',
    date: '2025',
  },
  {
    id: 'game-sek',
    title: 'Game Sek // Plataforma de Gamificação',
    category: 'fullstack',
    badge: {
      pt: 'Gamificação & Engajamento',
      en: 'Gamification Engine',
    },
    shortDescription: {
      pt: 'Plataforma para criação de jogos corporativos interativos, aumentando o engajamento e retenção de mensagens-chave com arquitetura autônoma.',
      en: 'Interactive corporate gamification platform designed to supercharge employee engagement, training retention, and autonomous campaign creation.',
    },
    fullDescription: {
      pt: 'Idealização e desenvolvimento completo da plataforma Game Sek, aplicando gamificação à comunicação interna corporativa. A arquitetura foi estruturada para permitir que equipes internas criem, publiquem e gerenciem novos jogos sem necessidade de intervenção técnica contínua, reduzindo drasticamente o tempo de produção de campanhas.',
      en: 'Conceptualization and full-stack engineering of the Game Sek platform, infusing gamified mechanics into internal corporate communication. Built with a modular engine that empowers teams to configure and launch interactive games autonomously, reducing campaign turnaround time.',
    },
    features: [
      {
        pt: 'Construtor no-code/low-code de dinâmicas e quizzes gamificados.',
        en: 'No-code/low-code builder for dynamic interactive quizzes and games.',
      },
      {
        pt: 'Motor de renderização leve com feedback visual e sonoro em tempo real.',
        en: 'Lightweight UI engine delivering instant audio-visual feedback.',
      },
      {
        pt: 'Dashboards analíticos de engajamento, assertividade e ranking de colaboradores.',
        en: 'Analytical dashboards tracking engagement rates, accuracy, and leaderboards.',
      },
      {
        pt: 'Design totalmente responsivo para desktop e dispositivos móveis.',
        en: 'Fully responsive fluid interface tailored for desktop and mobile.',
      }
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'State Management', 'Gamification Mechanics'],
    metrics: {
      pt: '-60% no tempo de criação de novas campanhas internas',
      en: '-60% reduction in production time for internal campaigns',
    },
    featured: true,
    accentColor: 'purple',
    date: '2025',
  },
  {
    id: 'vale-benchmarking',
    title: 'Vale // Big Data Benchmarking Hub',
    category: 'frontend',
    badge: {
      pt: 'Visualização de Dados & IA',
      en: 'Big Data & Telemetry',
    },
    shortDescription: {
      pt: 'Solução de benchmarking integrada ao ecossistema Gamabot com foco na visualização, filtragem avançada e análise de grandes volumes de dados para a Vale.',
      en: 'High-throughput benchmarking and big-data visualization dashboard integrated into the Gamabot ecosystem for Vale enterprise operations.',
    },
    fullDescription: {
      pt: 'Liderança no desenvolvimento front-end da plataforma de benchmarking para a Vale. Construção de uma interface extremamente otimizada com gráficos interativos, filtros multi-dimensionais e mecanismos de busca rápida. Em sinergia com o back-end, foram implementadas estruturas de dados eficientes para garantir máxima fluidez na navegação de grandes massas de dados.',
      en: 'Led front-end development of the benchmarking analytics engine for Vale. Designed and delivered a high-performance UI featuring multi-dimensional filtering, interactive chart telemetry, and sub-second query rendering for high-volume datasets.',
    },
    features: [
      {
        pt: 'Visualização interativa de métricas complexas com gráficos dinâmicos.',
        en: 'Interactive visualization of complex performance telemetry and metrics.',
      },
      {
        pt: 'Filtros combinatórios instantâneos e busca fuzzy otimizada.',
        en: 'Instant combinatory filters and optimized fuzzy search algorithms.',
      },
      {
        pt: 'Arquitetura de virtualização de dados para renderização sem travamentos.',
        en: 'Virtual rendering architecture for lag-free exploration of heavy datasets.',
      }
    ],
    techStack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Chart.js / D3', 'REST API Optimization'],
    metrics: {
      pt: 'Sub-segundo no carregamento de análises complexas',
      en: 'Sub-second rendering across complex comparative datasets',
    },
    featured: true,
    accentColor: 'blue',
    date: '2025',
  },
  {
    id: 'merx-esg-platform',
    title: 'MERX // ESG Intelligence & Analytics',
    category: 'fullstack',
    badge: {
      pt: 'ESG & Decisão Estratégica',
      en: 'ESG & Data Analytics',
    },
    shortDescription: {
      pt: 'Relatório ESG automatizado para geração rápida de diagnósticos das propriedades dos produtores e módulo de antecipação de pagamentos contratuais.',
      en: 'Automated ESG reporting engine providing fast agricultural asset diagnostics and integrated contract payment anticipation workflows.',
    },
    fullDescription: {
      pt: 'Desenvolvimento e evolução de interfaces web e mobile com React e React Native na MERX. Destaque para a concepção do Relatório ESG automatizado, que permitiu aos produtores rurais visualizar diagnósticos ambientais e sociais das suas propriedades, facilitando a obtenção de crédito e tomadas de decisão estratégicas.',
      en: 'Engineered web and mobile digital solutions at MERX using React and React Native. Spearheaded the automated ESG reporting system for agricultural producers, providing real-time compliance diagnostics and streamlined financing workflows.',
    },
    features: [
      {
        pt: 'Geração automatizada de relatórios em PDF e dashboards interativos.',
        en: 'Automated generation of PDF audit reports and interactive dashboards.',
      },
      {
        pt: 'Módulo financeiro seguro para antecipação de recebíveis e contratos.',
        en: 'Secure financial module for contract discounting and payment anticipation.',
      },
      {
        pt: 'Interface focada em acessibilidade (a11y) e usabilidade no campo.',
        en: 'Interface centered around high usability and a11y standards for field operations.',
      }
    ],
    techStack: ['React', 'React Native', 'TypeScript', 'Node.js', 'Tailwind CSS', 'ESG Analytics'],
    metrics: {
      pt: '+45% de agilidade na emissão de laudos de sustentabilidade',
      en: '+45% efficiency in sustainability diagnostic workflows',
    },
    featured: false,
    accentColor: 'emerald',
    date: '2023 - 2024',
  },
  {
    id: 'tecnorise-migration',
    title: 'Tecnorise // Modernização de Ecossistema & Mobile',
    category: 'frontend',
    badge: {
      pt: 'Migração Vite & Performance',
      en: 'Vite Migration & React',
    },
    shortDescription: {
      pt: 'Migração de mais de 15 telas críticas para React + Vite, programa "Indicou, Fechou, Ganhou" e melhorias nos apps móveis de condomínio.',
      en: 'Modernization of 15+ legacy screens to React + Vite, partner referral portal development, and mobile app performance enhancements.',
    },
    fullDescription: {
      pt: 'Responsável pela migração arquitetural de sistemas legados para React e Vite, reduzindo o tempo de build e carregamento. Criação do front-end do programa de indicação de parceiros "Indicou, Fechou, Ganhou" com componentes modulares e suporte aos apps mobile de Morador, Síndico e Guarita em React Native.',
      en: 'Led the architectural migration of legacy systems to modern React and Vite, achieving drastic reductions in bundle size and load latency. Developed the partner referral system "Indicou, Fechou, Ganhou" and optimized resident/security mobile apps.',
    },
    features: [
      {
        pt: 'Refatoração e migração de 15+ telas críticas para arquitetura moderna.',
        en: 'Refactored and migrated 15+ mission-critical views to modular React.',
      },
      {
        pt: 'Componentização escalável com Storybook e TypeScript.',
        en: 'Scalable UI component design with TypeScript and clean design tokens.',
      },
      {
        pt: 'Otimização de rotas, caching e estabilidade em React Native.',
        en: 'Optimized routing, client caching, and crash reduction in React Native apps.',
      }
    ],
    techStack: ['React', 'Vite', 'React Native', 'TypeScript', 'Tailwind CSS', 'State Management'],
    metrics: {
      pt: '15+ Telas modernizadas com ganho de 3x em performance',
      en: '15+ Core views modernized with a 3x boost in speed',
    },
    featured: false,
    accentColor: 'amber',
    date: '2024 - 2025',
  },
  {
    id: 'ifce-campus-system',
    title: 'IFCE // Núcleo de Gestão Acadêmica & Operacional',
    category: 'fullstack',
    badge: {
      pt: 'Gestão Institucional',
      en: 'Institutional Management',
    },
    shortDescription: {
      pt: 'Liderança no desenvolvimento de sistema para gestão de matrículas, notas, frequência, bolsas acadêmicas e controle de estoque do restaurante.',
      en: 'Led front-end development for institutional campus management: academic records, enrollment, scholarship tracking, and cafeteria operations.',
    },
    fullDescription: {
      pt: 'Sistema integrado construído com React para gerenciar todas as operações acadêmicas e administrativas do campus. Incluiu módulos para controle de bolsas estudantis, notas, diário eletrônico e gestão de estoque e cardápio do restaurante acadêmico.',
      en: 'Integrated institutional platform engineered with React to manage academic and campus operations. Included custom modules for student scholarships, grading registers, and cafeteria inventory management.',
    },
    features: [
      {
        pt: 'Painel administrativo para controle unificado de alunos e turmas.',
        en: 'Administrative control center for unified student and course tracking.',
      },
      {
        pt: 'Módulo de controle de estoque e cardápio de restaurante acadêmico.',
        en: 'Inventory and menu management module for campus dining facilities.',
      }
    ],
    techStack: ['React', 'JavaScript', 'CSS3', 'Node.js', 'REST API'],
    metrics: {
      pt: 'Atendimento e gestão otimizados para centenas de estudantes',
      en: 'Optimized operations and services for hundreds of students',
    },
    featured: false,
    accentColor: 'cyan',
    date: '2022',
  }
];
