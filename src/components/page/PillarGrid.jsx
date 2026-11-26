import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';
import RichText from './RichText';

// A grid of service cards. Each item: { id?, icon, title, items: string[] }.
// An `id` makes the card a link target, e.g. /pro-services#visa.
export default function PillarGrid({ id, tone = 'muted', eyebrow, title, description, pillars, columns = 3 }) {
  const cols = columns === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3';

  return (
    <Section id={id} tone={tone}>
      <SectionHeader eyebrow={eyebrow} title={title} description={description} />

      <div className={`mt-14 grid gap-6 sm:grid-cols-2 lg:mt-16 ${cols}`}>
        {pillars.map((pillar, index) => {
          const Icon = pillar.icon;
          return (
            <Reveal key={pillar.title} delay={(index % 3) * 0.08} className="h-full">
              <article
                id={pillar.id}
                className="h-full scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg hover:shadow-navy-900/5"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-800 text-gold-400">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-navy-900">{pillar.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {pillar.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600">
                      <span className="mt-0.5 shrink-0 font-bold text-gold-600" aria-hidden="true">
                        ✓
                      </span>
                      <span>
                        <RichText text={item} />
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
