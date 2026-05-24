import ecosystemLinks from '../../constants/ecosystemLinks.js';
import useScrollAnimation from '../../hooks/useScrollAnimation.js';
import EcosystemCard from '../cards/EcosystemCard.jsx';
import SectionHeading from '../common/SectionHeading.jsx';

export default function WellnessEcosystem() {
  const reveal = useScrollAnimation();

  return (
    <section className={reveal.className} ref={reveal.ref}>
      <div className="section-shell">
        <SectionHeading
          title="Wellness Hub - One place for all your wellbeing needs"
          description="Training, nutrition, gear, sport, and recovery live together in one connected platform."
        />
        <div className="ecosystem-track">
          {ecosystemLinks.map((item) => (
            <EcosystemCard key={item.name} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
