import Section from './ui/Section';
import SectionHeader from './ui/SectionHeader';
import DivisionCards from './DivisionCards';

export default function Services() {
    return (
        <Section id="services" tone="muted">
            <SectionHeader
                eyebrow="Comprehensive expertise"
                title="Our three divisions."
                description="Tailored, transparent and end-to-end solutions for your business compliance, human capital and international education pathways."
            />

            <div className="mt-14 lg:mt-16">
                <DivisionCards variant="home" withImages />
            </div>
        </Section>
    );
}
