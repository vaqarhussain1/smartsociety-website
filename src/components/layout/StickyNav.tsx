'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { m, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/cn'
import { mainNav, ctaButtons } from '@/data/navigation'

export function NavSentinel() {
  return (
    <div
      id="nav-sentinel"
      aria-hidden="true"
      className="pointer-events-none absolute top-0 h-px w-full"
    />
  )
}

export function StickyNav() {
  const pathname = usePathname()
  const reducedMotion = useReducedMotion()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const hamburgerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  // IntersectionObserver on NavSentinel — never use window.scrollY polling
  useEffect(() => {
    const sentinel = document.getElementById('nav-sentinel')
    if (!sentinel) return
    const observer = new IntersectionObserver(
      ([entry]) => setIsScrolled(!entry.isIntersecting),
      { threshold: 0 }
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])

  // Escape key dismiss + focus restore
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false)
        hamburgerRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  // Outside tap dismiss
  useEffect(() => {
    if (!isOpen) return
    const handleOutside = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('pointerdown', handleOutside)
    return () => document.removeEventListener('pointerdown', handleOutside)
  }, [isOpen])

  // Focus trap inside mobile menu
  useEffect(() => {
    if (!isOpen || !menuRef.current) return
    const focusable = menuRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])'
    )
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    first?.focus()

    const trap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault()
          last?.focus()
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault()
          first?.focus()
        }
      }
    }
    document.addEventListener('keydown', trap)
    return () => document.removeEventListener('keydown', trap)
  }, [isOpen])

  const primary = ctaButtons.find((c) => c.variant === 'primary')
  const secondary = ctaButtons.find((c) => c.variant === 'secondary')

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out',
        isScrolled
          ? '[background-color:rgb(10_22_40/0.9)] backdrop-blur-xl'
          : 'bg-transparent'
      )}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4 md:px-12">
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-bold text-[var(--color-white)]"
          aria-label="SmartSociety — Home"
        >
          SmartSociety
        </Link>

        {/* Desktop nav links */}
        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {mainNav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-sm text-[var(--color-white)] transition-colors hover:text-[var(--color-teal)]',
                pathname === link.href && 'font-medium text-[var(--color-teal)]'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 md:flex">
          {secondary && (
            <Link
              href={secondary.href}
              className="flex min-h-[44px] items-center rounded-lg border border-[var(--color-teal)] px-5 py-2.5 text-sm font-semibold text-[var(--color-teal)] transition-colors hover:bg-[var(--color-teal)] hover:text-[var(--color-navy)]"
            >
              {secondary.label}
            </Link>
          )}
          {primary && (
            <Link
              href={primary.href}
              className="flex min-h-[44px] items-center rounded-lg bg-[var(--color-teal)] px-5 py-2.5 text-sm font-semibold text-[var(--color-navy)] transition-colors hover:bg-[var(--color-teal-dark)]"
            >
              {primary.label}
            </Link>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          ref={hamburgerRef}
          onClick={() => setIsOpen((v) => !v)}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          {...(isOpen ? { 'aria-controls': 'mobile-menu' } : {})}
          className="flex h-11 w-11 items-center justify-center rounded-lg text-[var(--color-white)] transition-colors hover:bg-[var(--color-white)]/10 md:hidden"
        >
          {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile menu panel */}
      <AnimatePresence>
        {isOpen && (
          <m.div
            id="mobile-menu"
            ref={menuRef}
            aria-label="Mobile navigation"
            initial={reducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.2, ease: 'easeOut' }}
            className="border-t border-[var(--color-white)]/10 [background-color:rgb(10_22_40/0.97)] px-6 py-6 md:hidden"
          >
            <nav aria-label="Mobile navigation links" className="flex flex-col gap-1">
              {mainNav.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'block rounded-lg px-4 py-3 text-base text-[var(--color-white)] transition-colors hover:bg-[var(--color-white)]/10',
                    pathname === link.href && 'font-medium text-[var(--color-teal)]'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            {primary && (
              <div className="mt-6 border-t border-[var(--color-white)]/10 pt-6">
                <Link
                  href={primary.href}
                  onClick={() => setIsOpen(false)}
                  className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[var(--color-teal)] px-6 font-semibold text-[var(--color-navy)] transition-colors hover:bg-[var(--color-teal-dark)]"
                >
                  {primary.label}
                </Link>
              </div>
            )}
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}
