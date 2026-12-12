import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import heroGrindingImg from '../assets/hero-grinding.jpg'
import precisionShaftsImg from '../assets/precision-shafts.jpg'
import workshopFloorImg from '../assets/workshop-floor.jpg'
import qualityInspectionImg from '../assets/quality-inspection.jpg'
import internalIdGrindingImg from '../assets/internal-id-grinding.jpg'
import taperStepShaftsImg from '../assets/taper-step-shafts.jpg'
import { SparkCanvas } from './SparkCanvas'
import { ShivEmblem } from './ShivLogo'
import { HeroSlidingShowcase } from './HeroSlidingShowcase'

const SLIDE_DURATION_MS = 4000

const HERO_SLIDES = [
  {
    id: 'hero-grinding',
    src: heroGrindingImg,
    title: 'Precision Spark-Out Cylindrical Grinding',
    slideHeading: 'All Types Cylindrical Grinding Works',
    slideCopy:
      'Micron-level External (OD), Internal (ID), Stepped Shaft, Taper, and Plunge cylindrical grinding services led by Santosh Kodag for automotive, hydraulic, and industrial OEMs across Pune.',
  },
  {
    id: 'precision-shafts',
    src: precisionShaftsImg,
    title: 'Mirror-Finish Shafts, Pins & Sleeves',
    slideHeading: 'Mirror-Finish Shafts & Hydraulic Pins',
    slideCopy:
      'Achieving ultra-smooth surface finishes up to Ra 0.15 μm on alloy steel shafts, hardened dowel pins, and precision sleeves for demanding industrial assemblies.',
  },
  {
    id: 'workshop-floor',
    src: workshopFloorImg,
    title: 'Bhosari Industrial Grinding Facility',
    slideHeading: 'Bhosari MIDC Precision Grinding Shop',
    slideCopy:
      'Located at Gulve Vasti, Bhosari, Pune-411026 for high-repeatability job work, prototype development, and bulk batch production with reliable on-time delivery.',
  },
  {
    id: 'quality-inspection',
    src: qualityInspectionImg,
    title: 'Micrometer & Dial-Gauge Inspection',
    slideHeading: '±0.002 mm Micrometer Quality Check',
    slideCopy:
      'Every ground shaft, bush, and taper undergoes strict V-block runout, digital micrometer, and dial-gauge inspection before GST-billed dispatch.',
  },
  {
    id: 'internal-id-grinding',
    src: internalIdGrindingImg,
    title: 'Internal (ID) Bore Grinding',
    slideHeading: 'High-Accuracy Internal (ID) Grinding',
    slideCopy:
      'Precision internal bore grinding for bearing housings, hardened sleeves, and bushes with strict concentricity between inner bore and outer datum.',
  },
  {
    id: 'taper-step-shafts',
    src: taperStepShaftsImg,
    title: 'Stepped Shafts & Morse Tapers',
    slideHeading: 'Multi-Step & Taper Shaft Grinding',
    slideCopy:
      'Square-shoulder multi-diameter stepped shafts, Morse tapers, and hardened EN19/EN24/SS304 components ground cleanly without thermal distortion.',
  },
]

const MARQUEE_TAGS = [
  'EXTERNAL OD GRINDING',
  'INTERNAL ID GRINDING',
  'STEP & SHOULDER GRINDING',
  'TAPER & ANGULAR GRINDING',
  'PLUNGE GRINDING',
  'HARDENED SHAFTS & PINS (UP TO 62 HRC)',
  'DIAMETER RANGE: 6 MM TO 350 MM',
  'BHOSARI MIDC • PUNE-411026',
  'GST REGISTERED • 27CTOPK4554N1ZW',
]

export function HeroSection() {
  const [[activeIndex, direction], setSlideState] = useState([0, 1])

  const totalSlides = HERO_SLIDES.length
  const currentSlide = HERO_SLIDES[activeIndex]

  const paginate = (newDirection) => {
    setSlideState(([prev]) => [
      (prev + newDirection + totalSlides) % totalSlides,
      newDirection,
    ])
  }

  const selectSlide = (targetIdx) => {
    setSlideState(([prev]) => [targetIdx, targetIdx >= prev ? 1 : -1])
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideState(([prev]) => [(prev + 1) % totalSlides, 1])
    }, SLIDE_DURATION_MS)
    return () => clearInterval(timer)
  }, [totalSlides])

  return (
    <section
      id="top"
      className="relative min-h-[600px] sm:min-h-[680px] md:min-h-[760px] xl:min-h-screen flex flex-col justify-between pt-16 sm:pt-20 overflow-hidden bg-[#090C12]"
    >
      {/* Full-Screen Automatic 6-Image Sliding Background */}
      <HeroSlidingShowcase
        slides={HERO_SLIDES}
        activeIndex={activeIndex}
        direction={direction}
        durationMs={SLIDE_DURATION_MS}
        onPaginate={paginate}
        onSelectSlide={selectSlide}
      />

      {/* Live Grinding Sparks Canvas */}
      <SparkCanvas density={20} />

      {/* Animated Brand & Per-Slide Dynamic Titles */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-8 pb-44 sm:pt-14 sm:pb-40 lg:pt-16 lg:pb-44 my-auto pointer-events-none">
        <div className="max-w-2xl space-y-4 sm:space-y-5 pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="flex items-center gap-3 sm:gap-5"
          >
            <div className="relative shrink-0">
              <div className="absolute inset-0 rounded-full bg-[#D62828]/35 blur-xl" />
              <ShivEmblem className="relative w-13 h-15 sm:w-18 sm:h-20 lg:w-20 lg:h-22" animateDraw />
            </div>
            <div className="min-w-0">
              <motion.h1
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.12 }}
                className="font-display font-black text-[clamp(1.65rem,6.5vw,3.75rem)] tracking-tight leading-[1.04]"
              >
                <span className="bg-gradient-to-b from-[#FF4D4D] via-[#D62828] to-[#991B1B] bg-clip-text text-transparent drop-shadow-[0_4px_24px_rgba(214,40,40,0.45)]">
                  SHIV
                </span>{' '}
                <span className="text-white block sm:inline">ENTERPRISES</span>
              </motion.h1>
            </div>
          </motion.div>

          {/* Animated Per-Slide Headline + Description */}
          <div className="min-h-[148px] sm:min-h-[140px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="space-y-3"
              >
                <div className="inline-flex flex-col">
                  <motion.p
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, delay: 0.05 }}
                    className="text-xl sm:text-3xl font-extrabold text-amber-400 tracking-tight drop-shadow-[0_3px_10px_rgba(0,0,0,0.9)]"
                  >
                    {currentSlide.slideHeading}
                  </motion.p>
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.5, delay: 0.12 }}
                    style={{ transformOrigin: 'left' }}
                    className="mt-1.5 h-[3px] w-32 rounded-full bg-gradient-to-r from-[#D62828] to-amber-400"
                  />
                </div>

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.12 }}
                  className="text-slate-100 text-base sm:text-lg max-w-xl leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]"
                >
                  {currentSlide.slideCopy}
                </motion.p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Continuous Industrial Ticker */}
      <div className="relative z-20 border-y border-white/10 bg-[#0D121B]/95 py-3 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 text-xs sm:text-sm font-mono font-semibold tracking-wider text-slate-300">
          {[...MARQUEE_TAGS, ...MARQUEE_TAGS].map((tag, i) => (
            <div key={i} className="flex items-center gap-8 shrink-0">
              <span className="hover:text-white transition-colors">{tag}</span>
              <span className="w-2 h-2 rounded-full bg-[#D62828]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
