export type SkillLevel = 'Beginner' | 'Intermediate' | 'Exploring';

export type SkillCategory = 'Programming Languages' | 'Web Development' | 'Additional Interests';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  level: SkillLevel;
  progress: number;
  note: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  label: string;
  description: string;
  technologies: string[];
  imageUrl: string | null;
  githubUrl: string;
  liveDemoUrl: string;
  isPlaceholder: boolean;
}

export interface BasketballPhoto {
  id: string;
  title: string;
  caption: string;
  imageUrl: string;
  isUserUpload: boolean;
}

export interface PortfolioData {
  profile: {
    name: string;
    brandShort: string;
    roleLine: string;
    tagline: string;
    locationLabel: string;
    heroPhotoUrl: string | null;
    aboutPhotoUrl: string | null;
    aboutParagraphs: string[];
  };
  education: {
    institution: string;
    degree: string;
    status: string;
    academicYear: string;
    graduationYear: string;
    grade: string;
    coursework: string[];
  };
  skills: SkillItem[];
  projects: ProjectItem[];
  basketball: {
    headline: string;
    description: string;
    highlights: {
      title: string;
      text: string;
    }[];
    gallery: BasketballPhoto[];
  };
  contact: {
    email: string;
    linkedin: string;
    github: string;
    instagram: string;
    availabilityNote: string;
  };
  resume: {
    fileName: string | null;
    dataUrl: string | null;
    uploadedAt: string | null;
  };
}
