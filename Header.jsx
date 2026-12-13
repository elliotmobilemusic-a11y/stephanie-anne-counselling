import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { siteInfo } from '../data/siteContent'
import Logo from './Logo'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'How I Help', href: '#services' },
  { label: 'Fees', href: '#fees' },
  { label: 'Online Counselling', href: '#online-counselling' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onKeyDown = event => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const onScroll = () => setScrolled(window.scrollY > 12)

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'pt-2' : 'pt-0'}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className={`transition-all duration-300 ${scrolled ? 'rounded-full border border-border/80 bg-cream/90 shadow-[0_18px_45px_rgba(48,59,48,0.08)] backdrop-blur-xl' : 'border-b border-border bg-cream/95 backdrop-blur-md'}`}>
          <div className="flex h-20 items-center justify-between gap-6 px-4 sm:px-6">
            <a href="#home" onClick={closeMenu} className="shrink-0" aria-label={`${siteInfo.businessName} home`}>
              <Logo />
            </a>

            <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
              {navLinks.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-semibold text-ink/75 transition-colors hover:text-forest"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <a
              href={siteInfo.enquiryLink}
              className="btn-primary hidden px-5 py-3 text-xs lg:inline-flex"
            >
              Make an enquiry
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(open => !open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/90 text-ink transition-colors hover:bg-peach lg:hidden"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-border bg-cream/95 backdrop-blur-xl transition-[max-height,opacity] duration-300 lg:hidden ${
          menuOpen ? 'max-h-[32rem] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-5" aria-label="Mobile navigation">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="rounded-2xl px-4 py-3 text-base font-semibold text-ink transition-colors hover:bg-peach hover:text-forest"
            >
              {link.label}
            </a>
          ))}
          <a
            href={siteInfo.enquiryLink}
            onClick={closeMenu}
            className="btn-primary mt-3 w-full"
          >
            Make an enquiry
          </a>
        </nav>
      </div>
    </header>
  )
}
