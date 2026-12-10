import { useLocation, useNavigate } from 'react-router-dom'
import { pages } from '/src/constants/pages.js'

export default function usePageNav() {

  const { pathname } = useLocation()

  const navigate = useNavigate()

  const index = Math.max(pages.findIndex((p) => p.path === pathname), 0)

  return {
    isFirst: index === 0,
    isLast: index === pages.length - 1,
    prev: () => navigate(pages[index - 1].path),
    next: () => navigate(pages[index + 1].path),
    up: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
  }
}