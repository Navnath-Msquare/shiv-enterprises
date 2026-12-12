import { useId } from 'react'
import { motion } from 'framer-motion'

/**
 * Premium vector emblem for Shiv Enterprises:
 * Precision industrial dial halo + sculpted metallic Trishul + tapered Tripundra stripes
 * + radial crimson Tilak dot + bold Devanagari "शिव" mark.
 */
export function ShivEmblem({
  className = 'w-14 h-16',
  lightMode = false,
  animateDraw = false,
  showPrecisionRing = true,
}) {
  const uid = useId().replace(/:/g, '')
  const metalGradId = `shiv-metal-${uid}`
  const redGradId = `shiv-red-${uid}`
  const glowId = `shiv-glow-${uid}`

  const mainStroke = lightMode ? '#111827' : `url(#${metalGradId})`
  const accentStroke = lightMode ? '#B91C1C' : '#F87171'

  return (
    <motion.svg
      viewBox="0 0 140 150"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Shiv Enterprises Trishul and Shiv Emblem"
      initial={animateDraw ? { opacity: 0, scale: 0.88 } : false}
      animate={animateDraw ? { opacity: 1, scale: 1 } : false}
      transition={{ duration: 0.65, ease: 'easeOut' }}
    >
      <defs>
        <linearGradient id={metalGradId} x1="20" y1="10" x2="120" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="48%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>

        <radialGradient id={redGradId} cx="38%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FF6B6B" />
          <stop offset="45%" stopColor="#D62828" />
          <stop offset="100%" stopColor="#7F1D1D" />
        </radialGradient>

        <filter id={glowId} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Precision Cylindrical Grinding Dial Halo */}
      {showPrecisionRing && (
        <g opacity={lightMode ? '0.2' : '0.45'}>
          <circle
            cx="70"
            cy="74"
            r="63"
            stroke={lightMode ? '#D62828' : '#334155'}
            strokeWidth="1.2"
          />
          <motion.circle
            cx="70"
            cy="74"
            r="59"
            stroke={accentStroke}
            strokeWidth="1.4"
            strokeDasharray="10 6 3 6"
            strokeLinecap="round"
            animate={{ rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '70px', originY: '74px' }}
          />
        </g>
      )}

      {/* Trishul Central Shaft */}
      <motion.path
        d="M70 20 L70 92"
        stroke={mainStroke}
        strokeWidth="3.8"
        strokeLinecap="round"
        initial={animateDraw ? { pathLength: 0 } : false}
        animate={animateDraw ? { pathLength: 1 } : false}
        transition={{ duration: 0.7, ease: 'easeInOut' }}
      />

      {/* Trishul Curved Side Prongs */}
      <motion.path
        d="M42 29 C41 47, 53 53, 70 53 C87 53, 99 47, 98 29"
        stroke={mainStroke}
        strokeWidth="3.8"
        strokeLinecap="round"
        initial={animateDraw ? { pathLength: 0 } : false}
        animate={animateDraw ? { pathLength: 1 } : false}
        transition={{ duration: 0.8, delay: 0.08, ease: 'easeInOut' }}
      />

      {/* Trishul Shaft Collar */}
      <rect
        x="64.5"
        y="50.5"
        width="11"
        height="4.5"
        rx="2.2"
        fill={lightMode ? '#D62828' : '#F59E0B'}
      />

      {/* Sculpted Spearheads */}
      <path d="M70 7 L76 23 L70 20 L64 23 Z" fill={mainStroke} />
      <path d="M42 18 L48 31 L42 29 L36 31 Z" fill={mainStroke} />
      <path d="M98 18 L104 31 L98 29 L92 31 Z" fill={mainStroke} />

      {/* Three Tapered Tripundra Crescent Stripes */}
      <motion.path
        d="M27 59 Q70 62.5 113 59 Q70 70 27 59 Z"
        fill={mainStroke}
        initial={animateDraw ? { opacity: 0, scaleX: 0.5 } : false}
        animate={animateDraw ? { opacity: 1, scaleX: 1 } : false}
        transition={{ duration: 0.45, delay: 0.25 }}
        style={{ originX: '70px' }}
      />
      <motion.path
        d="M22 70.5 Q70 74 118 70.5 Q70 82 22 70.5 Z"
        fill={mainStroke}
        initial={animateDraw ? { opacity: 0, scaleX: 0.5 } : false}
        animate={animateDraw ? { opacity: 1, scaleX: 1 } : false}
        transition={{ duration: 0.45, delay: 0.35 }}
        style={{ originX: '70px' }}
      />
      <motion.path
        d="M29 82 Q70 85.5 111 82 Q70 93 29 82 Z"
        fill={mainStroke}
        initial={animateDraw ? { opacity: 0, scaleX: 0.5 } : false}
        animate={animateDraw ? { opacity: 1, scaleX: 1 } : false}
        transition={{ duration: 0.45, delay: 0.45 }}
        style={{ originX: '70px' }}
      />

      {/* Glowing 3D Crimson Tilak Bindi */}
      <motion.g
        filter={lightMode ? undefined : `url(#${glowId})`}
        initial={animateDraw ? { scale: 0 } : false}
        animate={animateDraw ? { scale: 1 } : false}
        transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.5 }}
        style={{ originX: '70px', originY: '73px' }}
      >
        <circle cx="70" cy="73" r="10.5" fill={`url(#${redGradId})`} />
        <circle
          cx="70"
          cy="73"
          r="10.5"
          stroke={lightMode ? '#991B1B' : '#FCA5A5'}
          strokeWidth="0.9"
          opacity="0.7"
        />
        <ellipse cx="66.5" cy="69.5" rx="3" ry="1.8" transform="rotate(-25 66.5 69.5)" fill="#FFE4E6" opacity="0.7" />
      </motion.g>

      {/* Devanagari "शिव" + Decorative Swoosh */}
      <text
        x="70"
        y="124"
        textAnchor="middle"
        fill={mainStroke}
        style={{
          fontFamily: "'Noto Sans Devanagari', sans-serif",
          fontSize: '33px',
          fontWeight: 800,
          letterSpacing: '0.5px',
        }}
      >
        शिव
      </text>
      <path
        d="M44 131 Q70 137 96 131"
        stroke={lightMode ? '#D62828' : '#F59E0B'}
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.9"
      />
    </motion.svg>
  )
}

