import { Currency } from '../types';

export const formatPrice = (value: number, currency: Currency): string => {
  const formatter = new Intl.NumberFormat(
    currency === 'INR' ? 'en-IN' : currency === 'EUR' ? 'de-DE' : 'en-US',
    {
      style: 'currency',
      currency: currency,
      maximumFractionDigits: 0,
    }
  );
  return formatter.format(value);
};

export const pricingMatrix = {
  starter: {
    id: 'starter',
    name: 'Starter Sync',
    description: 'Perfect for fast-growing startups automating their first data flows.',
    price: {
      monthly: {
        USD: 49,
        INR: 3999,
        EUR: 45,
      },
      annual: {
        USD: 39,
        INR: 3199,
        EUR: 35,
      },
    },
    features: [
      'Up to 5 Million rows/month',
      '10 Core active pipelines',
      'Real-time automated ingestion',
      'Standard schema auto-repair',
      'Email & Slack community support',
      '99.9% Ingestion Uptime SLA',
    ],
    isPopular: false,
    ctaText: 'Start Free Trial',
  },
  pro: {
    id: 'pro',
    name: 'Pro Automator',
    description: 'Advanced AI transformations and real-time operational flows.',
    price: {
      monthly: {
        USD: 149,
        INR: 11999,
        EUR: 139,
      },
      annual: {
        USD: 119,
        INR: 9599,
        EUR: 109,
      },
    },
    features: [
      'Up to 50 Million rows/month',
      'Unlimited active pipelines',
      'No-code AI Transform & SQL Gen',
      'Automatic GDPR/HIPAA PII Masking',
      '1-Minute low-latency syncing',
      'Dedicated Slack & Phone support',
      '99.99% Guaranteed SLA',
    ],
    isPopular: true,
    ctaText: 'Upgrade to Pro',
    badge: 'Most Popular',
  },
  enterprise: {
    id: 'enterprise',
    name: 'Enterprise Flow',
    description: 'Dedicated high-volume workloads and strict compliance requirements.',
    price: {
      monthly: {
        USD: 499,
        INR: 39999,
        EUR: 459,
      },
      annual: {
        USD: 399,
        INR: 31999,
        EUR: 369,
      },
    },
    features: [
      'Unlimited high-throughput rows',
      'Self-hosted VPC or Cloud Run',
      'Custom LLM enrichment models',
      'SSO & SAML Enterprise Auth',
      'Audit logs & advanced analytics',
      'Custom Dedicated Account Architect',
      '99.999% custom contract Uptime SLA',
    ],
    isPopular: false,
    ctaText: 'Contact Enterprise',
  },
};
