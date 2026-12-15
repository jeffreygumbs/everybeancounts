'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaRecycle, FaLightbulb, FaTree } from 'react-icons/fa';

const environmentalSteps = [
  { icon: <FaRecycle />, text: "Recycling all plastics, cardboards, bottles and cans, and non-confidential papers" },
  { icon: <FaRecycle />, text: "Recycling bins used at all workstations" },
  { icon: <FaLightbulb />, text: "Computers and monitors turned off at night" },
  { icon: <FaRecycle />, text: "Use of recycled office supplies when available and appropriate" },
  { icon: <FaLightbulb />, text: "Implementation of Paperless Office Program, printing only when necessary" },
  { icon: <FaLightbulb />, text: "Use of energy efficient or Energy Star products when possible" },
  { icon: <FaTree />, text: "Planting trees to give back to the environment" }
];

type CommunityOrganization = {
  name: string;
  description?: string;
  url?: string;
  category?: string;
};

type CommunityClientProps = {
  organizations: CommunityOrganization[];
};

export default function CommunityClient({ organizations }: CommunityClientProps) {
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
            Environmental & Community Initiatives
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-lg sm:text-xl leading-8 sm:leading-9 text-white/75 text-center max-w-3xl mx-auto"
          >
            Making a positive impact on our environment and community
          </motion.p>
        </div>
      </motion.div>

      <div className="container-modern py-16">
        {/* Environmental Initiatives Section */}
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
            Environmental Initiatives
          </motion.h2>
          
          <motion.p className="text-muted mb-8 text-center max-w-4xl mx-auto">
            While Every Bean Counts is already an environmentally friendly company, with very little printing, refuse
            production or utility usage, we strive to give back to the environment through the following steps:
          </motion.p>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
          >
            {environmentalSteps.map((step, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex items-center space-x-4 rounded-[1.5rem] border border-espresso/10 bg-white/85 p-4 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft"
              >
                <span className="text-espresso text-xl">{step.icon}</span>
                <p className="text-muted">{step.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* Community Initiatives Section */}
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
            Community Initiatives
          </motion.h2>

          <motion.div className="max-w-4xl mx-auto card-modern mb-12">
            <p className="text-muted mb-8">
              Every Bean Counts is committed to actively supporting our communities because there is great need for
              both financial and volunteer support from the business community. Therefore we proudly donate a portion
              of net income back to various local charities. We also donate to some international charities and
              organizations that we find particularly impressive.
            </p>
            
            <p className="text-muted mb-8">
              After researching various organizations, Every Bean Counts chooses one or two charities each year to
              donate its time and money to.
            </p>

            <h3 className="text-xl font-bold text-espresso mb-4">Organizations Supported Include:</h3>
            
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-6"
            >
              {organizations.map((organization) => {
                const content = (
                  <>
                    {organization.category && (
                      <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-rose-dark">{organization.category}</p>
                    )}
                    <h4 className="font-semibold text-espresso mb-2">{organization.name}</h4>
                    {organization.description && <p className="text-muted">{organization.description}</p>}
                  </>
                )

                return (
                  <motion.div 
                    key={organization.name}
                    variants={itemVariants}
                    className="rounded-[1.5rem] bg-sand/70 p-6 ring-1 ring-espresso/5"
                  >
                    {organization.url ? (
                      <a href={organization.url} target="_blank" rel="noopener noreferrer" className="block transition hover:opacity-80">
                        {content}
                      </a>
                    ) : content}
                  </motion.div>
                )
              })}
            </motion.div>
          </motion.div>
        </motion.section>

        {/* Contact Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="space-y-2">
            <p className="text-xl font-bold text-espresso">Call Us: (780) 758-8776</p>
            <p className="text-muted italic">Environmentally Responsible, Community Oriented.</p>
            <p className="text-muted italic">Taking Care of Our Clients, One Bean at a Time.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}