export type NavigationItem = {
  id: string;
  label: string;
};

export type PortfolioLink = {
  label: string;
  href: string;
  note?: string;
  external?: boolean;
};

export type HeroMetric = {
  label: string;
  value: string;
  detail: string;
};

export type StrengthItem = {
  title: string;
  description: string;
};

export type Profile = {
  name: string;
  role: string;
  tagline: string;
  summary: string;
  location: string;
  email: string;
  availability: string;
  resumeFile: string;
  focus: string[];
  introduction: string[];
  metrics: HeroMetric[];
  strengths: StrengthItem[];
  links: PortfolioLink[];
};

export type Project = {
  title: string;
  period: string;
  summary: string;
  challenge: string;
  contributions: string[];
  stack: string[];
  outcomes: string[];
  links: PortfolioLink[];
  thumbnail?: string;
  featured: boolean;
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  description: string;
};

export type SkillGroup = {
  category: string;
  summary: string;
  skills: string[];
};

