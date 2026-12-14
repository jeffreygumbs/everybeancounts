'use client';

import React from 'react';
import Link from 'next/link';
import { FaArrowRight, FaQuoteLeft } from 'react-icons/fa';
import { motion } from 'framer-motion';
import MotionWrapper from '../components/motion/MotionWrapper';

const testimonials = [
  {
    text: 'We are so, so, so happy to have you doing our taxes! Wow – we never in a million years expected that return. It really saved our day.',
    author: 'Lindsay and Darrell',
  },
  {
    text: "Thank you very much for the work your firm has done. From the initial consultation to the completion of my corporate year end, I've felt respected and well taken care of. I appreciated the attention to detail and the professional approach.",
    author: 'Amanda Smith, Panorama Decor Ltd.',
  },
  {
    text: 'Very few accountants will invest that extra time to ensure your business is in order. The team has been there for me since I started as a new small business owner with diverse needs from bookkeeping through to corporate taxes.',
    author: 'Ryan Sales, Accounting Corp.',
  },
  {
    text: 'We have been very happy working with Every Bean Counts. They deal with matters in a timely manner, which we have had trouble with at other accounting firms. Very satisfied!',
    author: 'Ross and Simone Moresco, Moresco Consulting Ltd.',
  },
];

const industries = [
  'Employment & Staffing Consultants',
  'Real Estate Sales & Investors',
  'Shopping Outlets',
  'Solar Power Installation',
  'Medical Professional Corporations',
  'Restaurants & Franchises',
  'Physical Therapy & Massage',
  'Oilfield Welding',
  'Non-profit Organizations',
  'Florists',
  'Long-Haul Trucking',
  'Printing & Manufacturing',
  'Home & Garage Construction',
  'Professional Photography',
  'Daycares & Day Homes',
  'Bakeries',
  'Computer Stores',
  'Retail & Wholesale Outlets',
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

export default function Testimonials() {
  return (
    <main>
      <section className="page-hero pt-32">
        <div className="container-modern relative z-10 pb-20 pt-10 sm:pb-24">
          <MotionWrapper type="fade" className="mx-auto max-w-4xl text-center">
            <p className="eyebrow border-white/15 bg-white/10 text-rose-light">Testimonials</p>
            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl">
              Trusted by businesses across industries.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/75 sm:text-xl">
              Client relationships built on responsiveness, careful work, and practical small business expertise.
            </p>
          </MotionWrapper>
        </div>
      </section>

      <section className="section-padding bg-white/55">
        <div className="container-modern">
          <motion.div
            className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.figure
                key={testimonial.author}
                className={`card-modern flex h-full flex-col ${index === 0 ? 'bg-espresso text-white lg:col-span-1' : ''}`}
                variants={itemVariants}
              >
                <FaQuoteLeft className={`text-3xl ${index === 0 ? 'text-rose-light' : 'text-rose-dark'}`} />
                <blockquote className={`mt-7 flex-1 text-lg leading-8 ${index === 0 ? 'text-white/80' : 'text-muted'}`}>
                  “{testimonial.text}”
                </blockquote>
                <figcaption className={`mt-7 border-t pt-5 text-sm font-bold ${index === 0 ? 'border-white/10 text-rose-light' : 'border-espresso/10 text-espresso'}`}>
                  {testimonial.author}
                </figcaption>
              </motion.figure>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-modern">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="eyebrow">Industry experience</p>
              <h2 className="display-lg mt-5">Small business specialists with wide-ranging experience.</h2>
              <p className="mt-5 text-lg leading-8 text-muted">
                Our clients range from companies just starting out to multi-million dollar corporations across a broad scope of industries.
              </p>
            </div>
            <motion.div
              className="flex flex-wrap content-start gap-3"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {industries.map((industry) => (
                <motion.span
                  key={industry}
                  className="rounded-full border border-espresso/10 bg-white/80 px-4 py-2.5 text-sm font-semibold text-espresso shadow-sm transition hover:border-rose/30 hover:bg-blush/60"
                  variants={itemVariants}
                >
                  {industry}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-24">
        <div className="container-modern">
          <div className="rounded-[2.5rem] bg-gradient-to-br from-rose-dark via-rose to-gold p-8 text-center text-white shadow-glow sm:p-12">
            <h2 className="font-display text-4xl font-semibold sm:text-5xl">Ready to become our next success story?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-white/80">
              Let us help you get your accounting in order with friendly, professional support.
            </p>
            <Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-bold text-espresso transition hover:-translate-y-0.5 hover:bg-cream">
              Contact us <FaArrowRight className="text-xs" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
