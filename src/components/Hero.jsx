import { motion } from 'motion/react';
import { ArrowRight, Globe2, ShieldCheck } from 'lucide-react';
import Button from './ui/Button';
import useSectionNav from '../hooks/useSectionNav';
import { hero } from '../assets/index';
import { SITE } from '../lib/siteConfig';

const TAGS = [
    { value: 'PRO', label: 'PRO Services' },
    { value: 'HR', label: 'HR Solutions' },
    { value: 'Study', label: 'Study Abroad' },
];

export default function Hero() {
    const goTo = useSectionNav();

    return (
        <section
            id="home"
            className="relative overflow-hidden bg-linear-to-b from-navy-50 to-white pb-20 pt-32 sm:pt-36 lg:pb-28 lg:pt-44"
        >
            <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="lg:col-span-7"
                >
                    <p className="inline-flex items-center gap-2 rounded-full border border-gold-200 bg-gold-100/60 px-4 py-1.5 text-sm font-medium text-gold-700">
                        <ShieldCheck size={16} aria-hidden="true" />
                        One trusted partner · UAE &amp; India
                    </p>

                    <h1 className="mt-6 max-w-2xl text-balance text-4xl font-bold leading-[1.1] tracking-tight text-navy-900 sm:text-5xl lg:text-6xl">
                        Make your next step <span className="text-gold-600">simpler.</span>
                    </h1>

                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
                        Business paperwork, people solutions or your study abroad plans—we guide you through every step
                        with clear advice and personal support.
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <Button size="lg" className="group" onClick={() => goTo('services')}>
                            Explore Our Services
                            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                        </Button>
                        <Button size="lg" variant="secondary" onClick={() => goTo('forms')}>
                            Request a Call Back
                        </Button>
                    </div>

                    <dl className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-slate-200 pt-8">
                        {TAGS.map((item) => (
                            <div key={item.label} className="flex flex-col-reverse">
                                <dt className="mt-1 text-sm text-slate-600">{item.label}</dt>
                                <dd className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">{item.value}</dd>
                            </div>
                        ))}
                    </dl>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
                >
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border-2 border-gold-400/60"
                    />
                    <div className="relative aspect-4/5 overflow-hidden rounded-3xl bg-navy-100 shadow-xl shadow-navy-900/10 sm:aspect-square lg:aspect-4/5">
                        <img
                            src={hero}
                            alt="People, business or student success"
                            loading="eager"
                            fetchPriority="high"
                            decoding="async"
                            className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-x-4 bottom-4 flex items-center gap-4 rounded-2xl bg-white/95 p-4 shadow-lg backdrop-blur">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-800 text-gold-400">
                                <Globe2 size={22} aria-hidden="true" />
                            </span>
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{SITE.tagline}</p>
                                <p className="text-base font-semibold text-navy-900">UAE | India</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}