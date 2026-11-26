import { Target, Star } from 'lucide-react';
import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/page/PageHero';
import IntroSplit from '../components/page/IntroSplit';
import CtaBand from '../components/page/CtaBand';
import Section from '../components/ui/Section';
import SectionHeader from '../components/ui/SectionHeader';
import Reveal from '../components/ui/Reveal';
import LinkButton from '../components/ui/LinkButton';
import DivisionCards from '../components/DivisionCards';
import WhyChoose from '../components/WhyChoose';
import CoreValues from '../components/CoreValues';
import { ABOUT_PARAGRAPHS, LEADERS, MISSION, VISION } from '../data/about';
import { aboutHero } from '../assets';
import { SITE } from '../lib/siteConfig';

export default function About() {
  usePageMeta(
    'About Us | Vision & Mission | Al Mahasin LLC - The Art of Excellence',
    'Discover Al Mahasin LLC, our mission, vision, core values, and cross-border expertise across UAE and India in PRO services, HR solutions, and overseas education.'
  );

  return (
    <main>
      <PageHero eyebrow="Who we are" title="About Al Mahasin LLC" subtitle="“The Art of Excellence”" />

      <IntroSplit
        eyebrow="Company profile"
        title="Connecting People, Businesses & Opportunities Across Borders"
        paragraphs={ABOUT_PARAGRAPHS}
        image={aboutHero}
        imageAlt="Al Mahasin team at work"
        caption="Dual regional headquarters: Dubai, UAE • Mumbai, India, with multilingual support"
      />

      <Section id="mission" tone="muted">
        <SectionHeader
          eyebrow="Guiding principles"
          title="Our mission & vision."
          description="The core philosophy that powers every transaction, consultation, and client partnership we undertake."
        />
        <div className="mt-14 grid gap-6 lg:mt-16 lg:grid-cols-2">
          {[
            { ...MISSION, icon: Target },
            { ...VISION, icon: Star },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.label} delay={index * 0.08} className="h-full">
                <article className="h-full rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-800 text-gold-400">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-sm font-semibold uppercase tracking-wider text-gold-700">{item.label}</h3>
                  <blockquote className="mt-3 text-xl font-semibold leading-snug text-navy-900">“{item.quote}”</blockquote>
                  <p className="mt-4 leading-relaxed text-slate-600">{item.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-10 text-center text-sm font-semibold uppercase tracking-wider text-navy-700">
          7+ years combined leadership experience
        </p>
      </Section>

      <Section id="leadership">
        <SectionHeader
          eyebrow="Executive leadership & founders"
          title="Meet our leadership."
          description="Founded on deep domain expertise, ethical governance, and a relentless focus on client success across the UAE and India."
        />
        <div className="mt-14 grid gap-6 lg:mt-16 lg:grid-cols-2">
          {LEADERS.map((leader, index) => (
            <Reveal key={leader.name} delay={index * 0.08} className="h-full">
              <article className="flex h-full flex-col gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-7 sm:flex-row">
                <span
                  aria-hidden="true"
                  className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-navy-800 text-2xl font-bold text-gold-400"
                >
                  {leader.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-gold-700">{leader.role}</p>
                  <h3 className="mt-1 text-2xl font-semibold text-navy-900">{leader.name}</h3>
                  <p className="mt-3 leading-relaxed text-slate-600">{leader.bio}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {leader.tags.map((tag) => (
                      <li key={tag} className="rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-700">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="divisions" tone="muted">
        <SectionHeader
          eyebrow="Service divisions"
          title="Our three core divisions."
          description="Delivering tailored specialist guidance across all key stages of enterprise, manpower, and education."
        />
        <div className="mt-14 lg:mt-16">
          <DivisionCards variant="about" />
        </div>
      </Section>

      <WhyChoose />
      <CoreValues tone="muted" />

      <CtaBand
        title="Ready to get started?"
        description="Connect with our expert consultants in UAE or India for immediate guidance."
        details={`${SITE.phone} • ${SITE.email}`}
      >
        <LinkButton href={SITE.phoneHref} variant="gold" size="lg">
          Call UAE Office
        </LinkButton>
        <LinkButton to="/contact#consultation" variant="ghost" size="lg">
          Book Consultation
        </LinkButton>
      </CtaBand>
    </main>
  );
}
