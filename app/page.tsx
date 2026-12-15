import type { Metadata } from 'next'
import { getHomePage, getServices } from '@/lib/sanity/fetch'
import HomeClient from './components/pages/HomeClient'

const fallbackHome = {
  heroEyebrow: 'Edmonton small business accountants',
  heroTitle: 'Accounting that helps every bean count.',
  heroSubtitle: 'Modern, meticulous accounting for small businesses and individuals — from bookkeeping and payroll to corporate tax, personal tax, and incorporation.',
  primaryCtaLabel: 'Book a consultation',
  primaryCtaUrl: '/contact',
  secondaryCtaLabel: 'Explore services',
  secondaryCtaUrl: '/services',
  heroBadge: 'Est. Edmonton',
  stats: [
    { value: '14+', label: 'years experience' },
    { value: '1:1', label: 'personal attention' },
    { value: 'E-file', label: 'available' },
  ],
  pricingHighlights: [
    { title: 'Starting at', price: '$99.95', description: 'personal tax returns' },
    { title: 'Corporate services', price: '$995+', description: 'statements and tax returns' },
  ],
}

const fallbackServices = [
  {
    title: 'Corporate Taxes',
    description: 'Strategic tax preparation, planning, and financial statements tailored to your business.',
    href: '/services/corporate-taxes',
    icon: 'file-invoice',
  },
  {
    title: 'Payroll',
    description: 'Accurate payroll processing, remittances, and year-end reporting without the stress.',
    href: '/services/payroll',
    icon: 'calculator',
  },
  {
    title: 'Bookkeeping',
    description: 'Organized books, clear reporting, and reliable records that support better decisions.',
    href: '/services/bookkeeping',
    icon: 'book',
  },
  {
    title: 'Accounting',
    description: 'Professional accounting support for companies at every stage of growth.',
    href: '/services/accounting',
    icon: 'chart',
  },
  {
    title: 'Incorporation',
    description: 'Business incorporation and registration guidance that starts you on the right foundation.',
    href: '/services/incorporation',
    icon: 'building',
  },
  {
    title: 'Personal Taxes',
    description: 'Careful personal tax preparation designed to maximize accuracy and peace of mind.',
    href: '/services/personal-taxes',
    icon: 'user-check',
  },
]


export async function generateMetadata(): Promise<Metadata> {
  const homePage = await getHomePage()

  return {
    title: homePage?.seo?.title || 'Every Bean Counts - Edmonton Accountants',
    description: homePage?.seo?.description || 'Professional accounting services in Edmonton specializing in small business tax, bookkeeping, payroll, personal tax, and financial statements.',
  }
}

export default async function Home() {
  const [homePage, services] = await Promise.all([getHomePage(), getServices()])

  const home = {
    heroEyebrow: homePage?.heroEyebrow || fallbackHome.heroEyebrow,
    heroTitle: homePage?.heroTitle || fallbackHome.heroTitle,
    heroSubtitle: homePage?.heroSubtitle || fallbackHome.heroSubtitle,
    primaryCtaLabel: homePage?.primaryCta?.label || fallbackHome.primaryCtaLabel,
    primaryCtaUrl: homePage?.primaryCta?.url || fallbackHome.primaryCtaUrl,
    secondaryCtaLabel: homePage?.secondaryCta?.label || fallbackHome.secondaryCtaLabel,
    secondaryCtaUrl: homePage?.secondaryCta?.url || fallbackHome.secondaryCtaUrl,
    heroBadge: homePage?.heroBadge || fallbackHome.heroBadge,
    stats: homePage === null
      ? fallbackHome.stats
      : (homePage.stats || []).map((stat) => ({ value: stat.value || '', label: stat.label || '' })).filter((stat) => stat.value && stat.label),
    pricingHighlights: homePage === null
      ? fallbackHome.pricingHighlights
      : (homePage.pricingHighlights || []).map((item) => ({
          title: item.title || '',
          price: item.price || '',
          description: item.description || '',
        })).filter((item) => item.title && item.price),
  }

  const serviceCards = services === null
    ? fallbackServices
    : services
        .filter((service) => service.featured && service.slug?.current)
        .slice(0, 6)
        .map((service) => ({
          title: service.title,
          description: service.excerpt || '',
          href: `/services/${service.slug.current}`,
          icon: service.icon,
        }))

  return <HomeClient home={home} services={serviceCards} />
}
