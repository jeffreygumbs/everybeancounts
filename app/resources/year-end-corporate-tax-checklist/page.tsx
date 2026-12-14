'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function YearEndCorporateTaxChecklist() {
  const monthlyRequirements = [
    'The final batch of receipts, invoices and bank statements for the company',
  ];

  const yearlyRequirements = [
    'All receipts, invoices and bank statements for the year',
  ];

  const selfBookkeepingRequirements = [
    'Copies or backups of your bookkeeping records for the year, and any passwords required to access the information',
    'Last bank statement for the year and bank reconciliation',
    'Copies of your insurance policies for the year',
    'List of capital assets as well as any receipts for assets that have been bought or sold during the year',
    'List of your inventory (if applicable) that you counted at year end – please indicate the date at which the inventory was counted',
    'An accounts receivable listing at year end – please indicate any amounts you feel may not be collectible',
    'An accounts payable listing at year end',
    'Copies of GST returns for the year',
    'Copies of any loan documents or lease agreements',
  ];

  const allCompaniesRequirements = [
    'Please indicate if there has been a change in the shareholders of the company including percentage ownership of each person and SINs for each person who owns more than 10%',
    'Copy of last year\'s tax return if this is your first year with Every Bean Counts',
    'Certificate of incorporation if you have not already provided one to Every Bean Counts',
    'Subsequent bank statement so we can check if the outstanding cheques or deposits have cleared',
    'Home office expenses – if your company has a home-based office please record the square footage used for business purposes as well as total square footage of the home',
    'Mileage amounts that have not yet been recorded in the company\'s bookkeeping for personally owned vehicles that are used for business purposes. Please provide only the business-use portion',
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
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-[-0.03em] mb-6">Year-End Corporate Tax Checklist</h1>
          <div className="max-w-3xl">
            <p className="text-lg mb-4">
              Please use the Every Bean Counts corporate tax checklist to help you in putting together the documents that we will require in order to prepare your Financial Statements and Corporate Tax Return.
            </p>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex rounded-full border border-white/25 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Printer friendly version
            </button>
          </div>
        </div>
      </motion.section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container-modern">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-4xl mx-auto space-y-12"
          >
            {/* Monthly Requirements */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="card-modern"
            >
              <h2 className="font-display text-2xl font-semibold text-espresso mb-6">
                Monthly Requirements
              </h2>
              <p className="text-muted mb-4">
                If Every Bean Counts completes your bookkeeping throughout the year please have the following ready within one month of the company&apos;s year-end date:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted">
                {monthlyRequirements.map((req, index) => (
                  <li key={index} className="pl-2">{req}</li>
                ))}
              </ul>
            </motion.div>

            {/* Yearly Requirements */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="card-modern"
            >
              <h2 className="font-display text-2xl font-semibold text-espresso mb-6">
                Yearly Requirements
              </h2>
              <p className="text-muted mb-4">
                If Every Bean Counts completes your bookkeeping on a yearly basis please have the following ready within 3 weeks of the company&apos;s year-end date:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted">
                {yearlyRequirements.map((req, index) => (
                  <li key={index} className="pl-2">{req}</li>
                ))}
              </ul>
            </motion.div>

            {/* Self Bookkeeping Requirements */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="card-modern"
            >
              <h2 className="font-display text-2xl font-semibold text-espresso mb-6">
                Self Bookkeeping Requirements
              </h2>
              <p className="text-muted mb-4">
                If your company does its own bookkeeping please have the following ready within six weeks of the company&apos;s year-end date:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted">
                {selfBookkeepingRequirements.map((req, index) => (
                  <li key={index} className="pl-2">{req}</li>
                ))}
              </ul>
            </motion.div>

            {/* All Companies Requirements */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="card-modern"
            >
              <h2 className="font-display text-2xl font-semibold text-espresso mb-6">
                For ALL Companies
              </h2>
              <ul className="list-disc list-inside space-y-2 text-muted">
                {allCompaniesRequirements.map((req, index) => (
                  <li key={index} className="pl-2">{req}</li>
                ))}
              </ul>
            </motion.div>

            {/* Commitment Section */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-blush/20 rounded-lg p-8"
            >
              <h2 className="font-display text-2xl font-semibold text-espresso mb-4">Our Commitment</h2>
              <p className="text-muted">
                When all applicable records are received by the timelines indicated above, we work to complete financial statements and tax returns before the applicable Canada Revenue Agency payment and filing deadlines.
              </p>
            </motion.div>

            {/* Contact Section */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <p className="text-muted mb-4">
                Call <a href="tel:780-758-8776" className="text-espresso font-semibold hover:text-rose">780-758-8776</a> or email us at{' '}
                <a href="mailto:info@everybeancounts.ca" className="text-espresso font-semibold hover:text-rose">info@everybeancounts.ca</a>
                {' '}to make an appointment to bring in your year-end records and Annual Return form.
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