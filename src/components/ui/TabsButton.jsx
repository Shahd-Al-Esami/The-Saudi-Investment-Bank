import ArrowButton from './ArrowButton'
import usePageNav from '../../../hooks/usePageNav'

export default function TabsButton() {
  const nav = usePageNav()

  return (
    <div className="fixed end-16 bottom-[var(--controls-bottom)] z-50 flex flex-col items-center  md:end-32">
      <ArrowButton direction="up" label="Back to top" onClick={nav.up} />

      <div className="flex items-center gap-4">
        <ArrowButton direction="prev" label="Previous page" onClick={nav.prev} disabled={nav.isFirst} />
        <ArrowButton direction="next" label="Next page" onClick={nav.next} disabled={nav.isLast} />
      </div>
    </div>
  )
}