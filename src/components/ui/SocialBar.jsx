// src/components/ui/SocialBar.jsx
const links = [
  { label: 'TODO', href: '#', icon: '/icones/social.svg' },
  { label: 'Website', href: '#', icon: '/icones/globe.svg' },
  { label: 'Facebook', href: '#', icon: '/icones/face.svg' },
  { label: 'Instagram', href: '#', icon: '/icones/insta.svg' },
  { label: 'X', href: '#', icon: '/icones/x.svg' },
  { label: 'LinkedIn', href: '#', icon: '/icones/in.svg' },
  { label: 'YouTube', href: '#', icon: '/icones/youtube.svg' },
]

export default function SocialBar() {
  return (
    <aside
      aria-label="Social links"
      className="pointer-events-none sticky top-[clamp(32px,6vh,80px)] z-30 w-fit"
    >
      <ul className="pointer-events-auto flex flex-col items-center gap-[clamp(6px,0.8vw,16px)] rounded-small bg-saib-yellow px-[clamp(5px,0.4vw,8px)] py-[clamp(8px,1vw,16px)]">
        {links.map(({ label, href, icon }) => (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              target="_blank"
              rel="noreferrer"
              className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <img
                src={icon}
                alt=""
                className="size-[clamp(14px,1.25vw,24px)]"
              />
            </a>
          </li>
        ))}
      </ul>
    </aside>
  )
}