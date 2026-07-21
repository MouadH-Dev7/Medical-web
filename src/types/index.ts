export interface Doctor {
  id: string;
  name: string;
  nameAr: string;
  specialization: string;
  specializationAr: string;
  department: string;
  experience: number;
  languages: string[];
  rating: number;
  reviews: number;
  bio: string;
  bioAr: string;
  image: string;
  available: boolean;
  education: string[];
  certifications: string[];
}

export interface Department {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  icon: string;
  color: string;
  doctorCount: number;
  services: string[];
}

export interface Service {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  department: string;
  icon: string;
  duration: string;
  price: string;
  features: string[];
  featuresAr: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  nameAr: string;
  role: string;
  roleAr: string;
  content: string;
  contentAr: string;
  rating: number;
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  titleAr: string;
  excerpt: string;
  excerptAr: string;
  content: string;
  contentAr: string;
  author: string;
  date: string;
  category: string;
  categoryAr: string;
  image: string;
  readTime: number;
}

export interface Appointment {
  patientName: string;
  phone: string;
  email: string;
  department: string;
  doctor: string;
  date: string;
  time: string;
  reason: string;
  notes: string;
}

export interface FAQ {
  question: string;
  questionAr: string;
  answer: string;
  answerAr: string;
}

export type Language = 'en' | 'ar';
export type Theme = 'light' | 'dark';
