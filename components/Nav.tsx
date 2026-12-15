'use client';

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import logo from '@/public/EBC-Logo.svg'
import { links } from '@/lib/data'

function Nav() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [isOpen])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-espresso/10 bg-cream/80 shadow-[0_8px_40px_-28px_rgba(43,23,20,0.35)] backdrop-blur-xl">
        <div className="container-modern">
          <div className="flex h-20 items-center justify-between gap-6">
            <Link href="/" className="flex-shrink-0 rounded-2xl transition hover:opacity-85" aria-label="Every Bean Counts home">
              <Image
                src={logo}
                alt="Every Bean Counts Logo"
                className="h-12 w-auto"
                priority
              />
            </Link>

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
              {links.map((link) => {
                const active = link.url === '/' ? pathname === '/' : pathname.startsWith(link.url)
                return (
                  <Link
                    key={link.name}
                    href={link.url}
                    className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                      active
                        ? 'text-white'
                        : 'text-espresso/75 hover:bg-white hover:text-espresso hover:shadow-sm'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="desktop-nav-active-pill"
                        className="absolute inset-0 rounded-full bg-espresso shadow-card"
                        transition={{ type: 'spring', stiffness: 420, damping: 36, mass: 0.8 }}
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </Link>
                )
              })}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <a href="tel:+17807588776" className="text-sm font-bold text-espresso/75 transition hover:text-rose-dark">
                (780) 758-8776
              </a>
              <Link href="/contact" className="btn-primary px-5 py-2.5">
                Contact us
              </Link>
            </div>

            <button
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-espresso/10 bg-white/80 text-espresso shadow-sm transition hover:bg-white lg:hidden"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
            >
              <svg className="h-5 w-5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div className={`fixed inset-0 z-40 bg-espresso-dark/35 backdrop-blur-sm transition-opacity lg:hidden ${isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`} onClick={() => setIsOpen(false)} />
      <aside className={`fixed right-0 top-0 z-50 h-full w-full max-w-sm transform bg-cream shadow-soft transition-transform duration-300 ease-out lg:hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <button
          className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-espresso/10 bg-white text-espresso shadow-sm"
          onClick={() => setIsOpen(false)}
          aria-label="Close menu"
        >
          <svg className="h-5 w-5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <div className="flex h-full flex-col p-6 pt-24">
          <nav className="space-y-2" aria-label="Mobile navigation">
            {links.map((link) => {
              const active = link.url === '/' ? pathname === '/' : pathname.startsWith(link.url)
              return (
                <Link
                  key={link.name}
                  href={link.url}
                  onClick={() => setIsOpen(false)}
                  className={`block rounded-2xl px-5 py-4 text-lg font-semibold transition ${
                    active ? 'bg-espresso text-white' : 'bg-white/70 text-espresso hover:bg-white'
                  }`}
                >
                  {link.name}
                </Link>
              )
            })}
          </nav>
          <div className="mt-auto space-y-3 border-t border-espresso/10 pt-6">
            <a href="tel:+17807588776" className="btn-secondary w-full">
              Call (780) 758-8776
            </a>
            <Link href="/contact" className="btn-primary w-full" onClick={() => setIsOpen(false)}>
              Book a consultation
            </Link>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Nav
