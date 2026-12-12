const PRIMARY_PHONE_TEL = '+919922950442'
const WORKSHOP_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Sr.No.15/8+Rrskar+Complex+Anand+Nagar+Gulve+Vasti+Bhosari+Pune+411026'

/**
 * Sticky quick-action bar on mobile devices (clean text buttons, no decorative icons).
 */
export function MobileActionBar() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0D121B]/95 backdrop-blur-xl border-t border-white/15 px-2 py-2.5 shadow-2xl">
      <div className="grid grid-cols-3 gap-2 text-xs font-semibold">
        <a
          href={`tel:${PRIMARY_PHONE_TEL}`}
          className="flex items-center justify-center py-2.5 rounded-lg bg-white/10 text-white active:scale-95 transition"
        >
          Call
        </a>

        <a
          href={WORKSHOP_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center py-2.5 rounded-lg bg-white/10 text-white active:scale-95 transition"
        >
          Location
        </a>

        <a
          href="#contact"
          className="flex items-center justify-center py-2.5 rounded-lg bg-[#D62828] text-white active:scale-95 transition"
        >
          Contact Us
        </a>
      </div>
    </div>
  )
}
