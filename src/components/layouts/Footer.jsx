import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const footerLinks = [
  { label: 'Overview', to: '/' },
  { label: 'At a Glance', to: '/about' },
  { label: 'Leadership', to: '#' },
  { label: 'Strategic Review', to: '#' },
  { label: 'Business Review', to: '#' },
  { label: 'Sustainability Review', to: '/about' },
  { label: 'Financial Statements', to: '#' },
]

export default function Footer() {
  const { pathname } = useLocation()

  const handleLogoClick = (e) => {
    if (pathname === '/') {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <footer className="mt-20 relative isolate w-full overflow-x-clip border-t border-saib-warm-gray bg-saib-cool-gray text-white">
      <div className="mx-auto w-full max-w-1628 py-48 ps-[clamp(16px,7.0833vw,136px)] pe-[clamp(16px,7.3438vw,141px)] xl:py-72 min-[1920px]:max-w-none">
        <div className="flex flex-col justify-between gap-32 border-b border-white/15 pb-40 min-[900px]:flex-row min-[900px]:items-start min-[1920px]:gap-[calc(32px+(100vw-1920px)*0.03)]">
          <div className="flex max-w-md flex-col gap-16">
            <Link
              to="/"
              onClick={handleLogoClick}
              aria-label="The Saudi Investment Bank - Home"
              className="flex min-w-0 shrink-0"
            >
              <img
                src="/icones/logo.svg"
                alt="The Saudi Investment Bank"
                className="h-40 md:h-50 xl:h-83 w-auto object-contain "
              />
            </Link>
            <p className="text-[clamp(13px,1vw,18px)] font-light text-saib-warm-gray lh-120">
              The Saudi Investment Bank (SAIB) — 2025 performance highlights, governance standards, and financial milestones.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="w-full max-w-2xl">
            <ul className="grid grid-cols-2 gap-x-24 gap-y-12 sm:grid-cols-3 min-[1920px]:gap-x-[calc(24px+(100vw-1920px)*0.03)]">
              {footerLinks.map(({ label, to, href }) => {
                const linkClassName =
                  'inline-block py-4 text-[clamp(14px,1.05vw,20px)] font-light text-white transition-colors duration-300 ease-in-out hover:text-saib-yellow focus-visible:text-saib-yellow focus-visible:outline-none lh-120'

                return (
                  <li key={label}>
                    {to ? (
                      <Link to={to} className={linkClassName}>
                        {label}
                      </Link>
                    ) : (
                      <a href={href} className={linkClassName}>
                        {label}
                      </a>
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>

        <div className="mt-24 flex flex-col items-start justify-between gap-12 text-[clamp(12px,0.9vw,16px)] font-light text-saib-warm-gray sm:flex-row sm:items-center lh-120">
          <p>© {new Date().getFullYear()} The Saudi Investment Bank. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-24">
            <a
              href="#"
              className="transition-colors duration-300 hover:text-saib-yellow focus-visible:text-saib-yellow focus-visible:outline-none"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="transition-colors duration-300 hover:text-saib-yellow focus-visible:text-saib-yellow focus-visible:outline-none"
            >
              Terms of Use
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}