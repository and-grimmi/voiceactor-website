export type Demo = {
  id: string;
  titleDe: string;
  titleEn: string;
  descriptionDe: string;
  descriptionEn: string;
  file: string;
  poster: string;
  duration: string;
};

export type Testimonial = {
  id: string;
  name: string;
  company: string;
  role: string;
  quoteDe: string;
  quoteEn: string;
  rating: number;
  avatar?: string;
};

export type ContactFormState = {
  success: boolean;
  error?: string;
} | null;