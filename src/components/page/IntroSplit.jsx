import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';
import RichText from './RichText';

// Text on the left, picture on the right. Used for the "who we are" block on every page.
// `bullets` is optional (B2B uses it). `actions` are buttons rendered under the text.
export default function IntroSplit({ id, tone = 'white', eyebrow, title, paragraphs, bullets, image, imageAlt, caption, actions }) {
  return (
    <Section id={id} tone={tone}>
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeader align="left" eyebrow={eyebrow} title={title} className="max-w-xl" />
          <Reveal delay={0.05}>
            <div className="mt-6 space-y-4 leading-relaxed text-slate-600">
              {paragraphs.map((text) => (
                <p key={text}>
                  <RichText text={text} />
                </p>
              ))}
            </div>
            {bullets && (
              <ul className="mt-6 space-y-3">
                {bullets.map((item) => (
                  <li key={item} className="flex items-start gap-3 font-medium text-navy-900">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-100 text-xs font-bold text-gold-700">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            )}
            {actions && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{actions}</div>}
          </Reveal>
        </div>

        {image && (
          <Reveal delay={0.1} className="relative mx-auto w-full max-w-xl">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border-2 border-gold-400/60"
            />
            <div className="relative aspect-4/3 overflow-hidden rounded-3xl bg-navy-100 shadow-xl shadow-navy-900/10">
              <img src={image} alt={imageAlt} loading="lazy" className="h-full w-full object-cover" />
              {caption && (
                <p className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 p-4 text-sm font-semibold text-navy-900 shadow-lg backdrop-blur">
                  {caption}
                </p>
              )}
            </div>
          </Reveal>
        )}
      </div>
    </Section>
  );
}
