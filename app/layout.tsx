import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import Image from 'next/image'
import Link from 'next/link'
import Nav from '@/components/Nav'
import logo from '@/public/EBC-Logo.svg'
import { getSiteSettings } from '@/lib/sanity/fetch'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-display' })

export const metadata: Metadata = {
  metadataBase: new URL('https://www.everybeancounts.ca'),
  title: {
    default: 'Every Bean Counts - Edmonton Accountants',
    template: '%s | Every Bean Counts'
  },
  description: 'Professional accounting services in Edmonton specializing in small business tax, bookkeeping, payroll, personal tax, and financial statements.',
  keywords: ['Edmonton Accountants', 'Small Business Tax', 'Bookkeeping', 'Financial Statements', 'Payroll Services', 'Personal Tax Edmonton'],
  authors: [{ name: 'Every Bean Counts' }],
  creator: 'Every Bean Counts',
  publisher: 'Every Bean Counts',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    url: 'https://www.everybeancounts.ca',
    siteName: 'Every Bean Counts',
    title: 'Every Bean Counts - Edmonton Accountants',
    description: 'Professional accounting services in Edmonton specializing in small business tax, bookkeeping, payroll, personal tax, and financial statements.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

const footerLinks = [
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Resources', href: '/resources' },
  { name: 'Testimonials', href: '/testimonials' },
  { name: 'Community', href: '/community' },
  { name: 'Careers', href: '/employment' },
]

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const settings = await getSiteSettings()
  const businessName = settings?.businessName || 'Every Bean Counts'
  const phone = settings?.phone || '(780) 758-8776'
  const email = settings?.email || 'info@everybeancounts.ca'
  const locationSummary = settings?.locationSummary || 'Edmonton, Alberta — meetings by appointment'
  const footerDescription = settings?.footerDescription || 'Taking care of our clients, one bean at a time.'
  const bookingLabel = settings?.bookingCta?.label || 'Book a consultation'
  const bookingUrl = settings?.bookingCta?.url || '/contact'
  const phoneHref = `tel:+1${phone.replace(/\D/g, '').replace(/^1/, '')}`
  const emailHref = `mailto:${email}`

  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} min-h-screen font-sans`}>
        <Nav />
        <main className="min-h-screen">{children}</main>
        <footer className="relative overflow-hidden bg-espresso-dark text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(169,103,112,0.28),transparent_28rem),radial-gradient(circle_at_85%_70%,rgba(200,150,90,0.18),transparent_24rem)]" />
          <div className="container-modern relative py-16 sm:py-20">
            <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:items-start">
              <div>
                <Link href="/" className="inline-flex items-center gap-3 rounded-2xl bg-white/95 p-3 pr-5 shadow-card">
                  <Image src={logo} alt="Every Bean Counts" className="h-11 w-auto" priority />
                </Link>
                <p className="mt-6 max-w-md font-display text-3xl font-semibold leading-tight">
                  Thoughtful accounting for ambitious small businesses.
                </p>
                <p className="mt-4 max-w-md text-sm leading-7 text-white/70">
                  {footerDescription}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-[0.22em] text-rose-light">Explore</h3>
                <nav className="mt-5 grid grid-cols-2 gap-x-8 gap-y-3">
                  {footerLinks.map((link) => (
                    <Link key={link.name} href={link.href} className="text-sm text-white/70 transition hover:text-white">
                      {link.name}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 backdrop-blur">
                <h3 className="text-sm font-bold uppercase tracking-[0.22em] text-rose-light">Contact</h3>
                <div className="mt-5 space-y-3 text-sm text-white/75">
                  <p>{locationSummary}</p>
                  <p><a href={phoneHref} className="transition hover:text-white">{phone}</a></p>
                  <p><a href={emailHref} className="transition hover:text-white">{email}</a></p>
                </div>
                <Link href={bookingUrl} className="mt-6 inline-flex rounded-full bg-white px-5 py-3 text-sm font-bold text-espresso transition hover:-translate-y-0.5 hover:bg-rose-light">
                  {bookingLabel}
                </Link>
              </div>
            </div>

            <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
              <p>&copy; {new Date().getFullYear()} {businessName}. All rights reserved.</p>
              <p>Professional service, at a reasonable price.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
