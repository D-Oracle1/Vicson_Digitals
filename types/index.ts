export interface Service {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  process: string;
  images: string[];
  seoTitle?: string | null;
  seoDescription?: string | null;
  published: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  client: string;
  industry: string;
  timeline: string;
  challenge: string;
  solution: string;
  results: string;
  images: string[];
  technologies: string[];
  seoTitle?: string | null;
  seoDescription?: string | null;
  published: boolean;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  heroImage?: string | null;
  tags: string[];
  seoTitle?: string | null;
  seoDescription?: string | null;
  published: boolean;
  publishDate: Date;
  authorId: string;
  author?: {
    username: string;
    email: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface Testimonial {
  id: string;
  clientName: string;
  role: string;
  organization: string;
  quote: string;
  image?: string | null;
  projectLink?: string | null;
  published: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo?: string | null;
  linkedin?: string | null;
  order: number;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  organization?: string | null;
  serviceInterest?: string | null;
  message: string;
  status: 'NEW' | 'IN_PROGRESS' | 'CLOSED';
  receivedAt: Date;
  updatedAt: Date;
}

export interface Settings {
  id: string;
  siteTitle: string;
  tagline: string;
  primaryColor: string;
  secondaryColor: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  rcNumber: string;
  logo?: string | null;
  heroImage?: string | null;
  heroTitle: string;
  heroSubtitle: string;
  defaultMetaDescription: string;
  createdAt: Date;
  updatedAt: Date;
}
