import { Heart, Leaf, MapPin, Monitor, ArrowRight } from 'lucide-react'
import { services, siteInfo } from '../data/siteContent'

const iconMap = { Heart, Leaf, Monitor, MapPin }

export default function Services() {
  return (
    <section id="services" className="relative bg-sage-wash py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="section-label mb-3">How I Help</p>
            <h2 className="section-heading mb-5">How I can help</h2>
            <p className="section-subheading max-w-2xl">
              Person-centred counselling offers a steady, compassionate space to explore what feels
              heavy, confusing or painful, without being rushed or judged.
            </p>
          </div>

          <a href={siteInfo.enquiryLink} className="btn-secondary self-start lg:self-auto">
            Make an enquiry
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Heart

            return (
              <article key={service.id} className="card group relative overflow-hidden bg-surface">
                <div className="absolute right-5 top-4 font-serif text-5xl leading-none text-sage/25" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-peach-wash text-forest">
                  <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                </div>
                <h3 className="mb-3 pr-8 font-serif text-[1.55rem] font-semibold leading-tight text-ink">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
