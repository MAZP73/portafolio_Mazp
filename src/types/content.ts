export interface Link {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  year: number;
  images: string[];
  description: string;
  highlights?: string[];
  technologies: string[];
  links: Link[];
}
