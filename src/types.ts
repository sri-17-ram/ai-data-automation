export type Currency = 'INR' | 'USD' | 'EUR';

export type BillingCycle = 'monthly' | 'annual';

export interface PriceItem {
  id: string;
  name: string;
  description: string;
  price: {
    monthly: {
      USD: number;
      INR: number;
      EUR: number;
    };
    annual: {
      USD: number;
      INR: number;
      EUR: number;
    };
  };
  features: string[];
  isPopular: boolean;
  ctaText: string;
  badge?: string;
}

export interface BentoCard {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  detailText: string;
  iconName: string;
  highlightColor: string;
  stat?: string;
  statLabel?: string;
  featureList?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
  rating: number;
  avatarUrl: string;
}

export interface AccordionProps {
  items: BentoCard[];
  activeId: string;
  onChange: (id: string) => void;
}
