import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? '100%' : '-100%',
  }),
  center: {
    x: 0,
    transition: {
      x: { type: 'spring', stiffness: 210, damping: 28 },
    },
  },
  exit: (direction) => ({
    x: direction > 0 ? '-100%' : '100%',
    transition: { duration: 0.4, ease: 'easeInOut' },
  }),
}

/**
 * Full-screen automatic 6-image sliding showcase synchronized with Hero titles:
 * bright, unblurred original photography with an animated title per slide.
 */
export function HeroSlidingShowcase({
  slides,
  activeIndex,
  direction,
  durationMs,
  onPaginate,
  onSelectSlide,
}) {
  const totalSlides = slides.length
  const currentSlide = slides[activeIndex]

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#090C12]">
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={currentSlide.id}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0"
        >
          <img
            src={currentSlide.src}
            alt={currentSlide.title}
            className="w-full h-full object-cover object-center select-none brightness-105 contrast-[1.03]"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090C12]/72 via-[#090C12]/22 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#090C12]/80 via-[#090C12]/30 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Edge Navigation Arrows */}
      <button
        type="button"
        onClick={() => onPaginate(-1)}
        aria-label="Previous slide"
        className="hidden sm:flex items-center justify-center absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/55 hover:bg-[#D62828] border border-white/25 text-white transition-all cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={() => onPaginate(1)}
        aria-label="Next slide"
        className="hidden sm:flex items-center justify-center absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/55 hover:bg-[#D62828] border border-white/25 text-white transition-all cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Prominent Animated Title directly on the sliding image + Indicator Dots */}
      <div className="absolute bottom-16 sm:bottom-20 inset-x-0 z-30 px-4 sm:px-6 lg:px-8 pointer-events-none">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:pr-16">
          <div className="sm:ml-auto text-left sm:text-right pointer-events-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0, y: 18, x: 16 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                exit={{ opacity: 0, y: -12, x: -16 }}
                transition={{ duration: 0.42, ease: 'easeOut' }}
                className="inline-flex flex-col sm:items-end"
              >
                <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-amber-400 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                  0{activeIndex + 1} / 0{totalSlides}
                </span>
                <h2 className="mt-1 text-lg sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight drop-shadow-[0_3px_12px_rgba(0,0,0,0.95)]">
                  {currentSlide.title}
                </h2>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.45, delay: 0.1 }}
                  style={{ transformOrigin: 'right' }}
                  className="mt-2 h-1 w-24 rounded-full bg-gradient-to-r from-[#D62828] to-amber-400"
                />
              </motion.div>
            </AnimatePresence>

            <div className="mt-3 flex items-center sm:justify-end gap-1.5">
              {slides.map((item, idx) => {
                const active = idx === activeIndex
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectSlide(idx)}
                    aria-label={`Show ${item.title}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      active ? 'w-8 bg-[#D62828]' : 'w-2.5 bg-white/60 hover:bg-white'
                    }`}
                  />
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Auto-Slide Progress Bar */}
      <div className="absolute bottom-11 sm:bottom-12 inset-x-0 h-[2.5px] bg-white/15 z-30">
        <motion.div
          key={`progress-${activeIndex}`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: durationMs / 1000, ease: 'linear' }}
          style={{ transformOrigin: 'left' }}
          className="h-full bg-gradient-to-r from-[#D62828] to-amber-400"
        />
      </div>
    </div>
  )
}
