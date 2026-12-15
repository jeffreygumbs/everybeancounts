import React from 'react';
import Link from 'next/link';
import { FaArrowRight, FaCalendarCheck, FaClock, FaEnvelope, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';
import type { IconType } from 'react-icons';
import { getSiteSettings } from '@/lib/sanity/fetch';

const appointmentSteps = [
  ['Reach out', 'Call, text, or email us with the service you need and your preferred appointment time.'],
  ['Choose a meeting format', 'Meet at your place of business or another agreed location, or work with us electronically.'],
  ['Prepare your documents', 'Use the relevant checklist to gather your records before your appointment or submission.'],
];

export default async function Contact() {
  const settings = await getSiteSettings()
  const phone = settings?.phone || '(780) 758-8776'
  const email = settings?.email || 'info@everybeancounts.ca'
  const phoneHref = `tel:+1${phone.replace(/\D/g, '').replace(/^1/, '')}`
  const emailHref = `mailto:${email}`

  const availability = [
    { label: 'Appointment availability', value: settings?.hoursSummary || 'Monday – Friday, 9 a.m. – 6 p.m.' },
    { label: 'Office hours', value: 'By appointment only' },
    { label: 'Meeting location', value: 'Your place of business or another agreed location' },
    { label: 'Outside regular hours', value: 'Limited accommodation may be available when necessary' },
  ];

  const contactMethods: Array<{
    icon: IconType;
    label: string;
    value: string;
    detail: string;
    href?: string;
  }> = [
    {
      icon: FaPhone,
      label: 'Phone or text',
      value: phone,
      detail: 'Call or text to arrange a convenient appointment time.',
      href: phoneHref,
    },
    {
      icon: FaEnvelope,
      label: 'Email',
      value: email,
      detail: 'Send questions, documents, or appointment requests.',
      href: emailHref,
    },
    {
      icon: FaMapMarkerAlt,
      label: 'Service area',
      value: 'Edmonton, Alberta',
      detail: settings?.locationSummary || 'Serving Edmonton and clients across Canada electronically.',
    },
  ];
  return (
    <main>
      <section className="page-hero pt-32">
        <div className="container-modern relative z-10 pb-20 pt-10 sm:pb-24">
          <div className="mx-auto max-w-4xl text-center">
            <p className="eyebrow border-white/15 bg-white/10 text-rose-light">Contact</p>
            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl">
              Let’s talk about what you need next.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/75 sm:text-xl">
              Whether you need help with corporate taxes, bookkeeping, payroll, or a personal return, we’re ready to help you move forward with clarity.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white/55">
        <div className="container-modern">
          <div className="grid gap-6 lg:grid-cols-3">
            {contactMethods.map((method) => {
              const Icon = method.icon;
              const content = (
                <>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blush/70 text-xl text-espresso transition group-hover:bg-espresso group-hover:text-white">
                    <Icon />
                  </div>
                  <p className="mt-7 text-sm font-bold uppercase tracking-[0.18em] text-rose-dark">{method.label}</p>
                  <p className="mt-2 text-xl font-bold text-espresso">{method.value}</p>
                  <p className="mt-3 text-sm leading-6 text-muted">{method.detail}</p>
                </>
              );

              return method.href ? (
                <a key={method.label} href={method.href} className="card-modern card-modern-hover group">
                  {content}
                </a>
              ) : (
                <div key={method.label} className="card-modern group">
                  {content}
                </div>
              );
            })}
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
            <div className="card-modern">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-espresso text-white">
                  <FaClock />
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-rose-dark">Appointments</p>
                  <h2 className="font-display text-3xl font-semibold text-espresso">Plan your meeting</h2>
                </div>
              </div>
              <div className="mt-8 space-y-3">
                {availability.map((item) => (
                  <div key={item.label} className="rounded-2xl bg-sand/60 px-5 py-4">
                    <p className="text-sm font-bold uppercase tracking-[0.14em] text-espresso/60">{item.label}</p>
                    <p className="mt-1 font-semibold leading-7 text-espresso">{item.value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-[1.5rem] bg-espresso p-6 text-white">
                <p className="text-sm leading-7 text-white/70">
                  {settings?.appointmentNote || 'Meetings are available at your place of business or another agreed location. Many engagements can also be completed electronically.'}
                </p>
                <Link href="/resources" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-rose-light transition hover:gap-3">
                  Prepare with a checklist <FaArrowRight className="text-xs" />
                </Link>
              </div>
            </div>

            <div className="card-modern bg-espresso text-white">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-rose-light">
                  <FaCalendarCheck />
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-rose-light">How it works</p>
                  <h2 className="font-display text-3xl font-semibold">Book with confidence</h2>
                </div>
              </div>
              <div className="mt-9 space-y-4">
                {appointmentSteps.map(([step, description], index) => (
                  <div key={step} className="flex gap-5 rounded-[1.5rem] bg-white/[0.07] p-5 ring-1 ring-white/10">
                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-white font-display text-lg font-semibold text-espresso">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-bold text-white">{step}</h3>
                      <p className="mt-2 text-sm leading-7 text-white/70">{description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href={phoneHref} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-bold text-espresso transition hover:-translate-y-0.5 hover:bg-cream">
                  Call or text <FaArrowRight className="text-xs" />
                </a>
                <a href={emailHref} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/10">
                  Email us <FaArrowRight className="text-xs" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
