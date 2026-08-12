export interface PackageItem {
  id: string;
  name: string;
  badge?: string;
  tagline: string;
  idealFor: string;
  estimatedSqFt: string;
  priceEstimate?: string;
  features: string[];
  isPopular?: boolean;
}

export interface FinishOption {
  id: string;
  name: string;
  category: 'Charcoal' | 'Graphite' | 'Olive' | 'Slate' | 'Sandstone' | 'Custom';
  hexColor: string;
  secondaryHex: string;
  accentHex?: string;
  description: string;
  flakeType: string;
  shineLevel: string;
  imageUrl: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'SINGLE GARAGE' | 'DOUBLE GARAGE' | 'TRIPLE GARAGE' | 'AUTOMOTIVE' | 'PREMIUM FINISHES';
  finishUsed: string;
  carModel?: string;
  location: string;
  imageUrl: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  carOwned: string;
  rating: number;
  quote: string;
  verifiedOwner: boolean;
  garageType: string;
  finishSelected: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  keyAction: string;
  duration: string;
}

export interface QuoteFormData {
  name: string;
  phone: string;
  email: string;
  garageType: 'Single' | 'Double' | 'Triple' | 'Custom';
  approxSizeSqFt: number;
  preferredFinish: string;
  photos: File[];
  message: string;
}
