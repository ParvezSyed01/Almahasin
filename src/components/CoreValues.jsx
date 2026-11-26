import Section from './ui/Section';
import SectionHeader from './ui/SectionHeader';
import Reveal from './ui/Reveal';
import { CORE_VALUES } from '../data/shared';

export default function CoreValues({ tone = 'dark' }) {
  const dark = tone === 'dark';
  return (
    <Section id="values" tone={tone}>
      <SectionHeader eyebrow="Foundational pillars" title="Our six core values." invert={dark} />
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {CORE_VALUES.map((value, index) => {
          const Icon = value.icon;
          return (
            <Reveal key={value.title} delay={(index % 3) * 0.08} className="h-full">
              <article
                className={`h-full rounded-2xl border p-6 ${
                  dark ? 'border-white/10 bg-white/5' : 'border-slate-200 bg-white shadow-sm'
                }`}
              >
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-lg ${
                    dark ? 'bg-gold-500/15 text-gold-400' : 'bg-navy-800 text-gold-400'
                  }`}
                >
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className={`mt-5 text-xl font-semibold ${dark ? 'text-white' : 'text-navy-900'}`}>{value.title}</h3>
                <p className={`mt-2 leading-relaxed ${dark ? 'text-navy-200' : 'text-slate-600'}`}>{value.text}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
