'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function BookkeepingChecklist() {
  const checklistItems = [
    'Copy of last year\'s tax return and financial statements, or a copy of your electronic bookkeeping file and any passwords needed to access the information',
    'Certificate and Articles of incorporation',
    'Share structure of the company, including percentage ownership of each person and SINs of each person who owns more than 10%',
    'Copies of invoices or a daily summary of income',
    'All bank statements and returned cheques or cheque stubs for the year',
    'Deposit slips or a deposit book so that income can be matched with bank deposits',
    'Capital Asset listing',
    'Expense receipts',
    'Expenses and mileage amounts for company vehicles or for personally owned vehicles that are used for business purposes. Please give both business mileage and personal mileage totals',
    'Statements of source deductions',
    'GST reports for the year',
    'Federal and Alberta notices of assessment that you have received during the year or any new assessments for prior taxation years'
  ];

  return (
    <main className="pt-24">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="page-hero pt-32 pb-20"
      >
        <div className="container-modern">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-[-0.03em] mb-6"
          >
            Bookkeeping Checklist
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="max-w-3xl"
          >
            <p className="text-lg mb-4">
              Below is a list of the information needed in order to complete your bookkeeping. Please review the following and bring in the documentation that applies to your situation.
            </p>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex rounded-full border border-white/25 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Printer friendly version
            </button>
          </motion.div>
        </div>
      </motion.section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container-modern">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            {/* Checklist Section */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="card-modern mb-12"
            >
              <h2 className="font-display text-2xl font-semibold text-espresso mb-8">Required Documentation</h2>
              <div className="space-y-4">
                {checklistItems.map((item, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start space-x-4 p-4 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-6 h-6 border-2 border-espresso rounded-full flex items-center justify-center">
                        <div className="w-3 h-3 bg-rose rounded-full"></div>
                      </div>
                    </div>
                    <p className="text-muted flex-grow">{item}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Contact Section */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-blush/20 rounded-lg p-8 text-center"
            >
              <p className="text-muted mb-6">
                Call <a href="tel:780-758-8776" className="text-espresso font-semibold hover:text-rose transition-colors">780-758-8776</a> or email us at{' '}
                <a href="mailto:info@everybeancounts.ca" className="text-espresso font-semibold hover:text-rose transition-colors">info@everybeancounts.ca</a>
                {' '}to make an appointment to bring in your bookkeeping records and Annual Return form.
              </p>
              <p className="text-muted">
                It is a pleasure to be of service to you. We look forward to our continuing relationship with you in helping to bring your business to the next level of success because... Every Bean Counts.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}