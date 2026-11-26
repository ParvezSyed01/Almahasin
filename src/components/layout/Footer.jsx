import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { logo } from '../../assets/index';
import { SITE } from '../../lib/siteConfig';

const QUICK_LINKS = [
    { name: 'Home', to: '/' },
    { name: 'About Company', to: '/about' },
    { name: 'Vision & Mission', to: '/about#mission' },
    { name: 'B2B Partnerships', to: '/b2b' },
    { name: 'Our Offices', to: '/contact#offices' },
    { name: 'Get in Touch', to: '/contact' },
];

const SERVICE_LINKS = [
    { name: 'PRO Services', to: '/pro-services' },
    { name: 'Visa & Immigration', to: '/pro-services#visa' },
    { name: 'Company Formation', to: '/pro-services#formation' },
    { name: 'HR & Staffing', to: '/hr-services' },
    { name: 'Study Abroad', to: '/study-abroad' },
    { name: '7-Step Process', to: '/study-abroad#process' },
];

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="bg-navy-950 text-navy-200">
            <div className="mx-auto w-full max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8 lg:pt-20">
                <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-4">
                        <span className="inline-block rounded-xl bg-white p-2">
                            <img src={logo} alt={`${SITE.shortName} logo`} className="h-20 w-20 object-contain" />
                        </span>
                        <p className="mt-5 max-w-sm leading-relaxed">
                            {SITE.name} is a UAE-based consultancy providing premier PRO services, HR and manpower
                            solutions, and overseas education guidance across the UAE and India.
                        </p>
                        <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-gold-400">&ldquo;{SITE.tagline}&rdquo;</p>
                    </div>

                    <nav aria-label="Footer quick links" className="lg:col-span-2">
                        <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h2>
                        <ul className="mt-5 space-y-3">
                            {QUICK_LINKS.map((link) => (
                                <li key={link.name}>
                                    <Link to={link.to} className="transition-colors hover:text-white">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <nav aria-label="Footer services" className="lg:col-span-3">
                        <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Our Services</h2>
                        <ul className="mt-5 space-y-3">
                            {SERVICE_LINKS.map((link) => (
                                <li key={link.name}>
                                    <Link to={link.to} className="transition-colors hover:text-white">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="lg:col-span-3">
                        <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Contact Details</h2>
                        <ul className="mt-5 space-y-4">
                            <li className="flex gap-3">
                                <MapPin size={20} className="mt-0.5 shrink-0 text-gold-400" aria-hidden="true" />
                                <address className="not-italic leading-relaxed">
                                    <strong className="font-semibold text-white">UAE Office:</strong>
                                    <br />
                                    {SITE.address[0]}
                                    <br />
                                    <strong className="mt-2 inline-block font-semibold text-white">India Office:</strong>
                                    <br />
                                    {SITE.address[1]}
                                </address>
                            </li>
                            <li>
                                <a href={SITE.phoneHref} className="flex items-center gap-3 transition-colors hover:text-white">
                                    <Phone size={20} className="shrink-0 text-gold-400" aria-hidden="true" />
                                    {SITE.phone}
                                </a>
                            </li>
                            <li>
                                <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 break-all transition-colors hover:text-white">
                                    <Mail size={20} className="shrink-0 text-gold-400" aria-hidden="true" />
                                    {SITE.email}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col items-center justify-between gap-4 pt-8 text-sm sm:flex-row">
                    <p>
                        &copy; {year} {SITE.name}. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <Link to="/privacy" className="transition-colors hover:text-white">
                            Privacy Policy
                        </Link>
                        <Link to="/terms" className="transition-colors hover:text-white">
                            Terms of Service
                        </Link>
                        <button
                            type="button"
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            aria-label="Back to top"
                            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
                        >
                            <ArrowUp size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
}
