import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from './ui/Reveal';
import { DIVISIONS } from '../data/shared';
import { serviceImmigration, serviceStaffing, serviceTraining } from '../assets';

const IMAGES = { pro: serviceImmigration, hr: serviceStaffing, study: serviceTraining };

// The three divisions as cards. variant: 'home' (5 bullets) or 'about' (4 bullets).
// withImages shows a photo on top of each card.
export default function DivisionCards({ variant = 'home', withImages = false }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {DIVISIONS.map((division, index) => {
        const Icon = division.icon;
        const content = division[variant];
        return (
          <Reveal key={division.key} delay={index * 0.08} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-navy-900/10">
              {withImages && (
                <div className="aspect-16/10 overflow-hidden">
                  <img
                    src={IMAGES[division.key]}
                    alt={division.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-6">
                <span className="inline-flex w-fit rounded-full bg-gold-100 px-3 py-1 text-xs font-semibold text-gold-700">
                  {division.tag}
                </span>
                <div className="mt-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-50 text-navy-700">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-semibold text-navy-900">{division.title}</h3>
                </div>
                <p className="mt-3 leading-relaxed text-slate-600">{content.desc}</p>
                <ul className="mt-4 flex-1 space-y-2">
                  {content.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <span className="mt-0.5 shrink-0 font-bold text-gold-600" aria-hidden="true">
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  to={division.to}
                  className="group/link mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-navy-700 transition-colors hover:text-navy-900"
                >
                  {division.linkText}
                  <ArrowRight size={16} className="transition-transform group-hover/link:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
