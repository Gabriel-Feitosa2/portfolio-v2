export type Language = 'pt' | 'en';

export interface LocalizedString {
  pt: string;
  en: string;
}

export interface Project {
  id: string;
  title: string;
  category: 'ai' | 'fullstack' | 'frontend' | 'mobile';
  badge: LocalizedString;
  shortDescription: LocalizedString;
  fullDescription: LocalizedString;
  features: LocalizedString[];
  techStack: string[];
  metrics?: LocalizedString;
  demoUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  accentColor?: 'cyan' | 'purple' | 'blue' | 'emerald' | 'amber';
  date: string;
}

export interface Experience {
  id: string;
  company: string;
  role: LocalizedString;
  period: LocalizedString;
  location: string;
  badge?: LocalizedString;
  description: LocalizedString;
  achievements: LocalizedString[];
  technologies: string[];
}

export interface SkillItem {
  name: string;
  category: 'frontend' | 'mobile' | 'backend-ai' | 'tools' | 'softskills';
  level: number; // 0 - 100
  iconName: string;
  highlight?: boolean;
}

export interface Accolade {
  id: string;
  type: 'education' | 'award' | 'language';
  title: LocalizedString;
  institution: string;
  period?: string;
  description: LocalizedString;
  badge?: LocalizedString;
  iconName: string;
}