export function ShivBrandLockup({ compact = false, lightMode = false, showTagline = false }) {
  return (
    <div className="inline-flex items-center gap-3 select-none group">
      <div className="relative">
        {!lightMode && (
          <div className="absolute inset-0 rounded-full bg-[#D62828]/25 blur-md opacity-70 group-hover:opacity-100 transition-opacity" />
        )}
        <ShivEmblem
          className={`relative ${
            compact ? 'w-11 h-12 sm:w-12 sm:h-13' : 'w-16 h-18'
          } shrink-0 transition-transform duration-300 group-hover:scale-105`}
          lightMode={lightMode}
          showPrecisionRing={!lightMode}
        />
      </div>

      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-1.5">
          <span
            className={`font-display font-black tracking-wide ${
              compact ? 'text-xl sm:text-2xl' : 'text-3xl sm:text-4xl'
            } ${
              lightMode
                ? 'text-[#D62828]'
                : 'bg-gradient-to-b from-[#FF5252] via-[#D62828] to-[#991B1B] bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(214,40,40,0.45)]'
            }`}
          >
            SHIV
          </span>
        </div>

        <span
          className={`font-display font-extrabold tracking-[0.18em] ${
            compact ? 'text-[10px] sm:text-xs' : 'text-xs sm:text-sm'
          } ${lightMode ? 'text-[#B91C1C]' : 'text-slate-100'}`}
        >
          ENTERPRISES
        </span>

        {showTagline && (
          <div className="mt-1 flex items-center gap-1.5">
            <span className="h-[1.5px] w-4 bg-[#D62828]" />
            <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-amber-400 font-semibold">
              Cylindrical Grinding
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
