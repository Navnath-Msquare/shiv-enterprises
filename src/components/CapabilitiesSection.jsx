import { motion } from 'framer-motion'
import { DigitalVisitingCard } from './DigitalVisitingCard'

const CAPABILITY_METRICS = [
  { label: 'Roundness & Concentricity', value: '±0.002 mm', note: 'Micron-level accuracy' },
  { label: 'Diameter Capacity', value: 'Ø 6 – 350 mm', note: 'OD & ID cylindrical range' },
  { label: 'Max Grinding Length', value: '1,500 mm', note: 'Long shafts & piston rods' },
  { label: 'Surface Finish', value: 'Ra 0.15 μm', note: 'Mirror-grade finish' },
  { label: 'Hardness Handled', value: 'Up to 62 HRC', note: 'Post-heat-treatment grinding' },
  { label: 'Batch Flexibility', value: '1 to 5,000+', note: 'Prototypes & OEM batches' },
]

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Drawing & Tolerance Review',
    desc: 'Share CAD drawings, sample parts, or OD/ID tolerance specs via WhatsApp or in person at Bhosari.',
  },
  {
    step: '02',
    title: 'Centering & Wheel Dressing',
    desc: 'Precision diamond dressing of grinding wheels and zero-runout dial alignment between centers or chuck.',
  },
  {
    step: '03',
    title: 'Controlled Spark-Out Grinding',
    desc: 'Multi-pass flood-cooled grinding for thermal stability, strict cylindricity, and mirror Ra finish.',
  },
  {
    step: '04',
    title: 'Micrometer & Dial Inspection',
    desc: 'Every component is verified for diameter, concentricity, and finish before GST-billed dispatch.',
  },
]

const MATERIALS_LIST = [
  'EN19 / EN24 / EN36 Alloy Steel',
  'EN31 Bearing & Shaft Steel',
  'Stainless Steel (SS304 / SS316 / SS410 / 17-4PH)',
  'Tool & Die Steel (D2 / D3 / H13 / OHNS / M2)',
  'Mild Steel & Case-Hardened 20MnCr5 / 16MnCr5',
  'Hard Chrome Plated & Induction-Hardened Rods',
  'Cast Iron, Brass & Industrial Bronze Bushes',
]

const INDUSTRIES_SERVED = [
  { name: 'Automotive & EV Powertrain', detail: 'Gear shafts, axles, camshafts, and precision pins' },
  { name: 'Hydraulic & Pneumatic Systems', detail: 'Chrome piston rods, cylinder sleeves, valve spools' },
  { name: 'Machine Tools & CNC Spindles', detail: 'Morse taper arbors, spindle shafts, collet holders' },
  { name: 'Industrial Pumps & Valves', detail: 'SS pump shafts, impeller sleeves, wear rings' },
  { name: 'Press Tools, Dies & Moulds', detail: 'Guide pillars, ejector pins, hardened bushes' },
  { name: 'Printing, Packaging & Textile', detail: 'Long precision rollers, guide bars, nip shafts' },
]

const QUALITY_INSTRUMENTS = [
  'Mitutoyo Outside Micrometers (0.001 mm least count)',
  'Three-Point Bore Gauges & Internal Dial Indicators',
  'Granite Surface Plate & Hardened V-Blocks for Runout Check',
  'Dial Test Indicators (0.002 mm) for Concentricity & Taper',
]

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="py-16 sm:py-24 bg-[#0B0F17] border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Metrics Banner */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="text-center max-w-2xl mx-auto mb-12 space-y-3"
          >
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D62828] font-bold">
              Technical Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white">
              Engineered for <span className="text-[#D62828]">Micron Accuracy</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Heavy-duty external & internal cylindrical grinding machinery backed by calibrated
              metrology instruments.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CAPABILITY_METRICS.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.06 }}
                whileHover={{ scale: 1.02, y: -4 }}
                className="rounded-2xl bg-[#141C2B] hover:bg-[#1E2538] border border-white/15 hover:border-[#D62828] hover:shadow-[0_14px_34px_-8px_rgba(214,40,40,0.38)] p-6 text-center relative overflow-hidden group transition-all duration-300"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#D62828] to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  {metric.label}
                </p>
                <p className="mt-2 font-mono text-2xl sm:text-3xl font-extrabold text-amber-400">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-300">{metric.note}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 4-Step Workflow + Materials & Quality Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-amber-400 font-bold">
              How We Grind Your Parts
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Consistent Quality From First Part to Final Batch
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {PROCESS_STEPS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.08 }}
                  className="rounded-2xl bg-[#141C2B] hover:bg-[#1E2538] border border-white/15 hover:border-[#D62828] hover:-translate-y-1 hover:shadow-[0_14px_34px_-8px_rgba(214,40,40,0.35)] p-5 transition-all duration-300"
                >
                  <span className="inline-block font-mono text-xs font-bold px-2.5 py-1 rounded bg-[#D62828]/20 text-[#F87171] mb-3">
                    STEP {item.step}
                  </span>
                  <h4 className="font-bold text-white text-base mb-1.5">{item.title}</h4>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Materials & Quality Control Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#161F30] to-[#111724] hover:from-[#1D253B] hover:to-[#161B2B] border border-white/15 hover:border-[#D62828] hover:shadow-[0_18px_42px_-10px_rgba(214,40,40,0.32)] p-6 sm:p-7 space-y-6 transition-all duration-300"
          >
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">Materials We Specialize In</h3>
              <ul className="space-y-2.5">
                {MATERIALS_LIST.map((mat) => (
                  <li key={mat} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#D62828] shrink-0" />
                    <span>{mat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-white/10 space-y-3">
              <h4 className="text-sm font-mono uppercase tracking-wider text-amber-400 font-bold">
                Inspection & Metrology
              </h4>
              <ul className="space-y-2">
                {QUALITY_INSTRUMENTS.map((inst) => (
                  <li key={inst} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                    <span>{inst}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300">
              100% GST-compliant invoicing & transparent job-work billing for industrial clients.
            </div>
          </motion.div>
        </div>

        {/* Industries Served Grid */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D62828] font-bold">
              Industrial Sectors
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-black text-white">
              Industries We Serve Across Pune MIDC
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {INDUSTRIES_SERVED.map((ind, idx) => (
              <motion.div
                key={ind.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.05 }}
                className="rounded-xl bg-[#141C2B] hover:bg-[#1E2538] border border-white/15 hover:border-[#D62828] hover:-translate-y-1 hover:shadow-[0_14px_34px_-8px_rgba(214,40,40,0.35)] p-5 transition-all duration-300"
              >
                <h4 className="text-base font-bold text-white mb-1">{ind.name}</h4>
                <p className="text-xs sm:text-sm text-slate-400">{ind.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Dedicated Interactive Visiting Card Showcase */}
        <div id="visiting-card" className="pt-6 scroll-mt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="text-center max-w-2xl mx-auto mb-10 space-y-2.5"
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#D62828] font-bold">
              Official Business Credentials
            </span>
            <h3 className="font-display text-2xl sm:text-4xl font-black text-white">
              SHIV ENTERPRISES — Digital Visiting Card
            </h3>
            <p className="text-slate-400 text-sm sm:text-base">
              Tap any mobile number, GST, PAN, or Email on the card to copy instantly.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <DigitalVisitingCard />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
