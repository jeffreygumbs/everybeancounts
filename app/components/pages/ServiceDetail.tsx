import Link from 'next/link'
import { PortableText, type PortableTextComponents } from '@portabletext/react'
import {
  FaArrowRight,
  FaBookOpen,
  FaBuilding,
  FaCalculator,
  FaChartLine,
  FaCheckCircle,
  FaFileInvoiceDollar,
  FaMedkit,
  FaPhoneAlt,
  FaUserCheck,
} from 'react-icons/fa'
import type { SanityService, SanitySiteSettings } from '@/lib/sanity/types'

const iconMap = {
  'file-invoice': FaFileInvoiceDollar,
  calculator: FaCalculator,
  book: FaBookOpen,
  chart: FaChartLine,
  building: FaBuilding,
  'user-check': FaUserCheck,
  medkit: FaMedkit,
  check: FaCheckCircle,
  file: FaFileInvoiceDollar,
  user: FaUserCheck,
}

const portableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="leading-8 text-muted">{children}</p>,
    h2: ({ children }) => <h2 className="font-display text-3xl font-semibold text-espresso">{children}</h2>,
    h3: ({ children }) => <h3 className="font-display text-2xl font-semibold text-espresso">{children}</h3>,
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc space-y-3 pl-6 leading-8 text-muted">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal space-y-3 pl-6 leading-8 text-muted">{children}</ol>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-bold text-espresso">{children}</strong>,
  },
}

type ServiceDetailProps = {
  service: SanityService
  settings: SanitySiteSettings | null
}

export default function ServiceDetail({ service, settings }: ServiceDetailProps) {
  const Icon = (service.icon && iconMap[service.icon as keyof typeof iconMap]) || FaFileInvoiceDollar
  const phone = settings?.phone || '(780) 758-8776'
  const phoneHref = `tel:+1${phone.replace(/\D/g, '').replace(/^1/, '')}`

  return (
    <main>
      <section className="page-hero pt-32">
        <div className="container-modern relative z-10 pb-20 pt-10 sm:pb-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_22rem] lg:items-end">
            <div>
              <p className="eyebrow border-white/15 bg-white/10 text-rose-light">Services</p>
              <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl">
                {service.title}
              </h1>
              {service.excerpt && (
                <p className="mt-6 max-w-3xl text-lg leading-8 text-white/75 sm:text-xl sm:leading-9">
                  {service.excerpt}
                </p>
              )}
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.08] p-6 backdrop-blur">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl text-espresso">
                <Icon />
              </div>
              {service.price && (
                <>
                  <p className="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-rose-light">Starting at</p>
                  <p className="mt-2 font-display text-4xl font-semibold">{service.price}</p>
                  {service.priceNote && <p className="mt-3 text-sm leading-6 text-white/70">{service.priceNote}</p>}
                </>
              )}
              {!service.price && (
                <p className="mt-6 text-sm leading-7 text-white/70">
                  Pricing is tailored to the time, complexity, and scope of work required.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white/55">
        <div className="container-modern">
          {service.features?.length ? (
            <div className="grid gap-5 md:grid-cols-3">
              {service.features.map((feature) => {
                const FeatureIcon = (feature.icon && iconMap[feature.icon as keyof typeof iconMap]) || FaCheckCircle
                return (
                  <div key={feature._key} className="card-modern">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blush/70 text-xl text-espresso">
                      <FeatureIcon />
                    </div>
                    <h2 className="mt-6 font-display text-2xl font-semibold text-espresso">{feature.title}</h2>
                    {feature.description && <p className="mt-3 text-sm leading-7 text-muted">{feature.description}</p>}
                  </div>
                )
              })}
            </div>
          ) : null}

          {service.body?.length ? (
            <div className="prose-sanity mx-auto mt-14 max-w-4xl space-y-6 rounded-[2rem] border border-espresso/10 bg-white/85 p-7 shadow-sm sm:p-10">
              <PortableText value={service.body} components={portableTextComponents} />
            </div>
          ) : null}
        </div>
      </section>

      <section className="pb-20 sm:pb-24">
        <div className="container-modern">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-espresso p-8 text-white shadow-soft sm:p-12 lg:p-16">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(200,150,90,0.25),transparent_20rem),radial-gradient(circle_at_15%_80%,rgba(169,103,112,0.3),transparent_24rem)]" />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-rose-light">Free initial consultation</p>
                <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
                  Ready to talk about {service.title.toLowerCase()}?
                </h2>
                <p className="mt-4 text-lg leading-8 text-white/75">
                  Contact Every Bean Counts to discuss your goals, timeline, and the support that fits your situation.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-bold text-espresso transition hover:-translate-y-0.5 hover:bg-cream">
                  Contact us <FaArrowRight className="text-xs" />
                </Link>
                <a href={phoneHref} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/10">
                  <FaPhoneAlt /> {phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
