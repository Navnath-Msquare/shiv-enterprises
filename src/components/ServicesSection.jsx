import { motion } from 'framer-motion'

const WHATSAPP_NUMBER = '919922950442'

const SERVICES = [
  {
    id: 'external-od',
    title: 'External (OD) Cylindrical Grinding',
    shortCode: 'OD-01',
    tolerance: '±0.002 mm',
    finish: 'Ra 0.2 μm',
    capacity: 'Ø 6 – 350 mm × 1,500 mm',
    description:
      'High-precision outer diameter grinding between centers or chuck for shafts, spindles, axles, and industrial rollers ensuring superior roundness, straightness, and mirror finish.',
    applications: ['Drive Shafts', 'Machine Spindles', 'Precision Rollers', 'Motor Rotors'],
  },
  {
    id: 'internal-id',
    title: 'Internal (ID) Cylindrical Grinding',
    shortCode: 'ID-02',
    tolerance: '±0.003 mm',
    finish: 'Ra 0.3 μm',
    capacity: 'Ø 10 – 250 mm Bore',
    description:
      'Accurate internal bore, sleeve, bush, and gear-hub grinding with strict concentricity and perpendicularity relative to outer datum diameters and faces.',
    applications: ['Bearing Housings', 'Hydraulic Sleeves', 'Hardened Bushes', 'Gear Hubs'],
  },
  {
    id: 'step-shoulder',
    title: 'Multi-Step & Shoulder Grinding',
    shortCode: 'ST-03',
    tolerance: '±0.002 mm',
    finish: 'Ra 0.2 μm',
    capacity: 'Multi-Diameter Datum',
    description:
      'Precision multi-diameter stepped shaft and square-shoulder face grinding for automotive transmission components, gear shafts, and CNC tool arbors.',
    applications: ['Stepped Spindles', 'Gear Shafts', 'Tool Arbors', 'CNC Holders'],
  },
  {
    id: 'taper-angular',
    title: 'Taper & Angular Grinding',
    shortCode: 'TP-04',
    tolerance: '±0.003 mm',
    finish: 'Ra 0.25 μm',
    capacity: 'Morse / ISO / Custom',
    description:
      'Exact Morse (MT1–MT6), ISO, and custom-angle external and internal taper grinding for collets, dead/live centers, spindle noses, and valve cones.',
    applications: ['Morse Tapers', 'Spindle Noses', 'Valve Cones', 'Collet Sleeves'],
  },
  {
    id: 'plunge-form',
    title: 'Plunge & Profile Grinding',
    shortCode: 'PL-05',
    tolerance: '±0.002 mm',
    finish: 'Ra 0.2 μm',
    capacity: 'High-Volume Batch',
    description:
      'Fast, repeatable plunge-cut grinding for batch production runs of bearing journals, undercuts, precision dowel pins, and cam-follower rollers.',
    applications: ['Dowel Pins', 'Bearing Journals', 'Cam Followers', 'Valve Stems'],
  },
  {
    id: 'hydraulic-hardened',
    title: 'Hardened & SS Component Grinding',
    shortCode: 'HD-06',
    tolerance: '±0.002 mm',
    finish: 'Ra 0.15 μm',
    capacity: 'Up to 62 HRC Hardness',
    description:
      'Post-heat-treatment grinding of EN19, EN24, EN31, D2, H13, hard-chrome rods, and SS304/SS316 parts without thermal burn or micro-cracks.',
    applications: ['Hydraulic Piston Rods', 'Die Pillars', 'SS Pump Shafts', 'Guide Pins'],
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="relative py-16 sm:py-24 bg-[#0B0F17] bg-blueprint-grid overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14"
        >
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D62828] font-bold">
              Precision Grinding Solutions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              All Types <span className="text-[#D62828]">Cylindrical Grinding</span> Works
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              From single-piece toolroom components and rework shafts to high-volume OEM batch
              production, we deliver accurate roundness, concentricity, and mirror surface finishes.
            </p>
          </div>

          <div className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-slate-300 shrink-0">
            Tap any service to inquire on WhatsApp
          </div>
        </motion.div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              whileHover={{ y: -6 }}
              className="group relative rounded-2xl bg-[#141C2B] hover:bg-[#1E2538] border border-white/15 hover:border-[#D62828] hover:shadow-[0_18px_42px_-10px_rgba(214,40,40,0.4)] p-6 flex flex-col justify-between transition-all duration-300 shadow-xl shadow-black/30 overflow-hidden"
            >
              {/* Subtle Hover Glow */}
              <div className="pointer-events-none absolute -top-20 -right-20 w-44 h-44 rounded-full bg-[#D62828]/15 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-[#D62828]/15 text-[#F87171] border border-[#D62828]/30">
                    {service.shortCode}
                  </span>
                  <div className="flex items-center gap-2 text-[11px] font-mono text-slate-300">
                    <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">
                      {service.tolerance}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">
                      {service.finish}
                    </span>
                  </div>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-amber-300 transition-colors mb-1.5">
                  {service.title}
                </h3>

                <p className="font-mono text-xs text-amber-400/90 font-semibold mb-3">
                  Capacity: {service.capacity}
                </p>

                <p className="text-slate-400 text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {service.applications.map((app) => (
                    <span
                      key={app}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-800/80 text-slate-300 border border-white/5"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  `Hello Santosh ji, I would like to inquire about ${service.title} at Shiv Enterprises.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full block px-4 py-2.5 rounded-xl bg-white/5 hover:bg-[#D62828] text-slate-200 hover:text-white text-sm font-semibold border border-white/10 hover:border-[#D62828] transition-all text-center"
              >
                Inquire for This Service
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
