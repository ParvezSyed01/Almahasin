import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, Phone, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import LinkButton from '../ui/LinkButton';
import { logo } from '../../assets/index';
import { NAV_LINKS, SITE } from '../../lib/siteConfig';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(() => typeof window !== 'undefined' && window.scrollY > 8);

    // Add a stronger shadow once the page is scrolled
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Close the mobile menu with the Escape key
    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (event) => {
            if (event.key === 'Escape') setIsOpen(false);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isOpen]);

    const closeMenu = () => setIsOpen(false);

    // NavLink marks the link of the current page as active by itself
    const desktopClass = ({ isActive }) =>
        `rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
            isActive ? 'bg-navy-50 text-navy-800' : 'text-slate-600 hover:bg-slate-50 hover:text-navy-900'
        }`;

    const mobileClass = ({ isActive }) =>
        `rounded-xl px-4 py-3 text-base font-medium transition-colors ${
            isActive ? 'bg-navy-50 text-navy-800' : 'text-slate-700 hover:bg-slate-50'
        }`;

    return (
        <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
            <div
                className={`pointer-events-auto mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-slate-200 bg-white px-3 py-2 transition-shadow duration-300 sm:px-4 ${
                    scrolled ? 'shadow-lg shadow-navy-900/10' : 'shadow-sm'
                }`}
            >
                <Link
                    to="/"
                    onClick={closeMenu}
                    aria-label={`${SITE.shortName}, go to home page`}
                    className="flex items-center gap-3 rounded-full"
                >
                    <img src={logo} alt="" className="h-11 w-11 rounded-lg object-contain" />
                    <span className="hidden flex-col leading-tight sm:flex">
                        <span className="text-base font-bold text-navy-900">{SITE.shortName}</span>
                        <span className="text-xs font-medium text-slate-500">{SITE.tagline}</span>
                    </span>
                </Link>

                <nav aria-label="Primary" className="hidden items-center gap-0.5 xl:flex">
                    {NAV_LINKS.map((link) => (
                        <NavLink key={link.to} to={link.to} end={link.to === '/'} className={desktopClass}>
                            {link.name}
                        </NavLink>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <LinkButton to="/contact#consultation" size="sm" className="hidden xl:inline-flex">
                        Get Consultation
                    </LinkButton>

                    <button
                        type="button"
                        onClick={() => setIsOpen((open) => !open)}
                        aria-expanded={isOpen}
                        aria-controls="mobile-menu"
                        aria-label={isOpen ? 'Close menu' : 'Open menu'}
                        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-navy-900 transition-colors hover:bg-slate-50 xl:hidden"
                    >
                        {isOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        id="mobile-menu"
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="pointer-events-auto mx-auto mt-2 flex max-h-[calc(100vh-6rem)] max-w-7xl flex-col gap-1 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-3 shadow-xl shadow-navy-900/10 xl:hidden"
                    >
                        <nav aria-label="Mobile" className="flex flex-col gap-1">
                            {NAV_LINKS.map((link) => (
                                <NavLink
                                    key={link.to}
                                    to={link.to}
                                    end={link.to === '/'}
                                    onClick={closeMenu}
                                    className={mobileClass}
                                >
                                    {link.name}
                                </NavLink>
                            ))}
                        </nav>
                        <div className="mt-2 flex flex-col gap-2 border-t border-slate-100 pt-3">
                            <LinkButton to="/contact#consultation" onClick={closeMenu} className="w-full">
                                Get Consultation
                            </LinkButton>
                            <a
                                href={SITE.phoneHref}
                                className="flex items-center justify-center gap-2 py-2 text-sm font-medium text-navy-700"
                            >
                                <Phone size={16} />
                                {SITE.phone}
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
