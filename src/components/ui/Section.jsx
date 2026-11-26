const TONES = {
  white: 'bg-white',
  muted: 'bg-slate-50',
  dark: 'bg-navy-900 text-white',
};

// Standard page section: same vertical spacing, same max width, alternating backgrounds.
// Pass contained={false} when you need a full-width child (e.g. the logo marquee).
export default function Section({ id, tone = 'white', contained = true, className = '', children }) {
  return (
    <section id={id} className={`relative py-20 lg:py-28 ${TONES[tone]} ${className}`}>
      {contained ? (
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
      ) : (
        children
      )}
    </section>
  );
}
