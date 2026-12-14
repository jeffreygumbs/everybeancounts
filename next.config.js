/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/about.html', destination: '/about', permanent: true },
      { source: '/services.html', destination: '/services', permanent: true },
      { source: '/resources.html', destination: '/resources', permanent: true },
      { source: '/testimonials.html', destination: '/testimonials', permanent: true },
      { source: '/employment.html', destination: '/employment', permanent: true },
      { source: '/community.html', destination: '/community', permanent: true },
      { source: '/contact.html', destination: '/contact', permanent: true },
      { source: '/sitemap.html', destination: '/sitemap.xml', permanent: true },
      { source: '/form.html', destination: '/contact', permanent: true },
      { source: '/file-your-personal-taxes.html', destination: '/services/personal-taxes', permanent: true },

      { source: '/services/corporate_tax_service.html', destination: '/services/corporate-taxes', permanent: true },
      { source: '/services/payroll_service.html', destination: '/services/payroll', permanent: true },
      { source: '/services/business-registration-service.html', destination: '/services/incorporation', permanent: true },
      { source: '/services/accounting_service.html', destination: '/services/accounting', permanent: true },
      { source: '/services/health_spending_account.html', destination: '/services/health-spending-account', permanent: true },
      { source: '/services/personal_taxes_service.html', destination: '/services/personal-taxes', permanent: true },
      { source: '/services/bookkeeping_service.html', destination: '/services/bookkeeping', permanent: true },

      { source: '/resources/corporate_tax_checklist.html', destination: '/resources/year-end-corporate-tax-checklist', permanent: true },
      { source: '/resources/bookkeeping_checklist.html', destination: '/resources/bookkeeping-checklist', permanent: true },
      { source: '/resources/personal-tax-checklist.html', destination: '/resources/personal-tax-checklist', permanent: true },
      { source: '/resources/personal_tax_checklist.html', destination: '/resources/personal-tax-checklist', permanent: true },
      { source: '/employment/senior_bookkeeper.html', destination: '/employment', permanent: true },

      { source: '/updates/january-2019', destination: '/resources', permanent: true },
      { source: '/updates/april-2014', destination: '/resources', permanent: true },
    ];
  },
}

module.exports = nextConfig
