import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';
import InquiryForm from '../forms/InquiryForm';

// Section that wraps an enquiry form. `id` is the link target (e.g. /contact#consultation).
export default function InquirySection({ id, tone = 'muted', eyebrow, title, description, config }) {
  return (
    <Section id={id} tone={tone}>
      <SectionHeader eyebrow={eyebrow} title={title} description={description} />
      <Reveal delay={0.1} className="mx-auto mt-12 max-w-3xl">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <InquiryForm config={config} />
        </div>
      </Reveal>
    </Section>
  );
}
