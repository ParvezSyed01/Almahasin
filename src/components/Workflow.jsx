import { Building2, FileCheck2, IdCard, Landmark } from 'lucide-react';
import Section from './ui/Section';
import SectionHeader from './ui/SectionHeader';
import Reveal from './ui/Reveal';
import LinkButton from './ui/LinkButton';

const PRO_SERVICES = [
    {
        icon: IdCard,
        title: 'Visas & Emirates ID',
        desc: 'Applications, renewals and related support.',
    },
    {
        icon: Landmark,
        title: 'Labour & MOHRE',
        desc: 'Work permits, labour cards and WPS.',
    },
    {
        icon: Building2,
        title: 'Licensing',
        desc: 'Company setup and trade licence assistance.',
    },
    {
        icon: FileCheck2,
        title: 'Documents',
        desc: 'Attestation, typing and business support.',
    },
];

export default function Workflow() {
    return (
        <Section id="workflow" tone="dark">
            <SectionHeader
                eyebrow="PRO services"
                title="UAE government & business support."
                description="Guidance for the essential government transactions that keep your personal or business plans moving."
                invert
            />

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
                {PRO_SERVICES.map((item, index) => {
                    const Icon = item.icon;
                    return (
                        <Reveal key={item.title} delay={index * 0.08} className="h-full">
                            <article className="group h-full rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors duration-300 hover:bg-white/10">
                                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-gold-500/15 text-gold-400">
                                    <Icon size={22} aria-hidden="true" />
                                </span>
                                <h3 className="mt-5 text-xl font-semibold text-white">{item.title}</h3>
                                <p className="mt-2 leading-relaxed text-navy-200">{item.desc}</p>
                            </article>
                        </Reveal>
                    );
                })}
            </div>

            <Reveal className="mt-12 text-center">
                <LinkButton to="/pro-services" variant="gold" size="lg">
                    Explore all PRO services
                </LinkButton>
            </Reveal>
        </Section>
    );
}