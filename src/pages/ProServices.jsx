import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../components/page/PageHero';
import IntroSplit from '../components/page/IntroSplit';
import PillarGrid from '../components/page/PillarGrid';
import StepList from '../components/page/StepList';
import FaqAccordion from '../components/page/FaqAccordion';
import InquirySection from '../components/page/InquirySection';
import CtaBand from '../components/page/CtaBand';
import LinkButton from '../components/ui/LinkButton';
import { PRO_FAQS, PRO_PILLARS, PRO_STEPS } from '../data/pro';
import { PRO_FORM } from '../data/forms';
import { serviceImmigration } from '../assets';
import { SITE, waLink } from '../lib/siteConfig';

export default function ProServices() {
  usePageMeta(
    'PRO Services in UAE | Government & Business Support | Al Mahasin LLC',
    'Expert PRO Services in UAE: Visa & Immigration, Mainland & Freezone Company Formation, Emirates ID, MOHRE Labour, Certificate Attestation & Business Support.'
  );

  return (
    <main>
      <PageHero
        eyebrow="UAE government & business support"
        title="PRO Services in the UAE"
        subtitle="Visas, Emirates ID, labour cards, trade licences, attestation and every government transaction."
      />

      <IntroSplit
        eyebrow="Hassle-free government clearance"
        title="Dedicated Corporate & Individual PRO Specialists"
        paragraphs={[
          'Navigating the dynamic legal and governmental landscape of the United Arab Emirates requires precision, up-to-date regulatory knowledge, and trusted connections.',
          'At **Al Mahasin LLC**, we take complete ownership of your government liaisons with GDRFA, Dubai Economy & Tourism (DED), MOHRE, Ministry of Foreign Affairs (MOFA), Dubai Courts, and Federal Authority for Identity & Citizenship (ICP). With a dedicated case handler and transparent government fee structures, your approvals move swiftly and without fines or delays.',
        ]}
        image={serviceImmigration}
        imageAlt="PRO client consultation"
        caption="1-on-1 dedicated PRO consultation in Dubai"
        actions={
          <>
            <LinkButton to="#catalog">Browse all PRO modules</LinkButton>
            <LinkButton
              href={waLink(SITE.uaeWhatsapp, 'Hello Al Mahasin, I need urgent PRO assistance in UAE.')}
              variant="secondary"
            >
              Instant PRO WhatsApp desk
            </LinkButton>
          </>
        }
      />

      <PillarGrid
        id="catalog"
        eyebrow="Complete solutions"
        title="Our six essential PRO service pillars."
        description="Every government transaction handled with maximum speed, verified compliance, and absolute confidentiality."
        pillars={PRO_PILLARS}
      />

      <StepList
        id="process"
        eyebrow="Streamlined execution"
        title="How our PRO process works."
        description="From initial document pickup to final stamping, we ensure transparency and total legal compliance."
        steps={PRO_STEPS}
      />

      <FaqAccordion
        id="faq"
        title="Frequently asked questions on PRO services."
        description="Clear, authoritative answers to common questions about UAE visas, trade licensing, and government transactions."
        items={PRO_FAQS}
      />

      <InquirySection
        id="quote"
        tone="white"
        eyebrow="Inquire now"
        title="Request a PRO service quote."
        description="Receive itemized government costs and processing timelines from our Dubai consultants."
        config={PRO_FORM}
      />

      <CtaBand
        title="Need immediate PRO assistance in the UAE?"
        description="Our dedicated Dubai case handlers are ready to clear your transactions."
        details={`${SITE.phone} • ${SITE.email}`}
      >
        <LinkButton href={SITE.phoneHref} variant="gold" size="lg">
          Call {SITE.phone}
        </LinkButton>
        <LinkButton href={waLink(SITE.uaeWhatsapp)} variant="ghost" size="lg">
          WhatsApp desk
        </LinkButton>
      </CtaBand>
    </main>
  );
}
