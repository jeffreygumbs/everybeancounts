import type { MetadataRoute } from 'next';

const baseUrl = 'https://www.everybeancounts.ca';

const routes = [
  '',
  '/about',
  '/services',
  '/services/accounting',
  '/services/bookkeeping',
  '/services/corporate-taxes',
  '/services/health-spending-account',
  '/services/incorporation',
  '/services/payroll',
  '/services/personal-taxes',
  '/resources',
  '/resources/bookkeeping-checklist',
  '/resources/personal-tax-checklist',
  '/resources/year-end-corporate-tax-checklist',
  '/testimonials',
  '/community',
  '/employment',
  '/contact',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    priority: route === '' ? 1 : route === '/contact' || route === '/services' ? 0.9 : 0.7,
  }));
}
