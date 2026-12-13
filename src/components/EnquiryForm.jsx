import { useRef, useState } from 'react'
import { CheckCircle, Send } from 'lucide-react'
import { siteInfo } from '../data/siteContent'

const endpoint = 'https://formspree.io/f/meakgkop'

export default function EnquiryForm() {
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const submitting = useRef(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (!endpoint || submitting.current) return
    const form = event.currentTarget
    const data = new FormData(form)
    submitting.current = true
    setStatus('sending')
    setError('')
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      })
      const result = await response.json().catch(() => null)
      if (!response.ok || result?.ok === false || !result) {
        throw new Error(response.status === 429 ? 'rate-limit' : 'submission-failed')
      }
      form.reset()
      setStatus('success')
    } catch (err) {
      setStatus('error')
      setError(err.message === 'rate-limit'
        ? 'Too many enquiries have been sent recently. Please try again later or contact me directly.'
        : 'Your enquiry could not be confirmed. Please try again or contact me directly by phone or email.')
    } finally {
      submitting.current = false
    }
  }

  if (!endpoint) {
    return (
      <div className="rounded-2xl border border-border bg-surface/70 p-5 text-sm leading-relaxed text-ink" role="status">
        The online enquiry form is currently unavailable. Please{' '}
        <a className="font-semibold text-forest underline" href={`mailto:${siteInfo.email}`}>email me</a>{' '}
        or <a className="font-semibold text-forest underline" href={`tel:${siteInfo.phone.replace(/\s/g, '')}`}>give me a call</a>.
      </div>
    )
  }

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-border bg-surface p-6" role="status" aria-live="polite">
        <CheckCircle className="mb-3 text-forest" size={30} aria-hidden="true" />
        <h4 className="mb-2 font-serif text-2xl font-semibold">Thank you for getting in touch</h4>
        <p className="text-sm text-muted">Your enquiry has been sent. I aim to get back to you within 24–48 hours.</p>
        <button type="button" className="btn-secondary mt-5" onClick={() => setStatus('idle')}>Send another enquiry</button>
      </div>
    )
  }

  return (
    <form action={endpoint} method="POST" onSubmit={handleSubmit} aria-busy={status === 'sending'} className="space-y-4">
      <p className="text-xs text-muted">Fields marked * are required.</p>
      <fieldset disabled={status === 'sending'} className="min-w-0 space-y-4 disabled:opacity-70">
        <div>
          <label className="input-label" htmlFor="enquiry-name">Your name *</label>
          <input className="input-field bg-surface" id="enquiry-name" name="name" autoComplete="name" required maxLength={120} placeholder="Full name" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="input-label" htmlFor="enquiry-email">Email address *</label>
            <input className="input-field bg-surface" id="enquiry-email" type="email" name="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" />
          </div>
          <div>
            <label className="input-label" htmlFor="enquiry-phone">Phone (optional)</label>
            <input className="input-field bg-surface" id="enquiry-phone" type="tel" name="phone" autoComplete="tel" maxLength={40} placeholder="Phone number" />
          </div>
        </div>
        <div>
          <label className="input-label" htmlFor="enquiry-session">What are you interested in?</label>
          <select className="input-field bg-surface" id="enquiry-session" name="session_preference" defaultValue="">
            <option value="">Please select (optional)</option>
            <option>Free telephone consultation</option>
            <option>In-person counselling</option>
            <option>Online counselling</option>
            <option>Student concession</option>
            <option>General enquiry / not sure yet</option>
          </select>
        </div>
        <div>
          <label className="input-label" htmlFor="enquiry-message">General questions (optional)</label>
          <textarea className="input-field min-h-[7rem] resize-y bg-surface" id="enquiry-message" name="message" rows={4} maxLength={1000} aria-describedby="enquiry-privacy" placeholder="For example, questions about availability or appointments." />
        </div>
        <div hidden aria-hidden="true">
          <label htmlFor="enquiry-gotcha">Leave this field empty</label>
          <input id="enquiry-gotcha" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
        </div>
        <input type="hidden" name="_subject" value="New website enquiry — Stephanie Anne Counselling" />
        <p id="enquiry-privacy" className="text-xs leading-relaxed text-muted">
          This form uses Formspree to deliver your contact details to Stephanie so she can respond. Please do not include medical information, sensitive personal details or urgent crisis information. You can read <a href="https://formspree.io/legal/privacy-policy/" target="_blank" rel="noopener noreferrer" className="font-semibold text-forest underline">Formspree&apos;s privacy policy</a> for information about its service.
        </p>
      </fieldset>
      {error && <p role="alert" className="rounded-xl border border-coral bg-surface p-3 text-sm text-ink">{error}</p>}
      <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0">
        <Send size={16} aria-hidden="true" />
        {status === 'sending' ? 'Sending your enquiry…' : 'Send enquiry'}
      </button>
      <span className="sr-only" role="status">{status === 'sending' ? 'Sending your enquiry.' : ''}</span>
    </form>
  )
}
