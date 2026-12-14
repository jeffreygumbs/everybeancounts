'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaArrowRight, FaAward, FaCheckCircle, FaHeart, FaSearch } from 'react-icons/fa';
import MotionWrapper from '../components/motion/MotionWrapper';

const values = [
  {
    icon: FaSearch,
    title: 'Meticulous review',
    description: 'An extensive review process helps keep records accurate and expenses properly captured.',
  },
  {
    icon: FaAward,
    title: 'High standards',
    description: 'Our policies and procedures are designed to exceed professional accounting expectations.',
  },
  {
    icon: FaHeart,
    title: 'Community care',
    description: 'We believe business success should also create positive impact in the communities around us.',
  },
];

export default function About() {
  return (
    <main>
      <section className="page-hero pt-32">
        <div className="container-modern relative z-10 pb-20 pt-10 sm:pb-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <MotionWrapper type="slide" direction="left">
              <p className="eyebrow border-white/15 bg-white/10 text-rose-light">About us</p>
              <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl">
                Every bean truly does count.
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-white/75 sm:text-xl sm:leading-9">
                We are an Edmonton-based accounting firm serving clients across Canada with careful, professional, and reasonably priced accounting services.
              </p>
            </MotionWrapper>
            <motion.div
              className="rounded-[2rem] border border-white/10 bg-white/[0.07] p-7 backdrop-blur"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-rose-light">Mission</p>
              <p className="mt-4 font-display text-2xl font-semibold leading-snug">
                Help clients reach the next level of success while giving back to organizations that improve lives.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white/55">
        <div className="container-modern">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <MotionWrapper type="slide" direction="left" className="relative">
              <div className="absolute -inset-5 rounded-[3rem] bg-rose-light/25 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2.5rem] shadow-soft">
                <Image
                  src="/aboutImage1.png"
                  alt="Professional handshake"
                  width={700}
                  height={520}
                  className="h-full w-full object-cover"
                />
              </div>
            </MotionWrapper>

            <MotionWrapper type="slide" direction="right" className="space-y-7">
              <p className="eyebrow">Who we are</p>
              <h2 className="display-lg">Experienced accounting, delivered personally.</h2>
              <div className="space-y-5 text-lg leading-8 text-muted">
                <p>
                  At Every Bean Counts, we work to make every bean count for you. Much of our work is completed electronically, allowing us to serve clients in Edmonton and across Canada efficiently.
                </p>
                <p>
                  Our review process is designed to keep records accurate, identify missing expenses, and ensure eligible deductions and credits are carefully considered within CRA guidelines.
                </p>
                <p>
                  Every engagement is completed with professional care, clear communication, and a practical understanding of what small businesses need.
                </p>
              </div>
            </MotionWrapper>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-modern">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">How we work</p>
            <h2 className="display-lg mt-5">Care built into every file.</h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <MotionWrapper key={value.title} delay={index * 0.08} className="h-full">
                  <div className="card-modern h-full text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blush/70 text-2xl text-espresso">
                      <Icon />
                    </div>
                    <h3 className="mt-6 text-xl font-bold text-espresso">{value.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted">{value.description}</p>
                  </div>
                </MotionWrapper>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-sand/60">
        <div className="container-modern">
          <div className="grid items-center gap-10 overflow-hidden rounded-[2.5rem] bg-white/80 shadow-card ring-1 ring-espresso/5 lg:grid-cols-[0.45fr_0.55fr]">
            <div className="relative h-full min-h-[420px]">
              <Image
                src="/Sunni.png"
                alt="Sunni Stephan, owner of Every Bean Counts"
                fill
                className="object-cover object-top"
              />
            </div>
            <div className="p-8 sm:p-12 lg:py-16 lg:pr-16">
              <p className="eyebrow">Leadership</p>
              <h2 className="display-md mt-5">Sunni Stephan, B.Comm.</h2>
              <p className="mt-2 text-sm font-bold uppercase tracking-[0.18em] text-rose-dark">Founder & Owner</p>
              <div className="mt-7 space-y-5 leading-8 text-muted">
                <p>
                  Sunni is the founder and owner of Every Bean Counts Inc. Having successfully run several businesses, she understands firsthand what it takes to build and maintain a healthy company.
                </p>
                <p>
                  She holds a degree in accounting from the University of Alberta and gained experience with one of Alberta’s largest Chartered Accounting firms across tax and business administration.
                </p>
                <p>
                  With more than 14 years in public accounting and experience across several industries, Sunni helps clients understand important processes so they can reduce stress and manage costs confidently.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                {['14+ years experience', 'University of Alberta', 'Small business specialist'].map((badge) => (
                  <span key={badge} className="inline-flex items-center gap-2 rounded-full bg-blush/60 px-4 py-2 text-xs font-bold text-espresso">
                    <FaCheckCircle className="text-rose-dark" /> {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-modern">
          <div className="rounded-[2.5rem] bg-espresso p-8 text-center text-white shadow-soft sm:p-12">
            <h2 className="font-display text-4xl font-semibold sm:text-5xl">Ready to work together?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-white/70">
              Professional service, at a reasonable price — taking care of our clients, one bean at a time.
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
