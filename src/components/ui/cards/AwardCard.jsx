export default function AwardCard({ children }) {
  return (
    <li className="me-24 flex h-170 w-405 shrink-0 items-center gap-32 border-e border-saib-warm-gray p-16">
      <img src="/icones/award.svg" alt="" className="w-69.13949584960938 shrink-0 h-91.7" />
      <p className="flex-1 text-lg lh-120 font-light max-w-237  text-white">{children}</p>
    </li>
  )
}