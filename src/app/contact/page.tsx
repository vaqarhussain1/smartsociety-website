'use client'

import { FormEvent, useState } from 'react'
import Link from 'next/link'
import { Mail, Phone, MapPin, MessageCircle, Clock, ArrowRight } from 'lucide-react'

const contactDetails = [
  {
    icon: Phone,
    label: 'Phone',
    value: '+92 321 851 3500',
    href: 'tel:+923218513500',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'info@webcom-technologies.com',
    href: 'mailto:info@webcom-technologies.com',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat with us on WhatsApp',
    href: "https://wa.me/923218513500?text=Hi%2C%20I'm%20interested%20in%20SmartSociety",
  },
  {
    icon: MapPin,
    label: 'Office',
    value: 'Lahore, Pakistan',
    href: null,
  },
  {
    icon: Clock,
    label: 'Response Time',
    value: 'Within 24 hours on all channels',
    href: null,
  },
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    const name = data.get('name') as string
    const email = data.get('email') as string
    const phone = data.get('phone') as string
    const society = data.get('society') as string
    const units = data.get('units') as string
    const message = data.get('message') as string

    const subject = `SmartSociety Demo Request — ${society || name}`
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      society ? `Society / Organisation: ${society}` : '',
      units ? `Approximate Units: ${units}` : '',
      message ? `\nMessage:\n${message}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    window.location.href = `mailto:info@webcom-technologies.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSubmitted(true)
  }

  return (
    <>
      {/* ── Page hero ────────────────────────────────────────── */}
      <section className="[background-color:var(--color-navy)] pt-32 pb-20">
        <div className="mx-auto max-w-[1200px] px-6 md:px-12">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[var(--color-teal)]">
              Contact Us
            </p>
            <h1 className="text-white mb-6">
              Book a Free Live Demo
            </h1>
            <p className="text-white/70 text-xl leading-relaxed">
              See SmartSociety running on a society just like yours.
              Our team will walk you through every module — billing,
              security, the resident app — in under 30 minutes.
            </p>
          </div>
        </div>
      </section>

      {/* ── Form + contact info ───────────────────────────────── */}
      <section className="[background-color:var(--color-surface)] py-24">
        <div className="mx-auto max-w-[1200px] px-6 md:px-12">
          <div className="grid gap-16 lg:grid-cols-2">

            {/* Form */}
            <div>
              <h2 className="text-[var(--color-navy)] mb-2 text-2xl font-semibold">
                Send Us a Message
              </h2>
              <p className="text-[var(--color-text-mid)] mb-8">
                Fill in the form and we&apos;ll reach out within 24 hours to
                schedule your demo at a time that suits you.
              </p>

              {submitted ? (
                <div
                  className="rounded-[var(--radius-lg)] p-8 text-center"
                  style={{
                    background: 'rgba(15,184,201,0.08)',
                    border: '1px solid rgba(15,184,201,0.25)',
                  }}
                >
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-teal)]/15">
                    <MessageCircle size={24} className="text-[var(--color-teal)]" aria-hidden="true" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-[var(--color-navy)]">
                    Your email client has opened
                  </h3>
                  <p className="text-[var(--color-text-mid)] text-sm">
                    Send the pre-filled email to reach our team. We&apos;ll respond
                    within 24 hours to confirm your demo slot.
                  </p>
                  <p className="mt-4 text-sm text-[var(--color-text-mid)]">
                    Prefer WhatsApp?{' '}
                    <a
                      href="https://wa.me/923218513500"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[var(--color-teal)] hover:underline"
                    >
                      Chat with us directly →
                    </a>
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-[var(--color-text-dark)]">
                        Full Name <span aria-hidden="true" className="text-[var(--color-error)]">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[var(--color-text-dark)] outline-none placeholder:text-gray-400 focus:border-[var(--color-teal)] focus:ring-2 focus:ring-[var(--color-teal)]/20 transition"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-[var(--color-text-dark)]">
                        Email Address <span aria-hidden="true" className="text-[var(--color-error)]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[var(--color-text-dark)] outline-none placeholder:text-gray-400 focus:border-[var(--color-teal)] focus:ring-2 focus:ring-[var(--color-teal)]/20 transition"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-[var(--color-text-dark)]">
                        Phone / WhatsApp <span aria-hidden="true" className="text-[var(--color-error)]">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        inputMode="tel"
                        placeholder="+92 3XX XXXXXXX"
                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[var(--color-text-dark)] outline-none placeholder:text-gray-400 focus:border-[var(--color-teal)] focus:ring-2 focus:ring-[var(--color-teal)]/20 transition"
                      />
                    </div>
                    <div>
                      <label htmlFor="society" className="mb-1.5 block text-sm font-medium text-[var(--color-text-dark)]">
                        Society / Organisation
                      </label>
                      <input
                        id="society"
                        name="society"
                        type="text"
                        autoComplete="organization"
                        placeholder="e.g. Green Valley Residencia"
                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[var(--color-text-dark)] outline-none placeholder:text-gray-400 focus:border-[var(--color-teal)] focus:ring-2 focus:ring-[var(--color-teal)]/20 transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="units" className="mb-1.5 block text-sm font-medium text-[var(--color-text-dark)]">
                      Approximate Number of Units
                    </label>
                    <input
                      id="units"
                      name="units"
                      type="number"
                      min="1"
                      placeholder="e.g. 450"
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[var(--color-text-dark)] outline-none placeholder:text-gray-400 focus:border-[var(--color-teal)] focus:ring-2 focus:ring-[var(--color-teal)]/20 transition"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-[var(--color-text-dark)]">
                      Message <span className="text-gray-400 font-normal">(optional)</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Tell us about your society or any specific requirements..."
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[var(--color-text-dark)] outline-none placeholder:text-gray-400 focus:border-[var(--color-teal)] focus:ring-2 focus:ring-[var(--color-teal)]/20 transition resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-teal)] px-7 font-semibold text-[var(--color-navy)] transition-colors hover:bg-[var(--color-teal-dark)]"
                  >
                    Send Demo Request
                    <ArrowRight size={18} aria-hidden="true" />
                  </button>

                  <p className="text-xs text-center text-[var(--color-text-mid)]">
                    This will open your email client with your details pre-filled.
                  </p>
                </form>
              )}
            </div>

            {/* Contact info */}
            <div>
              <h2 className="text-[var(--color-navy)] mb-2 text-2xl font-semibold">
                Get in Touch Directly
              </h2>
              <p className="text-[var(--color-text-mid)] mb-8">
                Prefer to reach us directly? Use any of the channels below.
                Our team is available during business hours and responds
                within 24 hours.
              </p>

              <div className="space-y-4 mb-10">
                {contactDetails.map(({ icon: Icon, label, value, href }) => (
                  <div
                    key={label}
                    className="flex items-center gap-4 rounded-xl bg-white p-4"
                    style={{ border: '1px solid rgba(0,0,0,0.06)', boxShadow: '0 1px 8px rgba(0,0,0,0.04)' }}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--color-teal)]/10">
                      <Icon size={18} className="text-[var(--color-teal)]" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[var(--color-text-mid)] uppercase tracking-wide">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith('http') ? '_blank' : undefined}
                          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="text-sm font-medium text-[var(--color-navy)] hover:text-[var(--color-teal)] transition-colors"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-[var(--color-navy)]">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/923218513500?text=Hi%2C%20I'm%20interested%20in%20a%20SmartSociety%20demo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[52px] items-center justify-center gap-2 rounded-xl font-semibold transition-colors"
                style={{ background: '#25D366', color: '#ffffff' }}
              >
                <MessageCircle size={20} aria-hidden="true" />
                Chat with Us on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
