import { LucideIcon } from 'lucide-react';

export type PageView = 'home' | 'services' | 'about' | 'contact' | 'location' | 'service-financial-growth' | 'service-payroll' | 'service-cra' | 'service-rental-rebates' | 'service-loans-mortgages' | 'service-business-plans' | 'service-incorporation' | 'service-tax-returns' | 'service-estate-planning';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  image: string;
}

export interface NavLink {
  label: string;
  view: PageView;
}