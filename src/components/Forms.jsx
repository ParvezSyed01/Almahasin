import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Section from './ui/Section';
import SectionHeader from './ui/SectionHeader';
import Reveal from './ui/Reveal';
import Card from './ui/Card';
import LeadForm from './forms/LeadForm';
import { FORM_CONFIGS } from './forms/formConfigs';
import { SITE } from '../lib/siteConfig';

export default function Forms() {
    const config = FORM_CONFIGS.enquiry;

    return (
        <Section id="forms" tone="muted">
            <div className="grid items-start gap-12 lg:grid-cols-5 lg:gap-14">
                <div className="lg:col-span-2">
                    <SectionHeader
                        align="left"
                        eyebrow="Get in touch"
                        title="Tell us what you need."
                        description="Share a few details and the right team can get back to you."
                    />

                    <Reveal delay={0.1}>
                        <div className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <h3 className="text-lg font-semibold text-navy-900">Contact details</h3>

                            <div className="space-y-2.5 text-sm">
                                <a href={SITE.phoneHref} className="flex items-center gap-3 text-slate-700 hover:text-navy-900">
                                    <Phone size={17} className="shrink-0 text-navy-600" aria-hidden="true" />
                                    {SITE.phone}
                                </a>
                                <a href={SITE.secondaryPhoneHref} className="flex items-center gap-3 text-slate-700 hover:text-navy-900">
                                    <Phone size={17} className="shrink-0 text-navy-600" aria-hidden="true" />
                                    {SITE.secondaryPhone}
                                </a>
                                <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 break-all text-slate-700 hover:text-navy-900">
                                    <Mail size={17} className="shrink-0 text-navy-600" aria-hidden="true" />
                                    {SITE.email}
                                </a>
                            </div>

                            <div className="border-t border-slate-100 pt-4 text-sm text-slate-700">
                                <p className="flex items-center gap-2 font-semibold text-navy-900">
                                    <MapPin size={16} className="text-gold-600" aria-hidden="true" />
                                    {SITE.uaeAddress[0]}
                                </p>
                                <p className="mt-1 pl-6">{SITE.uaeAddress[1]}</p>
                            </div>

                            <div className="border-t border-slate-100 pt-4 text-sm text-slate-700">
                                <p className="flex items-center gap-2 font-semibold text-navy-900">
                                    <MapPin size={16} className="text-gold-600" aria-hidden="true" />
                                    {SITE.indiaAddress[0]}
                                </p>
                                <p className="mt-1 pl-6">{SITE.indiaAddress[1]}</p>
                                <a
                                    href={SITE.whatsappHref}
                                    className="mt-2 inline-flex items-center gap-2 pl-6 font-medium text-navy-700 underline underline-offset-2 hover:text-navy-900"
                                >
                                    <MessageCircle size={15} aria-hidden="true" />
                                    WhatsApp: {SITE.whatsapp}
                                </a>
                            </div>
                        </div>
                    </Reveal>
                </div>

                <Reveal delay={0.1} className="lg:col-span-3">
                    <Card className="p-5 sm:p-8">
                        <h3 className="mb-6 text-xl font-semibold text-navy-900">Request a call back</h3>
                        <LeadForm config={config} />
                    </Card>
                </Reveal>
            </div>
        </Section>
    );
}