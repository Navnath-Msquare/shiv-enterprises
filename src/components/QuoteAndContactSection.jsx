import { useState } from 'react'
import { motion } from 'framer-motion'

const CONTACT_DETAILS = {
  brandName: 'SHIV ENTERPRISES',
  proprietor: 'Santosh Kodag',
  phones: [
    { display: '9922950442', tel: '+919922950442', whatsapp: '919922950442' },
    { display: '9503706286', tel: '+919503706286', whatsapp: '919503706286' },
  ],
  email: 'SHIVENTERPRISES646@GMAIL.COM',
  emailLower: 'shiventerprises646@gmail.com',
  gstNo: '27CTOPK4554N1ZW',
  panNo: 'CTOPK4554N',
  addressLine1: 'Sr.No.15/8, Rrskar Complex, Anand Nagar,',
  addressLine2: 'Gulve Vasti, Bhosari, Pune-411026',
  mapsQuery:
    'https://www.google.com/maps/search/?api=1&query=Sr.No.15/8+Rrskar+Complex+Anand+Nagar+Gulve+Vasti+Bhosari+Pune+411026',
  workingHours: 'Monday – Saturday: 8:30 AM – 8:00 PM',
  serviceArea: 'Bhosari MIDC, Pimpri-Chinchwad, Chakan, Talegaon, Moshi & Pune Belt',
}

