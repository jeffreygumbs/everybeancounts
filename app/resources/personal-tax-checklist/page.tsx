'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function PersonalTaxChecklist() {
  const personalInfo = [
    'Copy of your most recent Notice of Assessment or Reassessment',
    'Any change in marital status, including the date of the change',
    'Any change in address or contact information',
    'Details if you sold your principal residence or another residential property, including the address, year acquired, and sale proceeds',
  ];

  const incomeSlips = [
    'T3 slips for trust income',
    'T4, T4A, T4A(P), T4A(OAS), T4E, T4RSP, and T4RIF slips',
    'T5, T5007, T5013, and T5018 slips',
    'T4RSP slips for RRSP withdrawals under the Home Buyers\' Plan or Lifelong Learning Plan',
  ];

  const receiptsAndDeductions = [
    'RRSP contribution slips for the tax year and for the first 60 days of the following year',
    'Tuition forms T2202/TL11',
    'Professional or union dues',
    'Interest paid on student loans',
    'Childcare expenses',
    'Summer or spring break camp fees',
    'Donations',
    'Political contributions',
    'Medical expenses not reimbursed, including payments for private medical insurance',
    'Moving expenses if you moved for work or eligible full-time studies',
    'Tradesperson\'s tools',
    'Educator supplies purchased out of pocket',
    'Income tax instalment payments',
    'Interest paid on investment income and investment counsel fees, excluding RRSP investment loans',
    'Employment expenses, including receipts and form T2200 (Declaration of Conditions of Employment)',
    'First-time home buyer documents, including the statement of adjustments and purchase documents',
    'Northern residents deduction details, including address and dates living there',
    'Caregiver amount details for in-home care of a parent or infirm dependant with low income',
    'Home accessibility expense receipts for qualifying renovations that improve access, safety, or mobility for an eligible individual',
  ];

  const businessIncome = [
    'If you have a home office, all home expense receipts including utilities, phone, property taxes, mortgage interest or rent, plus the total square footage of the home and the area used for business',
    'A summary of business income, or all invoices if you need us to complete the bookkeeping',
    'A summary of business purchases and expenses organized by category, or all receipts if you need us to complete the bookkeeping',
    'Vehicle expenses including fuel, insurance, registration, repairs, and maintenance, plus the vehicle description, total kilometres driven in the year, kilometres driven for business, and lease or loan information if applicable',
  ];

  const rentalIncome = [
    'A summary of rental income and expenses by property, or all receipts if you need us to complete the bookkeeping',
    'Repairs and maintenance details, separated between work completed while the unit was occupied and while it was vacant',
    'Statement of mortgage interest paid',
    'Rental agreement and schedule of rent payable by the tenant',
    'Details and receipts for new appliances or other capital purchases',
    'Receipts for management fees, insurance, and other rental-related expenses',
    'An explanation of any major repairs or renovations to the rental property',
    'Income and expenses separated by property',
    'Vehicle expenses including fuel, insurance, registration, repairs, and maintenance, plus the vehicle description, total kilometres driven in the year, kilometres driven for rental purposes, and lease or loan information if applicable',
  ];

  const dayhomeExpenses = [
    'A summary of the following items in Excel or on paper, or all receipts if you need us to complete the bookkeeping',
    'All home expense receipts including utilities, phone, property taxes, mortgage interest or rent',
    'Total square footage of the home and the areas used for childcare, indicating whether those areas are used exclusively or shared',
    'Vehicle expenses including fuel, insurance, registration, repairs, and maintenance, plus the vehicle description, total kilometres driven in the year, and kilometres driven for day home purposes',
    'Hours open for business each month, the number of children cared for, and the rate charged per child per day',
    'Purchases of toys and other materials for day home use',
    'All income received in the year',
  ];

  const employmentExpenses = [
    'If you have a home office, all home expense receipts including utilities, phone, property taxes, mortgage interest or rent, plus the total square footage of the home and the area used for employment',
    'A summary of employment-related purchases and expenses organized by category, or all receipts if you need us to complete the bookkeeping',
    'Vehicle expenses including fuel, insurance, registration, repairs, and maintenance, plus the vehicle description, total kilometres driven in the year, kilometres driven for employment, and lease or loan information if applicable',
    'Form T2200, Declaration of Conditions of Employment, completed by your employer',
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
            Personal Tax Checklist
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="max-w-3xl"
          >
            <p className="text-lg mb-4">
              Below is a list of the information needed in order to prepare your personal income taxes. Please review the following and bring in the documentation that applies to your situation.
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
            className="max-w-4xl mx-auto space-y-12"
          >
            {/* Personal Information */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="card-modern"
            >
              <h2 className="font-display text-2xl font-semibold text-espresso mb-6">Personal Information</h2>
              <div className="space-y-4">
                {personalInfo.map((item, index) => (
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

            {/* Income Slips */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="card-modern"
            >
              <h2 className="font-display text-2xl font-semibold text-espresso mb-6">Income Slips</h2>
              <div className="space-y-4">
                {incomeSlips.map((item, index) => (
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

            {/* Receipts and Deductions */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="card-modern"
            >
              <h2 className="font-display text-2xl font-semibold text-espresso mb-6">Receipts for Credits and Deductions</h2>
              <div className="space-y-4">
                {receiptsAndDeductions.map((item, index) => (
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

            {/* Business Income */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="card-modern"
            >
              <h2 className="font-display text-2xl font-semibold text-espresso mb-6">Business Income and Expenses</h2>
              <div className="space-y-4">
                {businessIncome.map((item, index) => (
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

            {/* Rental Income */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="card-modern"
            >
              <h2 className="font-display text-2xl font-semibold text-espresso mb-6">Rental Related Income and Expenses</h2>
              <div className="space-y-4">
                {rentalIncome.map((item, index) => (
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

            {/* Day Home Expenses */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="card-modern"
            >
              <h2 className="font-display text-2xl font-semibold text-espresso mb-6">Day Home Related Expenses</h2>
              <div className="space-y-4">
                {dayhomeExpenses.map((item, index) => (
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

            {/* Employment Expenses */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="card-modern"
            >
              <h2 className="font-display text-2xl font-semibold text-espresso mb-6">Employment Related Expenses</h2>
              <div className="space-y-4">
                {employmentExpenses.map((item, index) => (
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
              <p className="text-muted mb-4">
                If you have any questions on the above or any other matter, feel free to contact us at{' '}
                <a href="tel:780-758-8776" className="text-espresso font-semibold hover:text-rose transition-colors">780-758-8776</a>
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
