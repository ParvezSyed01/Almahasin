import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle, X } from 'lucide-react';
import { SITE, waLink } from '../../lib/siteConfig';

const DESKS = [
  {
    name: 'UAE Operations & Client Desk',
    phone: SITE.secondaryPhone,
    href: waLink(SITE.uaeWhatsapp, 'Hello Al Mahasin LLC, I would like to inquire about Corporate and Visa Services.'),
  },
  {
    name: 'India & Overseas Study Desk',
    phone: SITE.whatsapp,
    href: waLink(SITE.indiaWhatsapp, 'Hello Al Mahasin LLC, I would like to inquire about Study Abroad and HR Services.'),
  },
];

// Floating WhatsApp button on every page. Opens a small panel with the two branch desks.
export default function WhatsAppFloat() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.div
            id="whatsapp-panel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="w-72 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl shadow-navy-900/20"
          >
            <h2 className="text-base font-semibold text-navy-900">WhatsApp direct support</h2>
            <p className="mt-1 text-sm text-slate-600">Choose the desk that fits your enquiry.</p>
            <div className="mt-3 space-y-2">
              {DESKS.map((desk) => (
                <a
                  key={desk.name}
                  href={desk.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl border border-slate-200 p-3 transition-colors hover:border-emerald-300 hover:bg-emerald-50"
                >
                  <span className="block text-sm font-semibold text-navy-900">{desk.name}</span>
                  <span className="block text-sm text-slate-600">{desk.phone}</span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="whatsapp-panel"
        aria-label={open ? 'Close WhatsApp options' : 'Open WhatsApp options'}
        className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-900/30 transition-colors hover:bg-emerald-600"
      >
        {open ? <X size={26} aria-hidden="true" /> : <MessageCircle size={26} aria-hidden="true" />}
      </button>
    </div>
  );
}
