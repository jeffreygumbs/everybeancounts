'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaArrowRight, FaClipboardList, FaExternalLinkAlt, FaLaptop, FaMobileAlt } from 'react-icons/fa';
import MotionWrapper from '../motion/MotionWrapper';

type ChecklistItem = {
  name: string;
  href: string;
  description?: string;
};

type ResourcesClientProps = {
  checklists: ChecklistItem[];
};

const externalResources = [
  {
    name: 'Canada Revenue Agency',
    description: 'CRA programs, tax guidance, filing information, and payment resources.',
    href: 'https://www.canada.ca/en/revenue-agency.html',
  },
  {
    name: 'Canadian Business Link',
    description: 'Government resources and services for Canadian small businesses.',
    href: 'https://www.canada.ca/en/services/business.html',
  },
  {
    name: 'Business Development Bank of Canada',
    description: 'Financing, advisory services, and professional business planning resources.',
    href: 'https://www.bdc.ca/',
  },
];

const software = [
  { name: 'Sage 50 bookkeeping software', href: 'https://www.sage.com/en-ca/products/sage-50/' },
  { name: 'QuickBooks desktop and online', href: 'https://quickbooks.intuit.com/ca/' },
];

const containerVariants = {
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

export default function ResourcesClient({ checklists }: ResourcesClientProps) {
  return (
    <main>
      <section className="page-hero pt-32">
        <div className="container-modern relative z-10 pb-20 pt-10 sm:pb-24">
          <MotionWrapper type="fade" className="mx-auto max-w-4xl text-center">
            <p className="eyebrow border-white/15 bg-white/10 text-rose-light">Resources</p>
            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl">
              Practical tools for a smoother tax season.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/75 sm:text-xl">
              Checklists, helpful links, and bookkeeping resources to help you stay organized throughout the year.
            </p>
          </MotionWrapper>
        </div>
      </section>

      <section className="section-padding bg-white/55">
        <div className="container-modern">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Prepare with confidence</p>
              <h2 className="display-lg mt-5">Tax document checklists</h2>
            </div>
            <p className="max-w-xl text-lg leading-8 text-muted">
              Use these checklists to gather the right documents before your appointment or submission.
            </p>
          </div>

          <motion.div
            className="mt-12 grid gap-5 md:grid-cols-3"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {checklists.map((checklist) => (
              <motion.div key={checklist.name} variants={itemVariants}>
                <Link href={checklist.href} className="card-modern card-modern-hover group block h-full">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blush/70 text-xl text-espresso transition group-hover:bg-espresso group-hover:text-white">
                    <FaClipboardList />
                  </div>
                  <h3 className="mt-7 font-display text-2xl font-semibold text-espresso">{checklist.name}</h3>
                  {checklist.description && <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">{checklist.description}</p>}
                  <span className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-rose-dark transition group-hover:gap-3">
                    View checklist <FaArrowRight className="text-xs" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-modern grid gap-8 lg:grid-cols-2">
          <div className="card-modern bg-espresso text-white">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-2xl text-rose-light">
              <FaMobileAlt />
            </div>
            <h2 className="mt-7 font-display text-3xl font-semibold">CRA digital services</h2>
            <p className="mt-4 leading-8 text-white/70">
              Use CRA digital services such as My Business Account to manage remittances, GST/HST accounts, corporation income tax accounts, mail, and payment information.
            </p>
            <a href="https://www.canada.ca/en/revenue-agency/services/e-services/digital-services-businesses/business-account/about-business-account.html" target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-espresso transition hover:-translate-y-0.5">
              Explore CRA digital services <FaExternalLinkAlt className="text-xs" />
            </a>
          </div>

          <div className="card-modern">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blush/70 text-2xl text-espresso">
              <FaClipboardList />
            </div>
            <h2 className="mt-7 font-display text-3xl font-semibold text-espresso">Medical expense write-offs</h2>
            <p className="mt-4 leading-8 text-muted">
              Health Spending Accounts can be a valuable option for companies looking to manage eligible medical expenses.
            </p>
            <Link href="/services/health-spending-account" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-rose-dark transition hover:gap-3">
              Learn about HSAs <FaArrowRight className="text-xs" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-sand/60">
        <div className="container-modern">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">Helpful links</p>
            <h2 className="display-lg mt-5">Trusted external resources</h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {externalResources.map((resource) => (
              <a key={resource.name} href={resource.href} target="_blank" rel="noopener noreferrer" className="card-modern card-modern-hover group">
                <div className="flex items-start justify-between gap-5">
                  <h3 className="font-display text-2xl font-semibold text-espresso">{resource.name}</h3>
                  <FaExternalLinkAlt className="mt-1 text-sm text-rose-dark transition group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
                <p className="mt-4 leading-7 text-muted">{resource.description}</p>
              </a>
            ))}
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
            <div>
              <p className="eyebrow">Software</p>
              <h2 className="display-md mt-5">Bookkeeping platforms we commonly see.</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {software.map((item) => (
                <a key={item.name} href={item.href} target="_blank" rel="noopener noreferrer" className="card-modern card-modern-hover flex items-center gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-espresso text-white">
                    <FaLaptop />
                  </div>
                  <div>
                    <h3 className="font-bold text-espresso">{item.name}</h3>
                    <p className="mt-1 text-sm text-muted">Visit website</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
