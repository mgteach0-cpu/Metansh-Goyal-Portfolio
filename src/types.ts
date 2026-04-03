export type Category = 
  | 'UI/UX Design' 
  | 'Branding & Logo' 
  | 'Social Media & Marketing' 
  | 'Packaging Design' 
  | 'Other Creative Work';

export interface Project {
  id: string;
  title: string;
  category: Category;
  thumbnail: string;
  shortDescription: string;
  overview: string;
  client?: string;
  problem: string;
  process: string[];
  tools: string[];
  outcome: string;
  images: string[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  description?: string;
}
