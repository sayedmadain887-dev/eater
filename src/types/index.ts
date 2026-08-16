export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'customer' | 'admin';
  avatar?: string;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: 'windows' | 'doors' | 'glass' | 'safety-glass' | 'accessories' | 'plisse';
  sector?: string;
  description: string;
  dimensions?: {
    width?: number;
    height?: number;
  };
  glassThickness?: string;
  glassType?: string;
  accessories?: string[];
  colors?: string[];
  panels?: number;
  openingType?: string;
  plisse?: boolean;
  images: string[];
  video?: string;
  features?: string[];
  notes?: string;
  price?: number;
  isActive: boolean;
  createdAt: string;
}

export interface Sector {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
  features: string[];
  applications: string[];
  relatedProducts: string[];
  gallery: string[];
  video?: string;
  isActive: boolean;
}

export interface Service {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  image: string;
  features: string[];
  isActive: boolean;
}

export interface Project {
  id: string;
  name: string;
  slug: string;
  type: string;
  area: string;
  location: string;
  description: string;
  images: string[];
  videos?: string[];
  windows?: number;
  doors?: number;
  glass?: string;
  sector?: string;
  accessories?: string[];
  plisse?: boolean;
  materials?: string[];
  notes?: string;
  isActive: boolean;
  createdAt: string;
}

export interface InspectionRequest {
  id: string;
  name: string;
  phone: string;
  area: string;
  serviceType: string;
  dimensions?: string;
  description: string;
  images?: string[];
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface MaintenanceRequest {
  id: string;
  name: string;
  phone: string;
  area: string;
  serviceType: string;
  description: string;
  images?: string[];
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface VisitBooking {
  id: string;
  name: string;
  phone: string;
  visitReason: string;
  preferredDate: string;
  preferredTime: string;
  notes?: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface Review {
  id: string;
  name: string;
  avatar?: string;
  rating: number;
  comment: string;
  project?: string;
  isActive: boolean;
  createdAt: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  isActive: boolean;
}

export interface Media {
  id: string;
  url: string;
  type: 'image' | 'video';
  name: string;
  size?: number;
  createdAt: string;
}

export interface SiteSettings {
  brandName: string;
  logo?: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  workingHours: {
    day: string;
    hours: string;
  }[];
  socialMedia: {
    facebook?: string;
    instagram?: string;
    youtube?: string;
    tiktok?: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}
