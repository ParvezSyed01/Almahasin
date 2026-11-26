import { CheckCircle2 } from 'lucide-react';
import Section from './ui/Section';
import SectionHeader from './ui/SectionHeader';
import Reveal from './ui/Reveal';
import Card from './ui/Card';
import Button from './ui/Button';
import LinkButton from './ui/LinkButton';
import useSectionNav from '../hooks/useSectionNav';
import { aboutDetail, aboutHero } from '../assets';

const HIGHLIGHTS = [
    'Clear fees and timelines',
    'Dedicated case handler',
    'Regular progress updates',
    'English, Hindi and Urdu',
    'Confidential document handling',
    'UAE and India presence',
];

export default function About() {
    const goTo = useSectionNav();

    return (
        <Section id="about">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
                <div>
                    <SectionHeader
                        align="left"
                        eyebrow="About Al Mahasin"
                        title="Paperwork handled. People supported."
                        description="Al Mahasin LLC brings PRO services, HR and manpower solutions, and overseas education guidance together under one roof, with a presence in the UAE and India."
                        className="max-w-xl"
                    />
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <LinkButton to="/about">About Al Mahasin</LinkButton>
                        <Button variant="secondary" onClick={() => goTo('forms')}>
                            Talk to a case handler
                        </Button>
                    </div>
                </div>

                <Reveal delay={0.1} className="relative mx-auto aspect-4/3 w-full max-w-xl">
                    <img
                        src={aboutHero}
                        alt="Al Mahasin team at work"
                        loading="lazy"
                        className="absolute left-0 top-0 h-[85%] w-[85%] rounded-2xl object-cover shadow-lg"
                    />
                    <img
                        src={aboutDetail}
                        alt="Case handling and support"
                        loading="lazy"
                        className="absolute bottom-0 right-0 hidden h-[48%] w-[48%] rounded-2xl border-4 border-white object-cover shadow-xl sm:block"
                    />
                </Reveal>
            </div>

            <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
                {HIGHLIGHTS.map((item, index) => (
                    <Reveal key={item} delay={index * 0.05} className="h-full">
                        <Card hover className="flex h-full items-center gap-3 p-5">
                            <CheckCircle2 size={20} className="shrink-0 text-gold-600" aria-hidden="true" />
                            <span className="font-semibold text-navy-900">{item}</span>
                        </Card>
                    </Reveal>
                ))}
            </div>
        </Section>
    );
}