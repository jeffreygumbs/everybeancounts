import { getServices } from '@/lib/sanity/fetch'
import ServicesClient from '../components/pages/ServicesClient'

const fallbackServices = [
  {
    title: 'Corporate Taxes',
    description: 'Corporate tax returns, financial statements, and practical tax planning for growing companies.',
    features: ['Financial statements', 'Tax planning', 'Annual returns'],
    link: '/services/corporate-taxes',
    icon: 'file-invoice',
  },
  {
    title: 'Payroll',
    description: 'Dependable payroll management that keeps your team paid accurately and on time.',
    features: ['Payroll processing', 'Tax remittances', 'Year-end reporting'],
    link: '/services/payroll',
    icon: 'calculator',
  },
  {
    title: 'Bookkeeping',
    description: 'Clean, organized books that make tax season easier and business decisions clearer.',
    features: ['Daily transactions', 'Financial reports', 'Account management'],
    link: '/services/bookkeeping',
    icon: 'book',
  },
  {
    title: 'Accounting',
    description: 'Professional accounting systems and support designed around your business operations.',
    features: ['Business advisory', 'Financial analysis', 'Process improvement'],
    link: '/services/accounting',
    icon: 'chart',
  },
  {
    title: 'Incorporation',
    description: 'Incorporation and registration support that helps your business begin with confidence.',
    features: ['Business registration', 'Structure guidance', 'Startup essentials'],
    link: '/services/incorporation',
    icon: 'building',
  },
  {
    title: 'Personal Taxes',
    description: 'Careful preparation of personal tax returns, including business and rental forms.',
    features: ['Tax preparation', 'Rental forms', 'Business forms'],
    link: '/services/personal-taxes',
    icon: 'user-check',
  },
  {
    title: 'Health Spending Accounts',
    description: 'Careful review of health spending account options for incorporated businesses.',
    features: ['Plan review', 'Eligibility guidance', 'Documentation'],
    link: '/services/health-spending-account',
    icon: 'medkit',
  },
]

const fallbackPricing = [
  {
    title: 'Corporate Services',
    price: '$995',
    description: 'Starting price for financial statements and tax returns',
  },
  {
    title: 'Incorporations',
    price: '$649.95',
    description: 'Starting price for incorporation services',
  },
  {
    title: 'Personal Tax Returns',
    price: '$99.95',
    description: 'Starting price for a basic personal return',
  },
]

export default async function Services() {
  const services = await getServices()

  const serviceItems = services === null
    ? fallbackServices
    : services.map((service) => ({
        title: service.title,
        description: service.excerpt || '',
        features: service.features?.map((feature) => feature.title || '').filter(Boolean).slice(0, 3) || [],
        link: service.slug?.current ? `/services/${service.slug.current}` : '/contact',
        icon: service.icon,
      }))

  const pricedServices = services === null ? [] : services.filter((service) => service.price)
  const pricing = services === null
    ? fallbackPricing
    : pricedServices.slice(0, 3).map((service) => ({
        title: service.title === 'Corporate Taxes' ? 'Corporate Services' : service.title === 'Personal Taxes' ? 'Personal Tax Returns' : service.title,
        price: service.price?.replace('+', '') || '',
        description: service.priceNote || 'Starting price',
      }))

  return <ServicesClient services={serviceItems} pricing={pricing} />
}
