import { Mail, MapPin, MessageSquareHeart, Phone } from 'lucide-react'
import { contactContent, siteInfo } from '../data/siteContent'
import EnquiryForm from './EnquiryForm'

export default function Contact() {
  const socialLinks = [
    { label: 'Facebook', href: siteInfo.facebookUrl },
    { label: 'Instagram', href: siteInfo.instagramUrl },
  ].filter(link => link.href && link.href !== '#')

  return (
    <section id="contact" className="relative overflow-hidden bg-linen py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(251,247,240,0.6),rgba(251,247,240,0))]"
      />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="section-label mb-3">Contact</p>
          <h2 className="section-heading mb-4">{contactContent.heading}</h2>
          <p className="section-subheading">{contactContent.intro}</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <div id="enquiry" className="card flex scroll-mt-28 flex-col bg-cream p-7 sm:p-9">
            <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-peach text-forest">
              <MessageSquareHeart size={26} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <h3 className="mb-3 font-serif text-3xl font-semibold text-ink">Make an enquiry</h3>
            <p className="mb-6 max-w-md text-sm leading-relaxed text-muted">
              Leave your contact details and any general questions, and I&apos;ll get back to you —
              usually within 24&ndash;48 hours.
            </p>
            <EnquiryForm />
          </div>

          <div className="flex flex-col gap-5">
            <div className="rounded-[1.5rem] bg-forest p-7 text-white shadow-[0_24px_70px_rgba(48,59,48,0.16)] sm:p-8">
              <h3 className="mb-2 font-serif text-3xl font-semibold text-white">Prefer to talk first?</h3>
              <p className="mb-6 text-sm leading-relaxed text-white/95">
                A free telephone consultation is a gentle way to ask questions and see whether
                counselling with Stephanie feels right for you. Call or send an enquiry and we&apos;ll
                arrange a time.
              </p>
              <a
                href={`tel:${siteInfo.phone.replace(/\s/g, '')}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-cream px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-peach"
              >
                <Phone size={15} aria-hidden="true" />
                {siteInfo.phone}
              </a>
            </div>

            <div className="card bg-cream">
              <h3 className="mb-5 font-serif text-2xl font-semibold text-ink">Contact details</h3>
              <div className="space-y-4">
                <a href={`tel:${siteInfo.phone.replace(/\s/g, '')}`} className="group flex items-center gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-peach text-forest">
                    <Phone size={15} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-[0.14em] text-muted">Phone</span>
                    <span className="text-sm font-semibold text-ink group-hover:text-forest">{siteInfo.phone}</span>
                  </span>
                </a>
                <a href={`mailto:${siteInfo.email}`} className="group flex items-center gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-peach text-forest">
                    <Mail size={15} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-[0.14em] text-muted">Email</span>
                    <span className="break-all text-sm font-semibold text-ink group-hover:text-forest">{siteInfo.email}</span>
                  </span>
                </a>
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-peach text-forest">
                    <MapPin size={15} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-[0.14em] text-muted">Location</span>
                    <span className="text-sm font-semibold text-ink">{siteInfo.location}</span>
                  </span>
                </div>
              </div>

              {socialLinks.length > 0 && (
                <div className="mt-6 border-t border-border pt-5">
                  <div className="flex flex-wrap gap-3">
                    {socialLinks.map(link => (
                      <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="btn-secondary px-4 py-2 text-xs">
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="rounded-[1.25rem] border border-border bg-peach-wash/90 p-5">
              <p className="text-sm leading-relaxed text-ink/75">
                Stephanie Anne Counselling is not an emergency service. If you are in immediate
                danger or need urgent support, please call 999, contact NHS 111, or contact
                Samaritans on 116 123.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
