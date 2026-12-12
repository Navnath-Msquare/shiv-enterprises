import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { ShivBrandLockup } from './ShivLogo'

const PROPRIETOR = 'Santosh Kodag'
const CONTACT_PHONES = [
  { display: '9922950442', tel: '+919922950442' },
  { display: '9503706286', tel: '+919503706286' },
]

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Services', href: '#services' },
  { label: 'Workshop Gallery', href: '#gallery' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Visiting Card', href: '#visiting-card' },
  { label: 'Contact Us', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('#top')
  const manualScrollLockRef = useRef(0)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)

      if (Date.now() < manualScrollLockRef.current) return

      const scrollLine = window.scrollY + 170
      let matched = '#top'

      for (const item of NAV_LINKS) {
        const el = document.querySelector(item.href)
        if (!el) continue
        const top = el.getBoundingClientRect().top + window.scrollY
        if (scrollLine >= top) {
          matched = item.href
        }
      }

      setActiveHref(matched)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setActiveHref(href)
    setMobileOpen(false)
    manualScrollLockRef.current = Date.now() + 900

    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <nav
        className={`transition-all duration-300 border-b ${
          scrolled
            ? 'bg-[#090C12]/92 backdrop-blur-xl border-white/10 shadow-2xl shadow-black/40'
            : 'bg-[#090C12]/70 backdrop-blur-md border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4">
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, '#top')}
            className="focus:outline-none shrink-0"
          >
            <ShivBrandLockup compact />
          </a>

          {/* Desktop & iPad Pro Segmented Sliding Button Menu */}
          <div className="hidden lg:flex items-center p-1 sm:p-1.5 rounded-full bg-[#111723]/90 border border-white/15 shadow-inner shadow-black/50 gap-0.5 xl:gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeHref === item.href
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative px-3 xl:px-4 py-2 rounded-full text-xs xl:text-sm font-semibold whitespace-nowrap transition-colors duration-200 select-none ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-sliding-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#D62828] to-[#B91C1C] shadow-[0_6px_20px_-2px_rgba(214,40,40,0.65)] border border-red-400/30"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              )
            })}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-xl border border-white/15 bg-white/5 text-slate-200 hover:text-white hover:bg-white/10 transition cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer with Sliding Button Highlight */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden bg-[#0D121B] border-t border-white/10"
            >
              <div className="px-4 py-5 space-y-2">
                {NAV_LINKS.map((item, idx) => {
                  const isActive = activeHref === item.href
                  return (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 }}
                      className={`relative block px-4 py-3 rounded-xl text-sm font-semibold border transition-colors ${
                        isActive
                          ? 'text-white border-red-400/40'
                          : 'text-slate-200 border-white/10 bg-white/5 hover:bg-white/10'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="mobile-navbar-sliding-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#D62828] to-[#B91C1C] shadow-lg shadow-[#D62828]/30"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </motion.a>
                  )
                })}

                <div className="pt-3 mt-3 border-t border-white/10 space-y-2.5">
                  <div className="text-xs text-slate-400 px-2">
                    Proprietor:{' '}
                    <span className="text-slate-200 font-semibold">{PROPRIETOR}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={`tel:${CONTACT_PHONES[0].tel}`}
                      className="flex items-center justify-center py-2.5 rounded-xl bg-white/10 border border-white/10 text-white text-sm font-semibold"
                    >
                      {CONTACT_PHONES[0].display}
                    </a>
                    <a
                      href={`tel:${CONTACT_PHONES[1].tel}`}
                      className="flex items-center justify-center py-2.5 rounded-xl bg-white/10 border border-white/10 text-white text-sm font-semibold"
                    >
                      {CONTACT_PHONES[1].display}
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll Progress Indicator */}
        <motion.div
          style={{ scaleX, transformOrigin: '0%' }}
          className="h-[2.5px] bg-gradient-to-r from-[#D62828] via-amber-400 to-[#D62828]"
        />
      </nav>
    </header>
  )
}
