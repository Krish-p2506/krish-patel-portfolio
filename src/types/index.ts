/**
 * ============================================================================
 * PORTFOLIO DATA TYPES & INTERFACES
 * ============================================================================
 * These types define the structure for all configurable portfolio content.
 */

export type SkillCategory =
  | 'Programming'
  | 'Web Development'
  | 'Data / AI / ML'
  | 'Database & Tools';

export type ProjectCategory =
  | 'Web'
  | 'Data Science'
  | 'Machine Learning'
  | 'AI'
  | 'Data Analytics'
  | 'Full-Stack';

export type ExperienceType = 'Internship' | 'Full-time' | 'Apprenticeship' | 'Contract';

/**
 * Individual skill representation
 */
export interface SkillItem {
  name: string;
  category: SkillCategory;
  description: string;
  iconName: string;
  color: string;
  highlight?: boolean;
}

/**
 * Internship and industry work experience item
 */
export interface Internship {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  keyAchievement?: string;
  companyLogo?: string;
  type: ExperienceType;
}

/**
 * Highlighted feature item displayed on project cards
 */
export interface ProjectFeatureHighlight {
  title: string;
  description: string;
  icon: string;
}

export type ProjectVisualTheme = 'ai' | 'analytics' | 'healthcare';

/**
 * Portfolio project item
 */
export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel?: string;
  context?: string;
  shortDescription?: string;
  description: string;
  problemStatement: string;
  solution: string;
  objectives?: string[];
  roles?: string[];
  features: string[];
  featureHighlights?: ProjectFeatureHighlight[];
  implementationDetails?: string[];
  learnings?: string[];
  technologies: string[];
  image?: string;
  imageFit?: 'cover' | 'contain';
  visualTheme?: ProjectVisualTheme;
  githubUrl?: string;
  githubLabel?: string;
  liveUrl?: string;
  liveLabel?: string;
  note?: string;
  featured: boolean;
  metrics?: string;
}

/**
 * Social media & professional networks item
 */
export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  tooltip: string;
}

/**
 * Personal profile, about, education, stats & general configurations
 */
export interface ProfileConfig {
  name: string;
  logoText: string;
  roleBadge: string;
  heroTagline: string;
  typewriterWords: string[];
  heroAvatar: string;
  aboutAvatar: string;
  aboutGreeting: string;
  aboutParagraphs: string[];
  education: {
    degree: string;
    institution: string;
    year: string;
    gpa?: string;
    specialization: string;
  };
  careerInterests: string[];
  goals: string;
  stats: {
    label: string;
    value: number;
    suffix: string;
    description: string;
  }[];
  contactEmail: string;
  location: string;
  availableForWork: boolean;
  statusText: string;
  resume: {
    downloadUrl: string;
    previewTitle: string;
    focusAreas: string;
    verifiedQualifications: string;
  };
}
