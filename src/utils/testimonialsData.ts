import { Testimonial } from '../types';

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Ananya Sharma',
    role: 'VP of Data Platforms',
    company: 'FinSphere Labs',
    text: 'Moving our pipeline automation to this platform reduced our database-to-analytics latency from 4 hours to under 45 seconds. The automated PII masking worked flawlessly right out of the box, ensuring compliance with strict Indian fintech standards.',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200',
  },
  {
    id: 't2',
    name: 'Liam Vance',
    role: 'Director of Engineering',
    company: 'AeroAutomate Inc.',
    text: 'Our team was spending half its week maintaining custom Python airbyte configurations and schema-drift patches. With this SaaS, schema drift handles itself. The English-to-SQL compiler generates query logic with 99%+ accuracy.',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200',
  },
  {
    id: 't3',
    name: 'Elena Rostova',
    role: 'Head of Growth Operations',
    company: 'SaaSFlow Global',
    text: 'Multi-currency and global billing integration were critical for us. The UI is beautifully fast, and setting up complex enrichments for customer feedback takes exactly three clicks. Best infrastructure investments we have made in 2026.',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200&h=200',
  }
];
