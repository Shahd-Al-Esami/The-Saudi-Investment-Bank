import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLocation } from 'react-router-dom'
import Navbar from '../components/layouts/Navbar'
import Footer from '../components/layouts/Footer'
import TabsButton from '../components/ui/TabsButton'
import SocialBar from '../components/ui/SocialBar'

function FirstSectionSocialBar() {
  const { pathname } = useLocation()
  const [host, setHost] = useState(null)

  useEffect(() => {
    let cleanupFn = null

    const rafId = requestAnimationFrame(() => {
      const firstSection = document.querySelector('main section, section')
      if (!firstSection) {
        setHost(null)
        return
      }

      const prevPosition = firstSection.style.position
      const computedPos = window.getComputedStyle(firstSection).position
      if (computedPos === 'static') {
        firstSection.style.position = 'relative'
      }

      let hostEl = firstSection.querySelector('[data-social-bar-host="true"]')
      if (!hostEl) {
        hostEl = document.createElement('div')
        hostEl.setAttribute('data-social-bar-host', 'true')
        hostEl.style.position = 'absolute'
        hostEl.style.top = '0'
        hostEl.style.bottom = '0'
        hostEl.style.right = '7px'
        hostEl.style.zIndex = '20'
        hostEl.style.pointerEvents = 'none'
        hostEl.style.paddingTop = 'clamp(80px, 17.2396vw, 331px)'
        firstSection.appendChild(hostEl)
      }

      setHost(hostEl)

      cleanupFn = () => {
        if (computedPos === 'static') {
          firstSection.style.position = prevPosition
        }
        if (hostEl && hostEl.parentNode) {
          hostEl.parentNode.removeChild(hostEl)
        }
      }
    })

    return () => {
      cancelAnimationFrame(rafId)
      if (cleanupFn) cleanupFn()
    }
  }, [pathname])

  if (!host) return null

  return createPortal(<SocialBar />, host)
}

const MainLayout = ({ children }) => {
  return (
    <>
      <Navbar />

      <main>
        {children}
        <TabsButton />
        <FirstSectionSocialBar />
      </main>

      <Footer />
    </>
  )
}

export default MainLayout