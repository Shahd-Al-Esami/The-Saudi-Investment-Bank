import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
const links = [
  { label: 'Overview', to: '/' },
  { label: 'Leadership', to: '#' },
  { label: 'Strategic Review', to: '#' },
  { label: 'Business Review', to: '#' },
  { label: 'Sustainability Review', to: '/about' },
  { label: 'Financial Statements', to: '#' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
<header className="sticky top-0 z-70 flex h-[var(--nav-h)] w-full items-center justify-between gap-12 rounded-b-small bg-nav-bg px-16 sm:px-24 md:px-32 xl:px-112">        <Link
          to="#"
          lang="ar"
          className="flex shrink-0 items-center gap-4 text-sm font-light text-black sm:text-lg"
        >
          <span className="whitespace-nowrap lh-120 text-lg font-light">العربية</span>
          <img
            src="/icones/transulate.svg"
            alt=""
            className="h-32 w-36 object-contain sm:h-45 sm:w-51"
          />
        </Link>

       <Link to="/" className="flex min-w-0 shrink-0 items-center justify-center">
  <img
    src="/icones/logo.svg"
    alt="The Saudi Investment Bank"
    width={284}
    height={83}
    className="h-[clamp(2.25rem,4.3229vw,5.1875rem)] w-auto object-contain"
  />
</Link>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
          className="flex shrink-0 cursor-pointer text-lg items-center justify-end gap-6 font-light text-saib-cool-gray focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saib-cool-gray"
        >
          {open ? (
            <img src="/icones/close.svg" alt="" className="size-24" />
          ) : (
            <span className=" flex justify-center  p-3">
              <img
                src="/icones/table_menu.svg"
                alt=""
                className="size-35!  object-contain sm:size-35"
              />
              <span className=" inline-flex h-24 items-center justify-center py-5.5 whitespace-nowrap text-center text-sm font-light lh-120 text-saib-cool-gray sm:w-55 sm:text-lg">
                Menu
              </span>
            </span>
          )}
        </button>
      </header>



<nav
        id="site-menu"
        aria-label="Main"
        className={`fixed inset-x-0 top-[var(--nav-h)] bottom-0 z-60 overflow-y-auto overscroll-contain bg-nav-bg pb-24
          transition-[translate,visibility] duration-1000 ease-[cubic-bezier(0.42,0,0.58,1)]
          motion-reduce:transition-none
          ${open ? 'visible translate-x-0' : 'invisible translate-x-full rtl:-translate-x-full'}`}
      >
             {/* الشكل الزخرفي (مخفي على الموبايل) */}
      <div className="pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden md:block">
        <img
          src="/icones/Vector1.svg"
          alt=""
          aria-hidden="true"
          className="absolute top-[clamp(14rem,23.9583vw,28.75rem)] end-[clamp(15.5rem,27.2396vw,32.6875rem)] h-auto w-[clamp(22rem,73.125vw,87.65rem)] max-w-none translate-x-1/2 rtl:-translate-x-1/2 object-contain animate-figma-rise motion-reduce:animate-none"
        />
      </div>

      <ul className="mt-[clamp(1rem,14.44dvh,9.75rem)] flex flex-col gap-[clamp(0.25rem,2.22dvh,1.5rem)] ps-[clamp(1rem,7.0833vw,8.5rem)] pe-16">
        {links.map(({ label, to }) => (
          <li key={label}>
            <Link
              to={to}
              onClick={() => setOpen(false)}
              className="inline-block rounded-normal border border-transparent px-[clamp(0.75rem,1.25vw,1.5rem)] py-[clamp(0.5rem,1.48dvh,1rem)]
                text-[clamp(1.25rem,1.6667vw,2rem)] font-light text-saib-text-gray
                transition-colors duration-300 ease-in-out
                hover:border-saib-yellow hover:text-black
                focus-visible:border-saib-yellow focus-visible:text-black focus-visible:outline-none"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  
    </>
  )
}