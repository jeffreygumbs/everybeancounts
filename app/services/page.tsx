'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaArrowRight, FaBookOpen, FaBuilding, FaCalculator, FaChartLine, FaFileInvoiceDollar, FaMedkit, FaUserCheck } from 'react-icons/fa';
import MotionWrapper from '../components/motion/MotionWrapper';

const services = [
  {
    title: 'Corporate Taxes',
    description: 'Corporate tax returns, financial statements, and practical tax planning for growing companies.',
    features: ['Financial statements', 'Tax planning', 'Annual returns'],
    link: '/services/corporate-taxes',
    icon: FaFileInvoiceDollar,
  },
  {
    title: 'Payroll',
    description: 'Dependable payroll management that keeps your team paid accurately and on time.',
    features: ['Payroll processing', 'Tax remittances', 'Year-end reporting'],
    link: '/services/payroll',
    icon: FaCalculator,
  },
  {
    title: 'Bookkeeping',
    description: 'Clean, organized books that make tax season easier and business decisions clearer.',
    features: ['Daily transactions', 'Financial reports', 'Account management'],
    link: '/services/bookkeeping',
    icon: FaBookOpen,
  },
  {
    title: 'Accounting',
    description: 'Professional accounting systems and support designed around your business operations.',
    features: ['Business advisory', 'Financial analysis', 'Process improvement'],
    link: '/services/accounting',
    icon: FaChartLine,
  },
  {
    title: 'Incorporation',
    description: 'Incorporation and registration support that helps your business begin with confidence.',
    features: ['Business registration', 'Structure guidance', 'Startup essentials'],
    link: '/services/incorporation',
    icon: FaBuilding,
  },
  {
    title: 'Personal Taxes',
    description: 'Careful preparation of personal tax returns, including business and rental forms.',
    features: ['Tax preparation', 'Rental forms', 'Business forms'],
    link: '/services/personal-taxes',
    icon: FaUserCheck,
  },
  {
    title: 'Health Spending Accounts',
    description: 'Careful review of health spending account options for incorporated businesses.',
    features: ['Plan review', 'Eligibility guidance', 'Documentation'],
    link: '/services/health-spending-account',
    icon: FaMedkit,
  },
];

const pricing = [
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
];

const containerVariants = {
  animate: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

export default function Services() {
  return (
    <main>
      <section className="page-hero pt-32">
        <div className="container-modern relative z-10 pb-20 pt-10 sm:pb-24">
          <MotionWrapper type="fade" className="mx-auto max-w-4xl text-center">
            <p className="eyebrow border-white/15 bg-white/10 text-rose-light">Services</p>
            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl">
              Accounting support for every stage of business.
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/75 sm:text-xl sm:leading-9">
              From incorporation and day-to-day bookkeeping to payroll, annual returns, and corporate tax strategy, Every Bean Counts provides the essentials your business needs to run smoothly.
            </p>
          </MotionWrapper>
        </div>
      </section>

      <section className="section-padding bg-white/55">
        <div className="container-modern">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">Transparent starting points</p>
            <h2 className="display-lg mt-5">Clear pricing, tailored scope.</h2>
            <p className="mt-5 text-lg leading-8 text-muted">
              Every file is different. These starting prices help you plan, while final pricing reflects the time, complexity, and work required.
            </p>
          </div>
          <motion.div
            className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3"
            variants={containerVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {pricing.map((item, index) => (
              <motion.div
                key={item.title}
                className={`card-modern text-center ${index === 0 ? 'bg-espresso text-white ring-4 ring-espresso/5' : ''}`}
                variants={cardVariants}
              >
                <h3 className={`text-sm font-bold uppercase tracking-[0.18em] ${index === 0 ? 'text-rose-light' : 'text-rose-dark'}`}>{item.title}</h3>
                <p className={`mt-5 font-display text-5xl font-semibold ${index === 0 ? 'text-white' : 'text-espresso'}`}>{item.price}</p>
                <p className={`mt-4 text-sm leading-7 ${index === 0 ? 'text-white/70' : 'text-muted'}`}>{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-modern">
          <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
            <div>
              <p className="eyebrow">Service menu</p>
              <h2 className="display-lg mt-5">Choose the support that fits your next step.</h2>
            </div>
            <p className="lead">
              Our comprehensive procedures and careful review process are built to reduce stress, protect accuracy, and help you focus on what you do best.
            </p>
          </div>

          <motion.div
            className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
            variants={containerVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <motion.div key={service.title} variants={cardVariants} className="h-full">
                  <Link href={service.link} className="card-modern card-modern-hover group flex h-full flex-col">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blush/70 text-2xl text-espresso transition group-hover:bg-espresso group-hover:text-white">
                      <Icon />
                    </div>
                    <h3 className="mt-8 font-display text-2xl font-semibold text-espresso">{service.title}</h3>
                    <p className="mt-3 leading-7 text-muted">{service.description}</p>
                    <ul className="mt-6 space-y-3">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3 text-sm font-semibold text-espresso/75">
                          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-bold text-rose-dark transition group-hover:gap-3">
                      Learn more <FaArrowRight className="text-xs" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="pb-20 sm:pb-24">
        <div className="container-modern">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-espresso p-8 text-white shadow-soft sm:p-12 lg:p-16">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(200,150,90,0.25),transparent_20rem),radial-gradient(circle_at_15%_80%,rgba(169,103,112,0.3),transparent_24rem)]" />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-rose-light">Free initial consultation</p>
                <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">Not sure where to start?</h2>
                <p className="mt-4 text-lg leading-8 text-white/75">
                  Talk with us about your business, your goals, and the accounting support that would make the biggest difference.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-bold text-espresso transition hover:-translate-y-0.5 hover:bg-cream">
                  Contact us <FaArrowRight className="text-xs" />
                </Link>
                <a href="tel:+17807588776" className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/10">
                  Call (780) 758-8776
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
