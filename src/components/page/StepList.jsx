import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';

// Numbered process. Each step: { title, text }. `tone="dark"` gives the navy version.
export default function StepList({ id, tone = 'white', eyebrow, title, description, steps }) {
  const dark = tone === 'dark';

  return (
    <Section id={id} tone={tone}>
      <SectionHeader eyebrow={eyebrow} title={title} description={description} invert={dark} />

      <ol className="mx-auto mt-14 grid max-w-5xl gap-5 lg:mt-16 lg:grid-cols-2">
        {steps.map((step, index) => (
          <Reveal key={step.title} delay={(index % 2) * 0.08} className="h-full">
            <li
              className={`flex h-full gap-5 rounded-2xl border p-6 ${
                dark ? 'border-white/10 bg-white/5' : 'border-slate-200 bg-slate-50'
              }`}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 text-lg font-bold ${
                  dark ? 'border-gold-400 text-gold-400' : 'border-gold-500 text-gold-700'
                }`}
              >
                {index + 1}
              </span>
              <div>
                <h3 className={`text-lg font-semibold ${dark ? 'text-white' : 'text-navy-900'}`}>{step.title}</h3>
                <p className={`mt-2 leading-relaxed ${dark ? 'text-navy-200' : 'text-slate-600'}`}>{step.text}</p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
