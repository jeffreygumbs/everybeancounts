'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaArrowRight, FaCalculator, FaCheckCircle, FaFileInvoiceDollar, FaHandshake, FaLeaf, FaPhoneAlt } from 'react-icons/fa';
import MotionWrapper from './components/motion/MotionWrapper';
import { staggerContainer, cardVariants } from './components/motion/variants';
import AnimatedBanner from './components/AnimatedBanner';

const serviceCards = [
  {
    title: 'Corporate Taxes',
    description: 'Strategic tax preparation, planning, and financial statements tailored to your business.',
    href: '/services/corporate-taxes',
    icon: FaFileInvoiceDollar,
  },
  {
    title: 'Payroll',
    description: 'Accurate payroll processing, remittances, and year-end reporting without the stress.',
    href: '/services/payroll',
    icon: FaCalculator,
  },
  {
    title: 'Bookkeeping',
    description: 'Organized books, clear reporting, and reliable records that support better decisions.',
    href: '/services/bookkeeping',
    icon: FaCheckCircle,
  },
  {
    title: 'Accounting',
    description: 'Professional accounting support for companies at every stage of growth.',
    href: '/services/accounting',
    icon: FaFileInvoiceDollar,
  },
  {
    title: 'Incorporation',
    description: 'Business incorporation and registration guidance that starts you on the right foundation.',
    href: '/services/incorporation',
    icon: FaHandshake,
  },
  {
    title: 'Personal Taxes',
    description: 'Careful personal tax preparation designed to maximize accuracy and peace of mind.',
    href: '/services/personal-taxes',
    icon: FaLeaf,
  },
];

const differentiators = [
  {
    title: 'Fair pricing',
    description: 'Billing based on time, complexity, and work completed, so costs align with the work actually required.',
  },
  {
    title: 'Precision review',
    description: 'A rigorous review process helps ensure your records are complete, accurate, and ready when you need them.',
  },
  {
    title: 'Personal attention',
    description: 'Your accountant understands your file from start to finish, so advice is grounded in your real business.',
  },
  {
    title: 'Professional care',
    description: 'Extensive training and high standards shape a responsive, dependable client experience.',
  },
];

