import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import heroGrindingImg from '../assets/hero-grinding.jpg'
import precisionShaftsImg from '../assets/precision-shafts.jpg'
import workshopFloorImg from '../assets/workshop-floor.jpg'
import qualityInspectionImg from '../assets/quality-inspection.jpg'
import internalIdGrindingImg from '../assets/internal-id-grinding.jpg'
import taperStepShaftsImg from '../assets/taper-step-shafts.jpg'

const GALLERY_ITEMS = [
  {
    id: 'hero-grinding',
    src: heroGrindingImg,
    title: 'Precision Spark-Out Cylindrical Grinding',
    category: 'Live Machining',
    specs: 'OD Tolerance ±0.002 mm • High-Speed Wheel',
    description:
      'Controlled spark-out passes remove microscopic stock for accurate roundness, straightness, and zero-chatter finish on alloy steel shafts.',
  },
  {
    id: 'precision-shafts',
    src: precisionShaftsImg,
    title: 'Mirror-Finish Shafts, Pins & Sleeves',
    category: 'Finished Parts',
    specs: 'Surface Finish up to Ra 0.15 μm',
    description:
      'Custom batch and single-piece cylindrical components ground to exact drawing dimensions for Pune & Bhosari MIDC OEMs.',
  },
  {
    id: 'workshop-floor',
    src: workshopFloorImg,
    title: 'Bhosari Industrial Grinding Facility',
    category: 'Workshop Floor',
    specs: 'Gulve Vasti, Bhosari, Pune-411026',
    description:
      'Well-organized cylindrical grinding bay equipped for job-work, batch production, coolant-filtered continuous grinding, and rapid turnaround.',
  },
  {
    id: 'quality-inspection',
    src: qualityInspectionImg,
    title: 'Micrometer & Dial-Gauge Inspection',
    category: 'Quality Control',
    specs: '100% Dimensional Verification',
    description:
      'Every ground shaft, bush, and taper undergoes strict V-block runout, diameter, and surface check before dispatch.',
  },
  {
    id: 'internal-id-grinding',
    src: internalIdGrindingImg,
    title: 'Internal (ID) Bore Grinding',
    category: 'ID Grinding',
    specs: 'Bore Tolerance ±0.003 mm',
    description:
      'High-speed internal quill grinding for hardened bushes, sleeves, and precision bearing housings with strict concentricity.',
  },
  {
    id: 'taper-step-shafts',
    src: taperStepShaftsImg,
    title: 'Stepped Shafts & Morse Tapers',
    category: 'Taper & Step',
    specs: 'Hardened Alloy & SS Parts',
    description:
      'Multi-diameter stepped shafts, precision mandrels, and hydraulic piston rods ground cleanly without chatter.',
  },
]

export function WorkshopGallery() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const categories = ['All', ...GALLERY_ITEMS.map((g) => g.category)]
  const filtered =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (lightboxIndex === null) return
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % GALLERY_ITEMS.length)
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxIndex])

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[#090C12] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading & Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            className="space-y-3 max-w-2xl"
          >
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D62828] font-bold">
              Visual Showcase
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              Machining, Parts & <span className="text-amber-400">Quality Inspection</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Take a closer look at our cylindrical grinding operations, mirror-finished steel
              shafts, internal bore grinding, and micrometer inspection standards.
            </p>
          </motion.div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = activeFilter === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#D62828] text-white shadow-lg shadow-[#D62828]/25'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* Animated Image Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => {
              const globalIdx = GALLERY_ITEMS.findIndex((g) => g.id === item.id)
              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  onClick={() => setLightboxIndex(globalIdx)}
                  className="group relative rounded-2xl overflow-hidden bg-[#111723] border border-white/10 hover:border-[#D62828]/60 cursor-pointer shadow-2xl"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                  </div>

                  {/* Light bottom gradient only—keeps original photo bright & unblurred */}
                  <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#090C12]/90 via-[#090C12]/45 to-transparent" />

                  {/* Top Category Pill */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-[#D62828] text-white text-xs font-bold tracking-wide shadow">
                      {item.category}
                    </span>
                  </div>

                  {/* Animated Title & Details */}
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4 }}
                    className="absolute bottom-0 inset-x-0 p-5 space-y-1.5"
                  >
                    <p className="font-mono text-xs text-amber-400 font-semibold drop-shadow">
                      {item.specs}
                    </p>
                    <h3 className="text-base sm:text-lg font-bold text-white drop-shadow group-hover:text-amber-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-200 text-xs line-clamp-2 drop-shadow">
                      {item.description}
                    </p>
                  </motion.div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-[#111723] border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/60 hover:bg-[#D62828] text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/10] bg-black">
                <img
                  src={GALLERY_ITEMS[lightboxIndex].src}
                  alt={GALLERY_ITEMS[lightboxIndex].title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                    )
                  }
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-[#D62828] text-white transition cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length)}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-[#D62828] text-white transition cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#0D121B]">
                <div>
                  <span className="text-xs font-mono text-amber-400 font-semibold">
                    {GALLERY_ITEMS[lightboxIndex].specs}
                  </span>
                  <h4 className="text-lg sm:text-xl font-bold text-white mt-0.5">
                    {GALLERY_ITEMS[lightboxIndex].title}
                  </h4>
                  <p className="text-sm text-slate-300 mt-1">
                    {GALLERY_ITEMS[lightboxIndex].description}
                  </p>
                </div>
                <span className="font-mono text-xs text-slate-400 shrink-0">
                  {lightboxIndex + 1} / {GALLERY_ITEMS.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
