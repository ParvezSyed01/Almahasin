import Section from '../ui/Section';
import Reveal from '../ui/Reveal';

// Dark call-to-action strip at the bottom of every page. `children` are the buttons.
export default function CtaBand({ title, description, details, children }) {
  return (
    <Section tone="dark" className="py-16 lg:py-20">
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        {description && <p className="mt-4 text-lg leading-relaxed text-navy-200">{description}</p>}
        {details && <p className="mt-4 text-sm font-medium text-gold-400">{details}</p>}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">{children}</div>
      </Reveal>
    </Section>
  );
}
