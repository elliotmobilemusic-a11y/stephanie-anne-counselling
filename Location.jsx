import { Home, MapPin, Monitor, Train } from 'lucide-react'
import { locationContent } from '../data/siteContent'

const details = [
  {
    title: 'Brighouse, West Yorkshire',
    text: 'A private counselling space for face-to-face sessions.',
    icon: MapPin,
  },
  {
    title: 'Full address after booking',
    text: 'The full address and arrival details are shared once your appointment is confirmed.',
    icon: Home,
  },
  {
    title: 'Online counselling available',
    text: 'Secure video sessions are available if online support feels more accessible.',
    icon: Monitor,
  },
]

export default function Location() {
  return (
    <section id="online-counselling" className="bg-sage-wash py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <p className="section-label mb-3">Brighouse and online</p>
            <h2 className="section-heading mb-5">Counselling in Brighouse, West Yorkshire</h2>
            <p className="section-subheading">{locationContent.description}</p>

            <div className="mt-6 rounded-[1.35rem] border border-border bg-surface/75 p-5 shadow-[0_14px_34px_rgba(48,59,48,0.05)]">
              <div className="flex items-start gap-3">
                <Train size={18} className="mt-1 shrink-0 text-forest" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-muted">
                  Brighouse is accessible from Halifax, Huddersfield and the surrounding West Yorkshire
                  area. Please ask if you have access needs or travel questions before booking.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {details.map(item => {
              const Icon = item.icon
              return (
                <article key={item.title} className="card flex items-start gap-4 bg-surface/65">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-sage-light text-forest">
                    <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-serif text-[1.45rem] font-semibold leading-tight text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
