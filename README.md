# 🚀 Orbital Portfolio // Gabriel Pereira Feitosa

Um site de portfólio moderno, responsivo e com temática espacial futurista (Sci-Fi / Space HUD), construído com **React**, **Vite**, **TypeScript** e **Tailwind CSS**.

---

## ✨ Funcionalidades Principais

- 🌌 **Visual Espacial Futurista**: Fundo animado de campo estelar (Canvas 2D de alta performance), nebulosas cósmicas, estrelas cadentes, painéis translúcidos em glassmorphism, HUD telemetry badges e efeitos de neon cyber.
- 🌐 **Internacionalização Automática (i18n)**:
  - Detecta automaticamente o idioma do navegador (`pt` ou `en`).
  - Botão de alternância manual rápida (`PT / EN`) no cabeçalho com persistência em `localStorage`.
- 🛰️ **Showcase Modular de Projetos**:
  - Filtros interativos por categoria (**Todas**, **IA & RAG**, **Full Stack**, **Mobile**, **Front-End**).
  - Modal detalhado de estudos de caso para cada projeto.
  - Estrutura de dados modular em `src/data/projects.ts` para adicionar ou editar novos projetos com facilidade.
- 🛸 **Registro Cronológico de Missões (Experiência)**:
  - Linha do tempo interativa com histórico na **Ímpar (Time de IA)**, **Tecnorise**, **MERX** e **IFCE**.
  - Accordion expansível com entregas, impacto e stacks utilizadas.
- ⚡ **Arsenal Tecnológico (Habilidades)**:
  - Barras de telemetria energética animadas por nível de proficiência.
  - Matriz de competências interpessoais e liderança.
- 🏆 **Formação & Reconhecimento**:
  - Graduação na **UNIFOR** e 4º Lugar / Menção Honrosa no **Hackathon da Solar Coca-Cola**.
- 📡 **Terminal de Transmissão (Contato)**:
  - Cópia instantânea de e-mail com feedback tátil e visual.
  - Links diretos para LinkedIn e GitHub.
  - Formulário com animações de envio e feedback cósmico.
- 🔊 **Efeitos Sonoros Sci-Fi (Opcionais)**:
  - Efeitos sintetizados nativamente via Web Audio API (sem downloads externos pesados) com botão de mudo no topo.

---

## 🛠️ Como Executar Localmente

1. **Instalar dependências**:
   ```bash
   npm install
   ```

2. **Iniciar o servidor de desenvolvimento**:
   ```bash
   npm run dev
   ```
   Acesse [http://localhost:3000](http://localhost:3000) no seu navegador.

3. **Gerar build de produção**:
   ```bash
   npm run build
   ```

4. **Visualizar build de produção**:
   ```bash
   npm run preview
   ```

---

## 📂 Como Adicionar / Editar Projetos no Showcase

Para incluir seus próprios projetos, basta abrir o arquivo [`src/data/projects.ts`](file:///d:/projetos/portfolio/src/data/projects.ts) e adicionar um novo objeto ao array `projectsData`:

```typescript
{
  id: 'meu-novo-projeto',
  title: 'Nome do Projeto',
  category: 'ai' | 'fullstack' | 'frontend' | 'mobile',
  badge: {
    pt: 'IA & Automação',
    en: 'AI & Automation',
  },
  shortDescription: {
    pt: 'Breve resumo do projeto para o card...',
    en: 'Brief summary of the project for the card...',
  },
  fullDescription: {
    pt: 'Descrição detalhada para a janela modal...',
    en: 'Detailed description for the modal window...',
  },
  features: [
    { pt: 'Funcionalidade 1', en: 'Feature 1' },
    { pt: 'Funcionalidade 2', en: 'Feature 2' },
  ],
  techStack: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS'],
  metrics: {
    pt: '+50% em performance',
    en: '+50% in performance',
  },
  demoUrl: 'https://seusite.com',
  githubUrl: 'https://github.com/Gabriel-Feitosa2/repo',
  featured: true,
  accentColor: 'cyan', // 'cyan' | 'purple' | 'blue' | 'emerald' | 'amber'
  date: '2025',
}
```

---

## 👨‍🚀 Autor

**Gabriel Pereira Feitosa**
- 📍 Fortaleza, CE - Brasil
- 📧 [gabrielfeitosa4228@gmail.com](mailto:gabrielfeitosa4228@gmail.com)
- 💼 [LinkedIn](https://www.linkedin.com/in/gabriel-feitosa-b02b70186/)
- 🐙 [GitHub](https://github.com/Gabriel-Feitosa2)
