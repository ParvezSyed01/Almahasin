import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import RichText from './RichText';

// FAQ list. Each item: { q, a } where `a` is an array of blocks:
//   a string            -> a paragraph (supports **bold**)
//   { list: string[] }  -> a bullet list
export default function FaqAccordion({ id, tone = 'muted', eyebrow = 'Common questions', title, description, items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Section id={id} tone={tone}>
      <SectionHeader eyebrow={eyebrow} title={title} description={description} />

      <div className="mx-auto mt-12 max-w-3xl space-y-3 lg:mt-14">
        {items.map((item, index) => {
          const isOpen = openIndex === index;
          const panelId = `${id || 'faq'}-panel-${index}`;
          return (
            <div key={item.q} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <h3>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-navy-900 transition-colors hover:bg-slate-50 sm:px-6"
                >
                  {item.q}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-50 text-navy-700">
                    {isOpen ? <Minus size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-3 px-5 pb-5 leading-relaxed text-slate-600 sm:px-6">
                      {item.a.map((block, i) =>
                        typeof block === 'string' ? (
                          <p key={i}>
                            <RichText text={block} />
                          </p>
                        ) : (
                          <ul key={i} className="space-y-2">
                            {block.list.map((entry) => (
                              <li key={entry} className="flex items-start gap-2.5">
                                <span className="mt-0.5 shrink-0 font-bold text-gold-600" aria-hidden="true">
                                  ✓
                                </span>
                                <span>
                                  <RichText text={entry} />
                                </span>
                              </li>
                            ))}
                          </ul>
                        )
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
