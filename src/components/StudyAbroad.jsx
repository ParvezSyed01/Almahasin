import { ArrowRight, Globe2 } from 'lucide-react';
import Section from './ui/Section';
import SectionHeader from './ui/SectionHeader';
import Reveal from './ui/Reveal';
import Card from './ui/Card';
import Button from './ui/Button';
import LinkButton from './ui/LinkButton';
import useSectionNav from '../hooks/useSectionNav';
import { studyAbroadHero } from '../assets';

const DESTINATIONS = ['UK', 'Canada', 'Australia', 'USA', 'Ireland', 'Germany & Europe', 'New Zealand'];

const JOURNEY_STEPS = [
    { step: '1', title: 'Free counselling' },
    { step: '2', title: 'Profile & shortlisting' },
    { step: '3', title: 'Documents & tests' },
    { step: '4', title: 'Apply to universities' },
    { step: '5', title: 'Offer & funds' },
    { step: '6', title: 'Student visa' },
    { step: '7', title: 'Fly & settle' },
];

export default function StudyAbroad() {
    const goTo = useSectionNav();

    return (
        <Section id="study-abroad" tone="muted">
            <SectionHeader
                eyebrow="Study abroad"
                title="Guidance from first idea to arrival."
                description="Get a clear path through course selection, applications, funding and student visa preparation."
            />

            <div className="mt-14 grid items-start gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-12">
                <Reveal className="mx-auto w-full max-w-md lg:sticky lg:top-28 lg:col-span-5 lg:mx-0">
                    <div className="relative aspect-4/5 overflow-hidden rounded-3xl shadow-xl shadow-navy-900/10">
                        <img
                            src={studyAbroadHero}
                            alt="Study destinations"
                            loading="lazy"
                            className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-2xl bg-white/95 p-4 shadow-lg backdrop-blur">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-800 text-gold-400">
                                <Globe2 size={20} aria-hidden="true" />
                            </span>
                            <p className="text-sm font-semibold text-navy-900">
                                {DESTINATIONS.join(' · ')}
                            </p>
                        </div>
                    </div>
                </Reveal>

                <div className="flex flex-col gap-5 lg:col-span-7">
                    <Card className="p-6 sm:p-7">
                        <h3 className="text-lg font-semibold text-navy-900">Study destinations</h3>
                        <div className="mt-4 flex flex-wrap gap-2">
                            {DESTINATIONS.map((dest) => (
                                <span
                                    key={dest}
                                    className="rounded-full bg-navy-50 px-3.5 py-1.5 text-sm font-medium text-navy-700"
                                >
                                    {dest}
                                </span>
                            ))}
                        </div>
                    </Card>

                    <div className="grid gap-4 sm:grid-cols-2">
                        {JOURNEY_STEPS.map((item, index) => (
                            <Reveal key={item.step} delay={index * 0.05}>
                                <Card className="flex items-center gap-4 p-5">
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-500 text-sm font-bold text-gold-700">
                                        {item.step}
                                    </span>
                                    <span className="font-semibold text-navy-900">{item.title}</span>
                                </Card>
                            </Reveal>
                        ))}
                    </div>

                    <Reveal className="flex flex-col gap-3 sm:flex-row">
                        <LinkButton to="/study-abroad" size="lg" className="group">
                            Full study abroad guide
                            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                        </LinkButton>
                        <Button size="lg" variant="secondary" className="w-full sm:w-auto" onClick={() => goTo('forms')}>
                            Request a Call Back
                        </Button>
                    </Reveal>
                </div>
            </div>
        </Section>
    );
}