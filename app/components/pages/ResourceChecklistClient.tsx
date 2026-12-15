'use client'

import { motion } from 'framer-motion'

type ResourceSection = {
  _key: string
  heading: string
  intro?: string
  items?: string[]
}

type ResourceChecklistClientProps = {
  resource: {
    title: string
    description?: string
    sections: ResourceSection[]
  }
  contact: {
    phone: string
    phoneHref: string
    email: string
    emailHref: string
  }
}

export default function ResourceChecklistClient({ resource, contact }: ResourceChecklistClientProps) {
  return (
    <main className="pt-24">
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
            {resource.title}
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="max-w-3xl"
          >
            {resource.description && <p className="text-lg mb-4">{resource.description}</p>}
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

      <section className="py-16">
        <div className="container-modern">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-4xl mx-auto space-y-12"
          >
            {resource.sections.map((section) => (
              <motion.section
                key={section._key}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="card-modern"
              >
                <h2 className="font-display text-2xl font-semibold text-espresso mb-6">{section.heading}</h2>
                {section.intro && <p className="text-muted mb-4">{section.intro}</p>}
                {section.items?.length ? (
                  <div className="space-y-4">
                    {section.items.map((item) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4 }}
                        className="flex items-start space-x-4 rounded-lg p-4 transition-colors hover:bg-gray-50"
                      >
                        <div className="mt-1 flex-shrink-0">
                          <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-espresso">
                            <div className="h-3 w-3 rounded-full bg-rose" />
                          </div>
                        </div>
                        <p className="flex-grow text-muted">{item}</p>
                      </motion.div>
                    ))}
                  </div>
                ) : null}
              </motion.section>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-lg bg-blush/20 p-8 text-center"
            >
              <p className="text-muted mb-4">
                If you have any questions, contact us at{' '}
                <a href={contact.phoneHref} className="font-semibold text-espresso transition-colors hover:text-rose">
                  {contact.phone}
                </a>{' '}
                or{' '}
                <a href={contact.emailHref} className="font-semibold text-espresso transition-colors hover:text-rose">
                  {contact.email}
                </a>
                .
              </p>
              <p className="text-muted">
                It is a pleasure to be of service to you. We look forward to helping your business reach its next level of success because every bean counts.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
