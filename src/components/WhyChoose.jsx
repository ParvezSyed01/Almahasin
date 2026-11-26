import { CheckCircle2 } from 'lucide-react';
import Section from './ui/Section';
import SectionHeader from './ui/SectionHeader';
import Reveal from './ui/Reveal';
import { WHY_CHOOSE } from '../data/shared';

export default function WhyChoose({ tone = 'white' }) {
  return (
    <Section id="why-choose" tone={tone}>
      <SectionHeader
        eyebrow="The Al Mahasin advantage"
        title="Why choose Al Mahasin."
        description="Every document, visa application and recruitment requirement is handled with care and honest communication."
      />
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-16">
        {WHY_CHOOSE.map((item, index) => (
          <Reveal key={item.title} delay={(index % 2) * 0.06} className="h-full">
            <div className="flex h-full items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-gold-600" aria-hidden="true" />
              <div>
                <h3 className="font-semibold text-navy-900">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
