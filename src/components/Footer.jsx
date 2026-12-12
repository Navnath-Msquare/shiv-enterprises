import { ShivBrandLockup } from './ShivLogo'

const CURRENT_YEAR = new Date().getFullYear()

const FOOTER_DATA = {
  brandName: 'SHIV ENTERPRISES',
  tagline: 'All Types Cylindrical Grinding Works',
  proprietor: 'Santosh Kodag',
  address: 'Sr.No.15/8, Rrskar Complex, Anand Nagar, Gulve Vasti, Bhosari, Pune-411026',
  phones: [
    { display: '9922950442', tel: '+919922950442' },
    { display: '9503706286', tel: '+919503706286' },
  ],
  email: 'SHIVENTERPRISES646@GMAIL.COM',
  emailLower: 'shiventerprises646@gmail.com',
  gstNo: '27CTOPK4554N1ZW',
  panNo: 'CTOPK4554N',
}

export function Footer() {
  return (
    <footer className="bg-[#06080C] border-t border-white/10 pt-12 pb-24 md:pb-20 lg:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <ShivBrandLockup showTagline />
            <p className="text-sm text-amber-400 font-semibold">{FOOTER_DATA.tagline}</p>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Dedicated precision cylindrical grinding job-work facility serving industrial clients
              across Bhosari MIDC, Pimpri-Chinchwad, Chakan, Talegaon, and Pune.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 font-bold">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <a href="#services" className="hover:text-[#D62828] transition-colors">
                  Grinding Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#D62828] transition-colors">
                  Workshop Gallery
                </a>
              </li>
              <li>
                <a href="#capabilities" className="hover:text-[#D62828] transition-colors">
                  Capabilities & Specs
                </a>
              </li>
              <li>
                <a href="#visiting-card" className="hover:text-[#D62828] transition-colors">
                  Digital Visiting Card
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#D62828] transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm text-slate-300">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 font-bold">
              Workshop & Registration
            </h4>
            <p>{FOOTER_DATA.address}</p>
            <div className="font-mono flex flex-wrap gap-2">
              <a href={`tel:${FOOTER_DATA.phones[0].tel}`} className="hover:text-white">
                {FOOTER_DATA.phones[0].display}
              </a>
              <span>/</span>
              <a href={`tel:${FOOTER_DATA.phones[1].tel}`} className="hover:text-white">
                {FOOTER_DATA.phones[1].display}
              </a>
            </div>
            <div className="font-mono text-xs">
              <a
                href={`mailto:${FOOTER_DATA.emailLower}`}
                className="hover:text-white break-all"
              >
                {FOOTER_DATA.email}
              </a>
            </div>
            <div className="pt-1 font-mono text-xs text-slate-400 space-y-0.5">
              <p>GST NO: {FOOTER_DATA.gstNo}</p>
              <p>PAN NO: {FOOTER_DATA.panNo}</p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © {CURRENT_YEAR} {FOOTER_DATA.brandName} • Proprietor:{' '}
            {FOOTER_DATA.proprietor}. All rights reserved.
          </p>
          <p className="font-mono">Bhosari, Pune-411026</p>
        </div>
      </div>
    </footer>
  )
}
