import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ShivEmblem } from './ShivLogo'
import { SparkCanvas } from './SparkCanvas'

const SPLASH_DURATION_MS = 2400
const SPLASH_TAGLINE = 'All Types Cylindrical Grinding Works'

/**
 * Full-screen animated logo splash screen played on initial load
 * before smoothly revealing the main Shiv Enterprises website.
 */
export function SplashIntro({ onComplete }) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const delay = prefersReducedMotion ? 500 : SPLASH_DURATION_MS

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const timer = setTimeout(() => {
      onComplete()
    }, delay)

    return () => {
      clearTimeout(timer)
      document.body.style.overflow = previousOverflow
    }
  }, [onComplete])

  return (
    <motion.div
      key="shiv-splash"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.04,
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#06080D] bg-blueprint-grid overflow-hidden px-4 select-none"
    >
      {/* Subtle Ambient Radial Glow */}
      <div
        className="pointer-events-none absolute w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] rounded-full bg-radial from-[#D62828]/25 via-[#D62828]/5 to-transparent blur-3xl"
        aria-hidden="true"
      />

      {/* Subtle Grinding Sparks */}
      <SparkCanvas density={18} />

      {/* Center Emblem + Brand Lockup */}
      <div className="relative z-20 flex flex-col items-center text-center max-w-lg w-full">
        {/* Precision Outer Orbit Ring */}
        <div className="relative flex items-center justify-center mb-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.7, rotate: -45 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="absolute w-32 h-32 sm:w-44 sm:h-44 rounded-full border border-[#D62828]/40"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1, rotate: 360 }}
            transition={{
              opacity: { duration: 0.5 },
              scale: { duration: 0.6 },
              rotate: { duration: 16, repeat: Infinity, ease: 'linear' },
            }}
            className="absolute w-40 h-40 sm:w-52 sm:h-52 rounded-full border border-dashed border-amber-400/30"
          />

          <div className="relative p-3 sm:p-4">
            <ShivEmblem className="w-20 h-24 sm:w-28 sm:h-32" animateDraw />
          </div>
        </div>

        {/* Brand Name Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.35 }}
          className="space-y-1.5"
        >
          <h1 className="font-display font-black text-[clamp(1.85rem,7.5vw,3.75rem)] tracking-tight leading-none">
            <span className="bg-gradient-to-b from-[#FF4D4D] via-[#D62828] to-[#991B1B] bg-clip-text text-transparent drop-shadow-[0_4px_24px_rgba(214,40,40,0.5)]">
              SHIV
            </span>{' '}
            <span className="text-white">ENTERPRISES</span>
          </h1>
        </motion.div>

        {/* Animated Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.55, ease: 'easeOut' }}
          style={{ transformOrigin: 'center' }}
          className="my-4 h-[2px] w-48 sm:w-64 rounded-full bg-gradient-to-r from-transparent via-[#D62828] to-transparent"
        />

        {/* Tagline Reveal */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="text-sm sm:text-lg font-bold text-amber-400 tracking-wide"
        >
          {SPLASH_TAGLINE}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="mt-1.5 font-mono text-[11px] sm:text-xs uppercase tracking-[0.25em] text-slate-400"
        >
          Bhosari • Pune
        </motion.p>

        {/* Smooth Progress Line */}
        <div className="mt-8 w-52 sm:w-64 h-1 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: SPLASH_DURATION_MS / 1000, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'left' }}
            className="h-full bg-gradient-to-r from-[#D62828] via-amber-400 to-[#D62828]"
          />
        </div>
      </div>

      {/* Subtle Skip Button */}
      <motion.button
        type="button"
        onClick={onComplete}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.65 }}
        whileHover={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="absolute bottom-6 right-6 z-20 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 text-xs font-mono text-slate-300 hover:text-white cursor-pointer transition"
      >
        Skip
      </motion.button>
    </motion.div>
  )
}