const steps = [
  ['01', 'Discover', 'We learn how your business operates and where your accounting friction lives.'],
  ['02', 'Organize', 'We bring structure to your books, payroll, tax documents, and reporting rhythm.'],
  ['03', 'Optimize', 'We help you plan ahead, stay compliant, and make more confident financial decisions.'],
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden pt-32 sm:pt-36 lg:pt-40">
        <div className="absolute left-1/2 top-0 -z-10 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-rose-light/20 blur-3xl" />
        <div className="container-modern pb-20 sm:pb-24">
          <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr]">
            <MotionWrapper type="slide" direction="left" className="space-y-8">
              <div className="eyebrow">
                <span className="h-2 w-2 rounded-full bg-gold" />
                Edmonton small business accountants
              </div>
              <div className="space-y-6">
                <h1 className="display-xl">
                  Accounting that helps every bean count.
                </h1>
                <p className="lead max-w-2xl">
                  Modern, meticulous accounting for small businesses and individuals — from bookkeeping and payroll to corporate tax, personal tax, and incorporation.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/contact" className="btn-primary">
                  Book a consultation <FaArrowRight className="text-xs" />
                </Link>
                <Link href="/services" className="btn-secondary">
                  Explore services
                </Link>
              </div>
              <div className="grid max-w-2xl grid-cols-3 divide-x divide-espresso/10 rounded-[1.5rem] border border-espresso/10 bg-white/70 py-5 shadow-sm backdrop-blur">
                {[
                  ['14+', 'years experience'],
                  ['1:1', 'personal attention'],
                  ['E-file', 'available'],
                ].map(([value, label]) => (
                  <div key={label} className="px-2 text-center sm:px-6">
                    <p className="font-display text-xl font-semibold text-espresso sm:text-3xl">{value}</p>
                    <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted sm:text-xs sm:tracking-[0.14em]">{label}</p>
                  </div>
                ))}
              </div>
            </MotionWrapper>

            <MotionWrapper type="slide" direction="right" className="relative">
              <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-rose/25 via-gold/10 to-transparent blur-2xl" />
              <div className="relative overflow-hidden rounded-[2.5rem] border border-white/80 bg-white/70 p-5 shadow-soft backdrop-blur-xl sm:p-8">
                <div className="absolute right-8 top-8 rounded-full bg-espresso px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-card">
                  Est. Edmonton
                </div>
                <AnimatedBanner />
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-3xl bg-espresso p-5 text-white">
                    <p className="text-sm text-white/65">Starting at</p>
                    <p className="mt-1 font-display text-3xl font-semibold">$99.95</p>
                    <p className="mt-2 text-sm text-white/70">personal tax returns</p>
                  </div>
                  <div className="rounded-3xl bg-blush/70 p-5">
                    <p className="text-sm text-espresso/65">Corporate services</p>
                    <p className="mt-1 font-display text-3xl font-semibold text-espresso">$995+</p>
                    <p className="mt-2 text-sm text-espresso/70">statements and tax returns</p>
                  </div>
                </div>
              </div>
            </MotionWrapper>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white/60">
        <div className="container-modern">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <MotionWrapper>
              <p className="eyebrow">What we do</p>
              <h2 className="display-lg mt-5">Everything your business needs to stay organized.</h2>
            </MotionWrapper>
            <MotionWrapper delay={0.1}>
              <p className="lead">
                Paperwork and taxes can pull you away from the work only you can do. Every Bean Counts brings the process, precision, and personal attention needed to lighten that load.
              </p>
            </MotionWrapper>
          </div>

          <motion.div
            className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {serviceCards.map((service) => {
              const Icon = service.icon;
              return (
                <motion.div key={service.title} variants={cardVariants}>
                  <Link href={service.href} className="card-modern card-modern-hover group block h-full">
                    <div className="flex items-start justify-between gap-6">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blush/70 text-xl text-espresso transition group-hover:bg-espresso group-hover:text-white">
                        <Icon />
                      </div>
                      <span className="rounded-full border border-espresso/10 p-3 text-espresso/45 transition group-hover:translate-x-1 group-hover:border-rose/30 group-hover:text-rose-dark">
                        <FaArrowRight />
                      </span>
                    </div>
                    <h3 className="mt-8 font-display text-2xl font-semibold text-espresso">{service.title}</h3>
                    <p className="mt-3 leading-7 text-muted">{service.description}</p>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-modern">
          <div className="surface-muted relative overflow-hidden px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
            <div className="absolute right-0 top-0 h-56 w-56 translate-x-1/3 -translate-y-1/3 rounded-full bg-rose-light/30 blur-3xl" />
            <div className="relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <p className="eyebrow">Latest update</p>
                <h2 className="display-md mt-5">Personal tax returns, prepared with care.</h2>
                <p className="mt-5 leading-8 text-muted">
                  Personal tax returns start at $99.95, with business or rental forms on a personal return starting at $89.95. Clients with less than $20,000 total income may receive a discounted rate.
                </p>
                <p className="mt-4 text-sm leading-7 text-muted">
                  Submit your slips as soon as they are available so your return can be prepared promptly. CRA processing times vary.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {steps.map(([number, title, description]) => (
                  <div key={number} className="rounded-[1.75rem] bg-white/80 p-6 shadow-sm ring-1 ring-espresso/5">
                    <p className="font-display text-4xl font-semibold text-rose">{number}</p>
                    <h3 className="mt-5 font-bold text-espresso">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-espresso text-white">
        <div className="container-modern">
          <div className="max-w-3xl">
            <p className="eyebrow border-white/15 bg-white/10 text-rose-light">Why clients choose us</p>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-[-0.025em] sm:text-5xl">
              Big-firm rigor, small-firm attention.
            </h2>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {differentiators.map((item, index) => (
              <MotionWrapper key={item.title} delay={index * 0.08} className="h-full">
                <div className="h-full rounded-[2rem] border border-white/10 bg-white/[0.07] p-7 backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/[0.1]">
                  <p className="font-display text-5xl font-semibold text-rose-light/60">{String(index + 1).padStart(2, '0')}</p>
                  <h3 className="mt-7 text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/70">{item.description}</p>
                </div>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-modern">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-rose-dark via-rose to-gold p-8 text-white shadow-glow sm:p-12 lg:p-16">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/15 blur-2xl" />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-white/70">Ready when you are</p>
                <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
                  Let’s make your accounting feel lighter.
                </h2>
                <p className="mt-4 text-lg leading-8 text-white/80">
                  Professional service at a reasonable price — with care, clarity, and meticulous follow-through.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-bold text-espresso transition hover:-translate-y-0.5 hover:bg-cream">
                  Contact us <FaArrowRight className="text-xs" />
                </Link>
                <a href="tel:+17807588776" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/10">
                  <FaPhoneAlt /> (780) 758-8776
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
