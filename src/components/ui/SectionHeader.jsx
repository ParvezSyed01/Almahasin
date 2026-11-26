import Reveal from './Reveal';

// Small gold label + big title + optional description. Used by every section.
export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  invert = false,
  className = '',
}) {
  const centered = align === 'center';

  return (
    <Reveal className={`max-w-2xl ${centered ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow && (
        <p className={`text-sm font-semibold uppercase tracking-wider ${invert ? 'text-gold-400' : 'text-gold-700'}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl ${invert ? 'text-white' : 'text-navy-900'}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${invert ? 'text-navy-200' : 'text-slate-600'}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
