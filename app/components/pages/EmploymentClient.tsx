'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaMedkit, FaGraduationCap, FaHandshake } from 'react-icons/fa';

const benefits = [
  {
    icon: <FaBriefcase className="text-3xl text-espresso" />,
    title: "Competitive Wages",
    description: "We offer competitive compensation packages that reflect your skills and experience"
  },
  {
    icon: <FaMedkit className="text-3xl text-espresso" />,
    title: "Private Health Plan",
    description: "Comprehensive health benefits to take care of you and your family"
  },
  {
    icon: <FaGraduationCap className="text-3xl text-espresso" />,
    title: "Professional Growth",
    description: "Gain experience in various aspects of accounting in a supportive environment"
  },
  {
    icon: <FaHandshake className="text-3xl text-espresso" />,
    title: "Friendly Environment",
    description: "Work in a positive, collaborative, and welcoming workplace"
  }
];

type EmploymentPosting = {
  title: string;
  summary?: string;
  qualifications: string[];
  location?: string;
  employmentType?: string;
};

type EmploymentClientProps = {
  positions: EmploymentPosting[];
};

export default function EmploymentClient({ positions }: EmploymentClientProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="page-hero pt-32 pb-20"
      >
        <div className="container-modern">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-[-0.03em] text-center mb-6"
          >
            Employment Opportunities
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-2xl text-center max-w-3xl mx-auto italic"
          >
            Learn. Grow. Experience.
          </motion.p>
        </div>
      </motion.div>

      <div className="container-modern py-16">
        {/* Introduction */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mb-16 text-center"
        >
          <p className="text-lg text-muted leading-relaxed">
            Every Bean Counts is always looking for talented individuals! Check our employment opportunities listed
            below to see if we have something that suits your needs.
          </p>
        </motion.div>

        {/* Benefits Section */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-16"
        >
          <motion.h2 
            className="font-display text-3xl font-semibold text-espresso mb-12 text-center"
            variants={itemVariants}
          >
            Why Work With Us?
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="card-modern text-center hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex justify-center mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-espresso mb-3">{benefit.title}</h3>
                <p className="text-muted">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Current Positions Section */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl font-semibold text-espresso mb-8 text-center"
          >
            Current Positions Available
          </motion.h2>

          <div className="max-w-4xl mx-auto">
            {positions.length === 0 && (
              <div className="card-modern mb-8 text-center">
                <h3 className="font-display text-2xl font-semibold text-espresso mb-3">No open positions right now</h3>
                <p className="text-muted">Please check back soon or contact us about future opportunities.</p>
              </div>
            )}
            {positions.map((position, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="card-modern mb-8"
              >
                <h3 className="font-display text-2xl font-semibold text-espresso mb-4">{position.title}</h3>
                {(position.location || position.employmentType) && (
                  <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-rose-dark">
                    {[position.location, position.employmentType].filter(Boolean).join(' · ')}
                  </p>
                )}
                {position.summary && <p className="text-muted mb-5">{position.summary}</p>}
                <ul className="list-disc list-inside space-y-2 text-muted mb-6">
                  {position.qualifications.map((req, idx) => (
                    <li key={idx}>{req}</li>
                  ))}
                </ul>
                <p className="text-muted">
                  For this position, we offer competitive wages, a private health plan, a great way to get
                  experience in several different aspects of accounting, and a friendly environment to work in.
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Contact Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto card-modern"
        >
          <h2 className="font-display text-2xl font-semibold text-espresso mb-4">Ready to Join Our Team?</h2>
          <p className="text-lg text-muted mb-6">
            Please contact us to learn more about our current opportunities.
          </p>
          <div className="space-y-2">
            <p className="text-xl font-bold text-espresso">Call Us: (780) 758-8776</p>
            <p className="text-muted italic">Taking Care of Our Clients, One Bean at a Time.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}