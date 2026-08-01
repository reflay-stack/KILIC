export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  features: string[];
  startingPrice?: string;
  tag: string;
  isEmergency?: boolean;
  imageUrl?: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  serviceType: string;
  comment: string;
  verified: boolean;
}

export interface InterventionCity {
  name: string;
  postalCode: string;
  distanceKm: number;
  estTimeMin: number;
  isMain?: boolean;
}

export interface BeforeAfterProject {
  id: string;
  title: string;
  category: string;
  location: string;
  description: string;
  beforeImg: string;
  afterImg: string;
  beforeLabel: string;
  afterLabel: string;
  highlights: string[];
}

export interface QuoteFormData {
  fullName: string;
  phone: string;
  email?: string;
  city: string;
  serviceType: string;
  urgencyLevel: '24_7' | 'today' | 'within_week' | 'planning';
  description: string;
}
