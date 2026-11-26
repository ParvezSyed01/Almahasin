import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import WhatsAppFloat from './components/layout/WhatsAppFloat'
import { scrollToSection } from './lib/scroll'

// On every page change: scroll to the #section in the URL, or back to the top.
function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => scrollToSection(hash.slice(1)), 80)
      return () => clearTimeout(timer)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}

function App() {
  return (
    // reducedMotion="user" turns off animations for people who ask for less motion in their OS settings
    <MotionConfig reducedMotion="user">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-medium focus:text-navy-900 focus:shadow-lg"
      >
        Skip to content
      </a>
      <ScrollManager />
      <Header />
      <div id="main-content">
        <Outlet />
      </div>
      <Footer />
      <WhatsAppFloat />
    </MotionConfig>
  )
}

export default App
