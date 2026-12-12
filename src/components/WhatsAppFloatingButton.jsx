import { motion } from 'framer-motion'

const WHATSAPP_PHONE = '919922950442'

export function WhatsAppIcon({ className = 'w-6 h-6' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.25.59 4.46 1.71 6.4L3.1 29l6.78-1.78a12.76 12.76 0 0 0 6.13 1.56h.01c7.06 0 12.79-5.73 12.79-12.8 0-3.42-1.33-6.64-3.75-9.05A12.71 12.71 0 0 0 16.01 3.2Zm0 23.42h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-4.02 1.05 1.07-3.92-.25-.4a10.58 10.58 0 0 1-1.62-5.64c0-5.86 4.77-10.63 10.64-10.63 2.84 0 5.51 1.11 7.51 3.12a10.56 10.56 0 0 1 3.11 7.51c0 5.87-4.77 10.62-10.63 10.62Zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.43 5.45 4.81.76.33 1.36.52 1.82.67.77.24 1.46.21 2.01.13.61-.09 1.89-.77 2.15-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z" />
    </svg>
  )
}

/**
 * Floating WhatsApp integration button pinned at bottom-right across all devices.
 */
export function WhatsAppFloatingButton() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
    'Hello Santosh ji, I would like to inquire about Cylindrical Grinding Work at Shiv Enterprises.'
  )}`

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Shiv Enterprises on WhatsApp"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.5 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      title="Chat on WhatsApp"
      className="group fixed bottom-20 right-4 md:bottom-6 md:right-6 z-40 inline-flex items-center justify-center rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white p-3.5 md:p-4 shadow-[0_12px_32px_-4px_rgba(37,211,102,0.55)] transition-colors"
    >
      {/* Subtle Pulse Halo */}
      <span
        className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25"
        aria-hidden="true"
      />
      <WhatsAppIcon className="relative w-7 h-7 shrink-0" />
    </motion.a>
  )
}
