import Section from './ui/Section';
import SectionHeader from './ui/SectionHeader';
import {
    eclinical, amazon, teleperformance, ebixcash, justdial, vahan,
    dispatch, ccd, athena, shaadi, oyo, swiggy,
    zomato, zepto, bata, rapido, reliable, delhivery,
    whitehat, elasticrun, conneqt, flipkart, xpressbees,
} from '../assets/index';

const ROW_ONE = [
    { name: 'eClinicalWorks', src: eclinical },
    { name: 'Amazon', src: amazon },
    { name: 'Teleperformance DIBS', src: teleperformance },
    { name: 'EbixCash', src: ebixcash },
    { name: 'Justdial', src: justdial },
    { name: 'Vahan', src: vahan },
    { name: 'Dispatch Logistics', src: dispatch },
    { name: 'Cafe Coffee Day', src: ccd },
    { name: 'Athena BPO', src: athena },
    { name: 'Shaadi.com', src: shaadi },
    { name: 'Oyo', src: oyo },
    { name: 'Swiggy', src: swiggy },
];

const ROW_TWO = [
    { name: 'Zomato', src: zomato },
    { name: 'Zepto', src: zepto },
    { name: 'Bata', src: bata },
    { name: 'Rapido', src: rapido },
    { name: 'Reliable Group', src: reliable },
    { name: 'Delhivery', src: delhivery },
    { name: 'WhiteHat Jr', src: whitehat },
    { name: 'ElasticRun', src: elasticrun },
    { name: 'Conneqt', src: conneqt },
    { name: 'Flipkart', src: flipkart },
    { name: 'Xpressbees', src: xpressbees },
];

// Logos are grey until hovered, so the row looks calm and consistent.
// `decorative` is used for the duplicated half of the marquee (hidden from screen readers).
function LogoCard({ client, decorative = false }) {
    return (
        <div className="mr-5 flex h-20 w-48 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white px-6 shadow-sm">
            <img
                src={client.src}
                alt={decorative ? '' : `${client.name} logo`}
                loading="lazy"
                className="max-h-10 w-auto max-w-full object-contain opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
            />
        </div>
    );
}

// The track holds two copies of the logos and slides left by exactly 50%.
// `mr-5` on each card (instead of `gap`) keeps both halves exactly equal, so the loop has no jump.
function MarqueeRow({ items, reverse = false }) {
    const animation = reverse ? 'animate-marquee-reverse' : 'animate-marquee';

    return (
        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className={`marquee-track hover-pause flex w-max ${animation}`}>
                {items.map((client) => (
                    <LogoCard key={client.name} client={client} />
                ))}
                <div className="marquee-dup flex" aria-hidden="true">
                    {items.map((client) => (
                        <LogoCard key={client.name} client={client} decorative />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default function Clients() {
    return (
        <Section id="clients" contained={false}>
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionHeader
                    eyebrow="Trusted partners"
                    title="Endorsed by top corporate leaders"
                    description="Trusted by 1000+ companies worldwide for our exceptional HR solutions."
                />
            </div>

            <div className="mt-14 flex flex-col gap-5 lg:mt-16">
                <MarqueeRow items={ROW_ONE} />
                <MarqueeRow items={ROW_TWO} reverse />
            </div>
        </Section>
    );
}
