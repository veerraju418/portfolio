export interface Skill {
  name: string;
  icon?: string;
}

export interface SkillCategory {
  name: string;
  icon?: string;
  skills: Skill[];
}

export interface Achievement {
  icon: string;
  number: string;
  label: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  location: string;
  achievements: string[];
  technologies?: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  image?: string;
  github?: string;
  liveDemo?: string;
  featured?: boolean;
  features?: string[];
}

export interface Strength {
  icon: string;
  title: string;
  description: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  label: string;
}

export interface PortfolioData {
  name: string;
  title: string;
  tagline: string;
  email: string;
  phone: string;
  linkedin: string;
  github?: string;
  summary: string;
  skills: SkillCategory[];
  experience: ExperienceItem[];
  projects: Project[];
  achievements: Achievement[];
  strengths: Strength[];
  socialLinks: SocialLink[];
}
