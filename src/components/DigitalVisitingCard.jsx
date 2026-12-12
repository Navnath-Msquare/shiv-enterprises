import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { ShivEmblem } from './ShivLogo'

const CARD_INFO = {
  proprietor: 'Santosh Kodag',
  phones: ['9922950442', '9503706286'],
  tagline: 'All Types Cylindrical Grinding Works',
  gstNo: '27CTOPK4554N1ZW',
  panNo: 'CTOPK4554N',
  addressLine1: 'Sr.No.15/8, Rrskar Complex, Anand Nagar,',
  addressLine2: 'Gulve Vasti, Bhosari, Pune-411026',
  mapsQuery:
    'https://www.google.com/maps/search/?api=1&query=Sr.No.15/8+Rrskar+Complex+Anand+Nagar+Gulve+Vasti+Bhosari+Pune+411026',
  email: 'SHIVENTERPRISES646@GMAIL.COM',
  emailLower: 'shiventerprises646@gmail.com',
}

/**
 * Interactive 3D-tilt Digital Visiting Card faithful to the uploaded business card photo.
 * Click any phone number, GST, PAN, or Email to copy to clipboard.
 */
export function DigitalVisitingCard({ compact = false }) {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })
  const [copiedField, setCopiedField] = useState('')

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({
      rotateX: -y * 10,
      rotateY: x * 12,
    })
  }

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 })
  }

  const copyValue = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(label)
      setTimeout(() => setCopiedField(''), 1800)
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  }

  return (
    <div className="perspective-[1200px] w-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX: tilt.rotateX,
          rotateY: tilt.rotateY,
        }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className={`relative w-full bg-white text-slate-900 rounded-xl border-[5px] sm:border-[6px] border-[#D62828] shadow-[0_24px_60px_-12px_rgba(214,40,40,0.38)] overflow-hidden select-none shimmer-sweep ${
          compact ? 'max-w-lg mx-auto' : 'max-w-2xl mx-auto'
        }`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Top Row: Owner Name & Mobile Numbers */}
        <div className="px-4 sm:px-7 pt-4 sm:pt-5 flex items-start justify-between gap-2 text-[#B91C1C]">
          <div className="text-left">
            <span className="text-sm sm:text-base font-bold text-[#991B1B]">
              {CARD_INFO.proprietor}
            </span>
          </div>

          <div className="text-right font-semibold text-xs sm:text-sm text-[#991B1B] space-y-0.5">
            <div className="flex items-center justify-end gap-1.5">
              <span className="text-slate-600 font-bold">Mob No.-</span>
              <button
                type="button"
                onClick={() => copyValue('mob1', CARD_INFO.phones[0])}
                className="font-mono font-bold hover:underline cursor-pointer"
                title="Click to copy"
              >
                {CARD_INFO.phones[0]}
              </button>
            </div>
            <div>
              <button
                type="button"
                onClick={() => copyValue('mob2', CARD_INFO.phones[1])}
                className="font-mono font-bold hover:underline cursor-pointer"
                title="Click to copy"
              >
                {CARD_INFO.phones[1]}
              </button>
            </div>
          </div>
        </div>

        {/* Center Brand Identity */}
        <div className="px-3 sm:px-8 pt-2 sm:pt-3 pb-3 sm:pb-4 flex flex-col items-center text-center">
          <div className="flex items-center justify-center gap-2.5 sm:gap-5">
            <ShivEmblem
              className="w-13 h-16 sm:w-20 sm:h-24 shrink-0"
              lightMode
              showPrecisionRing={false}
            />
            <div className="text-left min-w-0">
              <h3 className="font-display font-black text-[clamp(1.85rem,7.5vw,3.75rem)] tracking-tight text-[#D62828] leading-[0.9]">
                SHIV
              </h3>
              <p className="font-display font-extrabold text-[clamp(0.95rem,3.8vw,1.875rem)] tracking-[0.06em] sm:tracking-[0.08em] text-[#D62828] leading-tight mt-0.5">
                ENTERPRISES
              </p>
            </div>
          </div>

          {/* Tagline */}
          <p className="mt-2 sm:mt-3 text-base sm:text-xl font-extrabold text-slate-900 tracking-tight">
            {CARD_INFO.tagline}
          </p>

          {/* GST & PAN Row */}
          <div className="mt-2 sm:mt-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] sm:text-sm font-bold text-[#991B1B]">
            <button
              type="button"
              onClick={() => copyValue('gst', CARD_INFO.gstNo)}
              className="px-2 py-0.5 rounded bg-red-50 hover:bg-red-100 transition font-mono cursor-pointer"
              title="Click to copy GST Number"
            >
              GST NO:{CARD_INFO.gstNo}
            </button>
            <span className="hidden sm:inline text-slate-400">|</span>
            <button
              type="button"
              onClick={() => copyValue('pan', CARD_INFO.panNo)}
              className="px-2 py-0.5 rounded bg-red-50 hover:bg-red-100 transition font-mono cursor-pointer"
              title="Click to copy PAN Number"
            >
              PAN NO : {CARD_INFO.panNo}
            </button>
          </div>
        </div>

        {/* Red Address Pill + Red Banner */}
        <div className="relative mt-2">
          <div className="flex justify-center">
            <span className="px-5 py-0.5 rounded-t-full bg-[#D62828] text-white text-xs sm:text-sm font-bold tracking-wide">
              Address
            </span>
          </div>
          <a
            href={CARD_INFO.mapsQuery}
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-[#D62828] hover:bg-[#B91C1C] transition-colors text-white text-center px-4 sm:px-8 py-2.5 sm:py-3"
          >
            <p className="text-sm sm:text-lg font-bold leading-snug">
              {CARD_INFO.addressLine1}
            </p>
            <p className="text-sm sm:text-lg font-bold leading-snug">
              {CARD_INFO.addressLine2}
            </p>
          </a>
        </div>

        {/* Bottom Email Strip */}
        <div className="bg-white px-3 sm:px-4 py-2 sm:py-2.5 flex items-center justify-center text-[#991B1B] text-[10px] sm:text-sm font-bold">
          <button
            type="button"
            onClick={() => copyValue('email', CARD_INFO.emailLower)}
            className="hover:underline tracking-wide font-mono cursor-pointer break-all text-center"
            title="Click to copy Email"
          >
            EMAIL : {CARD_INFO.email}
          </button>
        </div>

        {/* Copy feedback pill */}
        {copiedField && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-2 right-3 px-2.5 py-1 rounded-full bg-slate-900 text-white text-[11px] font-semibold shadow-lg"
          >
            Copied!
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}
