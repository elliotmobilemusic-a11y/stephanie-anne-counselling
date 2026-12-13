import { useState } from 'react'
import { CheckCircle, HeartHandshake, Leaf, ShieldCheck } from 'lucide-react'
import { aboutContent } from '../data/siteContent'
import stephaniePortrait from '../assets/stephanie-portrait.jpg'
import FloralAccent from './FloralAccent'

const highlights = [
  { label: 'Warm, empathetic support', icon: HeartHandshake },
  { label: 'Grief and bereavement focus', icon: Leaf },
  { label: 'Confidential and professional', icon: ShieldCheck },
]

export default function About() {
  const [imgError, setImgError] = useState(false)

  return (
    <section id="about" className="relative overflow-hidden bg-cream py-20 sm:py-28">
      <FloralAccent className="absolute left-[-3rem] top-14 opacity-[0.1]" size={240} />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -bottom-7 -right-5 h-52 w-52 rounded-full bg-peach/60" aria-hidden="true" />
            <div className="soft-panel relative overflow-hidden p-3 shadow-[0_28px_70px_rgba(48,59,48,0.09)]">
              <div className="overflow-hidden rounded-[1.25rem] bg-peach-wash">
                {imgError ? (
                  <div className="flex aspect-[4/5] items-center justify-center bg-gradient-to-br from-peach to-sage-light text-center">
                    <span className="font-serif text-5xl text-forest">SA</span>
                  </div>
                ) : (
                  <img
                    src={stephaniePortrait}
                    alt="Stephanie, counsellor based in Brighouse"
                    className="aspect-[4/5] w-full object-cover object-center"
                    onError={() => setImgError(true)}
                  />
                )}
              </div>
            </div>

            <div className="absolute -bottom-5 left-5 rounded-[1.25rem] border border-border bg-cream/95 px-5 py-4 shadow-[0_18px_50px_rgba(48,59,48,0.1)]">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Registered member</p>
              <p className="mt-1 font-serif text-2xl font-semibold leading-none text-ink">BACP</p>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <p className="section-label mb-3">About Stephanie</p>
            <h2 className="section-heading mb-6">{aboutContent.heading}</h2>
            <p className="mb-7 text-balance font-serif text-2xl italic leading-snug text-forest sm:text-[2rem]">
              “{aboutContent.intro}”
            </p>

            <div className="grid gap-3 sm:grid-cols-3">
              {highlights.map(item => {
                const Icon = item.icon
                return (
                  <div key={item.label} className="rounded-[1.2rem] border border-border bg-surface/80 p-4 shadow-[0_10px_24px_rgba(48,59,48,0.04)]">
                    <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-peach-wash text-forest">
                      <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <p className="text-sm font-semibold leading-snug text-ink/80">{item.label}</p>
                  </div>
                )
              })}
            </div>

            <div className="mt-7 space-y-4">
              {aboutContent.body.map(paragraph => (
                <p key={paragraph} className="text-base leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 rounded-[1.35rem] border border-border bg-surface/50 p-5">
              <div className="flex flex-wrap gap-2.5">
                {aboutContent.credentials.map(credential => (
                  <span
                    key={credential}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-cream px-4 py-2 text-sm font-semibold text-ink/80"
                  >
                    <CheckCircle size={14} className="text-forest" aria-hidden="true" />
                    {credential}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
