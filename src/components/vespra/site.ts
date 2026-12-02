/** Site-wide constants and helpers shared by the Vespra components. */
import { en } from '@/i18n';
import { caseStudies, posts, type ContentEntry } from '@/utils/content';
import moment from 'moment';

export const NAV = [
  { label: 'Home', path: '/' },
  { label: 'Bio', path: '/bio' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Blog', path: '/blog' },
  { label: 'Credentials', path: '/credentials' },
  { label: 'Contact', path: '/contact' },
] as const;

export const COUNTS: Record<string, number> = {
  '/portfolio': caseStudies.length,
  '/blog': posts.length,
};

export const MAIL = en.contact.contact.mail.links[0];
export const CALENDLY = en.contact.contact.phone.links[0]?.href;
export const PROFILES = [
  { label: 'GitHub', href: en.contact.profiles.profiles[0].link },
  { label: 'LinkedIn', href: en.contact.profiles.profiles[1].link },
];

export const postDate = (p: ContentEntry) =>
  moment(p.metadata.created ?? p.metadata.modified).format('DD MMM YYYY');
