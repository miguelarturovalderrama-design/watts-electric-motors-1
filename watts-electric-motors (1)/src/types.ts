/**
 * Types for Watts Electric Motors Application
 */

export interface MotorService {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: string;
  features: string[];
  specs: { label: string; value: string }[];
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "repair" | "diagnostics" | "parts" | "maintenance";
  description: string;
  beforeImage: string;
  afterImage: string;
  specifications: string;
}

export interface Metric {
  id: string;
  value: number;
  suffix: string;
  label: string;
  icon: string;
}

export interface Testimony {
  id: string;
  name: string;
  rating: number;
  text: string;
  time: string;
  opinionsCountText?: string;
  likes?: number;
  translated?: boolean;
  avatarColor?: string;
  avatar?: string;
  company?: string;
  role?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface ChatMessage {
  role: "user" | "model";
  content: string;
  timestamp: Date;
}
