import Reveal from '../ui/Reveal';

// A wrap of pill labels: destinations, industries, study levels.
export default function ChipGroup({ label, chips, tone = 'navy', centered = false }) {
  const styles = tone === 'gold' ? 'bg-gold-100 text-gold-700' : 'bg-navy-50 text-navy-700';
  return (
    <Reveal>
      {label && <h3 className="text-lg font-semibold text-navy-900">{label}</h3>}
      <ul className={`flex flex-wrap gap-2 ${centered ? 'justify-center' : ''} ${label ? 'mt-4' : ''}`}>
        {chips.map((chip) => (
          <li key={chip} className={`rounded-full px-4 py-2 text-sm font-medium ${styles}`}>
            {chip}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
