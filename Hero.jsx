import { useState } from 'react'
import { ArrowRight, Check, Clock3, MapPin, Monitor, ShieldCheck } from 'lucide-react'
import { heroContent, siteInfo } from '../data/siteContent'
import stephaniePortrait from '../assets/stephanie-portrait.jpg'
import FloralAccent from './FloralAccent'

const trustItems = [
  { label: 'In-person in Brighouse', icon: MapPin },
  { label: 'Online sessions available', icon: Monitor },
  { label: 'Confidential and supportive', icon: ShieldCheck },
]

export default function Hero() {
  const [imgError, setImgError] = useState(false)

  return (
    <section id="home" className="relative isolate overflow-hidden bg-cream pt-28 sm:pt-32 lg:pt-36">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[40rem] bg-[radial-gradient(circle_at_75%_20%,rgba(241,206,184,0.82),transparent_28%),radial-gradient(circle_at_10%_15%,rgba(195,201,179,0.35),transparent_24%),linear-gradient(145deg,rgba(251,247,240,1),rgba(245,233,220,0.84)_54%,rgba(232,235,225,0.75))]"
      />
      <FloralAccent className="absolute right-[-3rem] top-20 -z-10 opacity-[0.14]" size={250} />
      <FloralAccent className="absolute left-[-2rem] bottom-24 -z-10 opacity-[0.08]" size={210} />

      <div className="mx-auto max-w-6xl px-5 pb-20 pt-8 sm:px-8 sm:pb-24 lg:pt-12">
        <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <div className="max-w-2xl">
            <span className="mb-5 inline-flex rounded-full border border-border bg-surface/75 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-forest shadow-[0_8px_24px_rgba(48,59,48,0.05)]">
              Person-centred counselling
            </span>
            <h1 className="text-balance font-serif text-5xl font-semibold leading-[0.98] text-ink sm:text-6xl lg:text-[4.55rem]">
              {heroContent.headline}
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
              {heroContent.subheadline}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={siteInfo.enquiryLink} className="btn-primary group">
                {heroContent.ctaPrimary}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <a href="#services" className="btn-secondary">
                {heroContent.ctaSecondary}
              </a>
            </div>

            <div className="mt-8 grid gap-4 rounded-[1.5rem] border border-border/80 bg-surface/75 p-5 shadow-[0_18px_42px_rgba(48,59,48,0.05)] sm:grid-cols-3">
              {trustItems.map(item => {
                const Icon = item.icon
                return (
                  <div key={item.label} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-peach-wash text-forest">
                      <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold leading-snug text-ink/80">{item.label}</span>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[33rem] lg:ml-auto">
            <div className="absolute -left-5 top-10 h-28 w-28 rounded-full border border-sage/70 bg-peach/80 blur-[1px]" aria-hidden="true" />
            <div className="absolute -right-4 bottom-14 h-40 w-40 rounded-full bg-sage-light/70" aria-hidden="true" />

            <div className="soft-panel relative overflow-hidden p-3 shadow-[0_30px_80px_rgba(48,59,48,0.12)]">
              <div className="relative overflow-hidden rounded-[1.35rem] bg-peach-wash">
                {imgError ? (
                  <div className="flex aspect-[4/5] items-center justify-center bg-gradient-to-br from-peach to-sage-light px-8 text-center">
                    <div>
                      <span className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-cream text-2xl font-serif text-forest">
                        SA
                      </span>
                      <p className="text-sm text-ink/70">Stephanie Anne Counselling</p>
                    </div>
                  </div>
                ) : (
                  <img
                    src={stephaniePortrait}
                    alt="Stephanie, person-centred counsellor in Brighouse"
                    className="aspect-[4/5] w-full object-cover object-center"
                    onError={() => setImgError(true)}
                  />
                )}
                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/15 via-black/0 to-transparent" aria-hidden="true" />
                <FloralAccent className="absolute -right-10 -top-8 opacity-20" size={150} />
              </div>
            </div>

            <div className="absolute -bottom-7 left-4 max-w-[19rem] rounded-[1.35rem] border border-border bg-cream/95 px-5 py-4 shadow-[0_22px_55px_rgba(48,59,48,0.12)] backdrop-blur">
              <p className="font-serif text-[1.45rem] font-semibold leading-snug text-ink">
                Support that moves at your pace.
              </p>
              <p className="mt-2 flex items-center gap-2 text-xs font-semibold text-muted">
                <Check size={14} className="text-forest" aria-hidden="true" />
                Warm, confidential and non-judgemental
              </p>
            </div>

            <div className="absolute -top-6 right-3 rounded-[1.25rem] border border-border/80 bg-surface/90 px-4 py-3 shadow-[0_18px_45px_rgba(48,59,48,0.08)] backdrop-blur">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-muted">
                <Clock3 size={14} className="text-forest" aria-hidden="true" />
                Free first call
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">A gentle, no-obligation starting point</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