export function QuoteAndContactSection() {
  const [copiedKey, setCopiedKey] = useState('')

  const copyText = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(key)
      setTimeout(() => setCopiedKey(''), 1800)
    } catch {
      // Ignore if clipboard blocked
    }
  }

  const whatsappUrl = `https://wa.me/${CONTACT_DETAILS.phones[0].whatsapp}?text=${encodeURIComponent(
    'Hello Santosh ji, I would like to inquire about Cylindrical Grinding Work at Shiv Enterprises.'
  )}`

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#090C12] border-t border-white/5 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-3"
        >
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#D62828] font-bold">
            Get In Touch
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white">
            Contact Us & <span className="text-amber-400">Workshop Location</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Reach out directly to{' '}
            <span className="text-white font-semibold">{CONTACT_DETAILS.proprietor}</span> for
            cylindrical grinding job work, batch pricing, and drawing consultations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left Panel: White Card with Red Hover Border */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            className="lg:col-span-6 rounded-2xl bg-white hover:bg-red-50/40 border-2 border-slate-200 hover:border-[#D62828] hover:shadow-[0_18px_42px_-10px_rgba(214,40,40,0.38)] p-5 sm:p-8 flex flex-col justify-between gap-6 shadow-2xl relative overflow-hidden transition-all duration-300"
          >
            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#D62828] via-amber-500 to-[#D62828]" />

            <div className="space-y-6">
              {/* Proprietor Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-200">
                <div>
                  <span className="block text-[11px] font-mono uppercase tracking-widest text-slate-500 font-semibold">
                    Proprietor
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">
                    {CONTACT_DETAILS.proprietor}
                  </h3>
                </div>
                <span className="px-3.5 py-1.5 rounded-full bg-red-100 border border-red-200 text-[#B91C1C] font-mono text-xs font-bold">
                  {CONTACT_DETAILS.brandName}
                </span>
              </div>

              {/* Direct Mobile Numbers */}
              <div className="space-y-2.5">
                <p className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
                  Direct Mobile Numbers (Tap to Call)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CONTACT_DETAILS.phones.map((ph, idx) => (
                    <div
                      key={ph.display}
                      className="rounded-xl bg-slate-50 hover:bg-red-50 border border-slate-200 hover:border-[#D62828] p-4 transition-all duration-300 group"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
                          {idx === 0 ? 'Primary' : 'Alternate'}
                        </span>
                        <button
                          type="button"
                          onClick={() => copyText(`ph-${idx}`, ph.display)}
                          className="text-[11px] font-mono font-bold text-[#D62828] hover:text-[#991B1B] cursor-pointer"
                        >
                          {copiedKey === `ph-${idx}` ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <a
                        href={`tel:${ph.tel}`}
                        className="block font-mono font-extrabold text-slate-900 text-base xl:text-lg whitespace-nowrap group-hover:text-[#D62828] transition-colors"
                      >
                        +91 {ph.display}
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              {/* Official Email */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
                    Official Email
                  </p>
                  <button
                    type="button"
                    onClick={() => copyText('email', CONTACT_DETAILS.emailLower)}
                    className="text-[11px] font-mono font-bold text-[#D62828] hover:text-[#991B1B] cursor-pointer"
                  >
                    {copiedKey === 'email' ? 'Copied' : 'Copy Email'}
                  </button>
                </div>
                <a
                  href={`mailto:${CONTACT_DETAILS.emailLower}`}
                  className="block px-4 py-3.5 rounded-xl bg-slate-50 hover:bg-red-50 border border-slate-200 hover:border-[#D62828] transition-all duration-300 font-mono text-xs sm:text-sm font-bold text-slate-900 break-all"
                >
                  {CONTACT_DETAILS.email}
                </a>
              </div>

              {/* GST & PAN Tiles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono">
                <button
                  type="button"
                  onClick={() => copyText('gst', CONTACT_DETAILS.gstNo)}
                  className="text-left px-4 py-3 rounded-xl bg-slate-50 hover:bg-red-50 border border-slate-200 hover:border-[#D62828] transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-center justify-between text-[10px] text-slate-500 font-semibold mb-0.5">
                    <span>GST NO</span>
                    <span className="text-[#D62828] font-bold">
                      {copiedKey === 'gst' ? 'Copied' : 'Copy'}
                    </span>
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-slate-900 break-all">
                    {CONTACT_DETAILS.gstNo}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => copyText('pan', CONTACT_DETAILS.panNo)}
                  className="text-left px-4 py-3 rounded-xl bg-slate-50 hover:bg-red-50 border border-slate-200 hover:border-[#D62828] transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-center justify-between text-[10px] text-slate-500 font-semibold mb-0.5">
                    <span>PAN NO</span>
                    <span className="text-[#D62828] font-bold">
                      {copiedKey === 'pan' ? 'Copied' : 'Copy'}
                    </span>
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-slate-900">
                    {CONTACT_DETAILS.panNo}
                  </span>
                </button>
              </div>

              {/* Working Hours & Service Coverage */}
              <div className="rounded-xl bg-slate-100 border border-slate-200 p-4 space-y-1 text-xs sm:text-sm">
                <p className="text-slate-900 font-bold">{CONTACT_DETAILS.workingHours}</p>
                <p className="text-slate-600">Serving: {CONTACT_DETAILS.serviceArea}</p>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-3.5 rounded-xl bg-[#D62828] hover:bg-[#B91C1C] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#D62828]/25 transition-all active:scale-95"
              >
                Send WhatsApp
              </a>
              <a
                href={`mailto:${CONTACT_DETAILS.emailLower}`}
                className="inline-flex items-center justify-center px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm sm:text-base transition-all"
              >
                Send Email
              </a>
            </div>
          </motion.div>

          {/* Right Panel: White Workshop Address & Interactive Map Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            className="lg:col-span-6 rounded-2xl bg-white hover:bg-red-50/40 border-2 border-slate-200 hover:border-[#D62828] hover:shadow-[0_18px_42px_-10px_rgba(214,40,40,0.38)] p-5 sm:p-8 flex flex-col justify-between gap-5 shadow-2xl transition-all duration-300"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-mono uppercase tracking-wider text-[#D62828] font-bold">
                  Workshop Address
                </p>
                <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700">
                  Bhosari MIDC • Pune
                </span>
              </div>

              <div className="rounded-xl bg-red-50 border border-red-200 p-4">
                <p className="text-base sm:text-lg text-slate-900 font-bold leading-relaxed">
                  {CONTACT_DETAILS.addressLine1}
                </p>
                <p className="text-base sm:text-lg text-slate-700 font-semibold leading-relaxed">
                  {CONTACT_DETAILS.addressLine2}
                </p>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="relative flex-1 min-h-[240px] sm:min-h-[290px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <iframe
                title="Shiv Enterprises Workshop Location — Bhosari, Pune"
                src="https://maps.google.com/maps?q=Gulve+Vasti+Anand+Nagar+Bhosari+Pune+411026&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full min-h-[240px] sm:min-h-[290px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <a
              href={CONTACT_DETAILS.mapsQuery}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-[#D62828] text-white font-bold text-sm sm:text-base transition-all"
            >
              Open Directions in Google Maps
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
