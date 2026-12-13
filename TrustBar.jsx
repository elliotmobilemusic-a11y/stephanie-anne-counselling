import { Fragment } from 'react'
import { Award, Shield, CheckCircle, Lock, Laptop } from 'lucide-react'
import { trustSignals } from '../data/siteContent'

const icons = [Award, Shield, CheckCircle, Lock, Laptop]

export default function TrustBar() {
  return (
    <section className="border-y border-border/80 bg-sage-light/70 py-4 backdrop-blur-sm" aria-label="Trust signals">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <ul className="list-none flex flex-wrap items-center justify-center gap-x-2 gap-y-3">
          {trustSignals.map((signal, i) => {
            const Icon = icons[i % icons.length]
            return (
              <Fragment key={i}>
                <li className="flex items-center gap-2 text-ink/75">
                  <Icon size={14} className="shrink-0 text-forest" aria-hidden="true" />
                  <span className="whitespace-nowrap font-sans text-sm font-medium">
                    {signal.label}
                  </span>
                </li>
                {i < trustSignals.length - 1 && (
                  <li aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-forest/40 sm:block" />
                )}
              </Fragment>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
