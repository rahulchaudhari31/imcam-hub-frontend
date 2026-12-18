import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

const productLinks = [
  { name: 'Admin Dashboard', path: '/features/admin' },
  { name: 'Caseworker Portal', path: '/features/caseworker' },
  { name: 'Client Portal', path: '/features/client-portal' },
  { name: 'Sponsor/Business Portal', path: '/features/client' },
];

const companyLinks = [
  { name: 'About Us', path: '/resources' },
  { name: 'Solutions', path: '/solutions' },
  { name: 'Pricing', path: '/pricing' },
];

const email = 'support@imcamhub.com';
const phone = '+44 (0) 121 778 2400';
const address = 'Unit 2, 1204B Stratford Road, Hall Green, Birmingham. B28 8HN, England';

export default function Footer() {
  return (
    <footer className="bg-white relative overflow-hidden border-t border-slate-200">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue/30 to-transparent" />

      <div className="section-padding">
        <div className="container-app">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 mb-10 lg:mb-14">
            <div className="lg:col-span-4">
              <Link to="/" className="inline-flex mb-4 transition-opacity hover:opacity-80" aria-label="ImCam Hub home">
                <img
                  src="/assets/imcam%20hub%20logo%201%20transparent.png"
                  alt="ImCam Hub"
                  className="h-12 sm:h-14 w-auto"
                />
              </Link>
              <p className="text-text-secondary text-sm tracking-wide leading-relaxed mb-5 max-w-[280px]">
                Structured case management. Powered by smart automation.
              </p>
              <div className="flex items-center gap-3" aria-label="Social media">
                <a
                  href="https://www.facebook.com/profile.php?id=61596390786671"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit ImCam Hub on Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all hover:border-blue hover:bg-blue hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/company/imcamhub/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit ImCam Hub on LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all hover:border-blue hover:bg-blue hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <path d="M5.2 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.5 9h3.4v11.5H3.5V9Zm5.5 0h3.2v1.6h.1A3.5 3.5 0 0 1 15.5 8c3.5 0 4.1 2.3 4.1 5.2v7.3h-3.4V14c0-1.5 0-3.4-2.1-3.4s-2.4 1.6-2.4 3.3v6.6H9V9Z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="lg:col-span-3">
              <h4 className="text-navy font-semibold text-sm mb-4 tracking-wide">Product</h4>
              <ul className="space-y-2.5">
                {productLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-text-secondary hover:text-navy text-sm transition-colors inline-flex items-center gap-1 group"
                    >
                      {link.name}
                      <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-navy font-semibold text-sm mb-4 tracking-wide">Company</h4>
              <ul className="space-y-2.5">
                {companyLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-text-secondary hover:text-navy text-sm transition-colors inline-flex items-center gap-1 group"
                    >
                      {link.name}
                      <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="text-navy font-semibold text-sm mb-4 tracking-wide">Contact</h4>
              <ul className="space-y-3">
                <li>
                  <a href={`mailto:${email}`} className="flex items-start gap-3 text-sm text-text-secondary hover:text-navy transition-colors group">
                    <Mail size={20} className="shrink-0 mt-0.5 text-slate-400 group-hover:text-blue transition-colors" />
                    <span>{email}</span>
                  </a>
                </li>
                <li>
                  <a href={`tel:${phone.replace(/[^+0-9]/g, '')}`} className="flex items-start gap-3 text-sm text-text-secondary hover:text-navy transition-colors group">
                    <Phone size={20} className="shrink-0 mt-0.5 text-slate-400 group-hover:text-blue transition-colors" />
                    <span>T: {phone}</span>
                  </a>
                </li>
                <li>
                  <div className="flex items-start gap-3 text-sm text-text-secondary">
                    <MapPin size={20} className="shrink-0 mt-0.5 text-slate-400" />
                    <span style={{ whiteSpace: 'pre-line' }}>{address}</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">&copy; {new Date().getFullYear()} Elite PiC Ltd. All rights reserved.</p>
            <div className="flex items-center gap-4 sm:gap-5">
              <Link to="/resources" className="text-slate-500 hover:text-navy text-sm transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="text-slate-500 hover:text-navy text-sm transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
