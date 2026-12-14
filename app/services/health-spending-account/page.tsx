'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaArrowRight, FaCheckCircle, FaFileInvoiceDollar, FaMedkit, FaShieldAlt } from 'react-icons/fa';

const considerations = [
  {
    icon: FaMedkit,
    title: 'Eligible medical expenses',
    description: 'A properly administered plan can help a business manage eligible medical and dental expenses for owners and employees.',
  },
  {
    icon: FaFileInvoiceDollar,
    title: 'Tax treatment',
    description: 'Depending on the structure and circumstances, qualifying plan expenses may be deductible to the corporation and non-taxable to the employee.',
  },
  {
    icon: FaShieldAlt,
    title: 'Plan compliance',
    description: 'The plan must be properly established and administered. Eligibility, documentation, ownership structure, and expense type all matter.',
  },
];

const questions = [
  'Is a Health Spending Account appropriate for your corporation?',
  'Which medical and dental expenses may qualify?',
  'How should the plan be documented and administered?',
  'How does an HSA compare with claiming medical expenses personally?',
];

export default function HealthSpendingAccount() {
  return (
    <main className="min-h-screen bg-cream">
      <section className="page-hero pt-32 pb-20">
        <div className="container-modern">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-4xl text-center"
          >
            <p className="eyebrow border-white/15 bg-white/10 text-rose-light">Business health benefits</p>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
              Health Spending Accounts
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/75 sm:text-xl sm:leading-9">
              A Health Spending Account can be a tax-efficient way for some incorporated businesses to manage eligible medical and dental expenses when it is properly structured and administered.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white/55">
        <div className="container-modern">
          <div className="grid gap-6 lg:grid-cols-3">
            {considerations.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="card-modern"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blush/70 text-2xl text-espresso">
                    <Icon />
                  </div>
                  <h2 className="mt-7 font-display text-2xl font-semibold text-espresso">{item.title}</h2>
                  <p className="mt-4 leading-7 text-muted">{item.description}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="card-modern"
            >
              <p className="eyebrow">Before you decide</p>
              <h2 className="display-md mt-5">The right structure matters.</h2>
              <p className="mt-5 leading-8 text-muted">
                Health Spending Accounts are sometimes described as a simple way to make all medical expenses fully deductible. In practice, the tax treatment depends on the business structure, the plan document, the people covered, the expense, and how the plan is administered.
              </p>
              <p className="mt-4 leading-8 text-muted">
                We can help you review whether an HSA or Private Health Services Plan is appropriate for your situation and how it should be documented before expenses are reimbursed.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="card-modern bg-espresso text-white"
            >
              <h2 className="font-display text-3xl font-semibold">Questions we can review</h2>
              <div className="mt-7 space-y-4">
                {questions.map((question) => (
                  <div key={question} className="flex gap-3 rounded-2xl bg-white/[0.07] p-4 ring-1 ring-white/10">
                    <FaCheckCircle className="mt-1 flex-shrink-0 text-rose-light" />
                    <p className="text-sm leading-7 text-white/75">{question}</p>
                  </div>
                ))}
              </div>
              <Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-bold text-espresso transition hover:-translate-y-0.5 hover:bg-cream">
                Ask about an HSA <FaArrowRight className="text-xs" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
