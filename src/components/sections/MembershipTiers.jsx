import memberships from '../../constants/memberships.js';
import useScrollAnimation from '../../hooks/useScrollAnimation.js';
import MembershipCard from '../cards/MembershipCard.jsx';
import SectionHeading from '../common/SectionHeading.jsx';

export default function MembershipTiers() {
  const reveal = useScrollAnimation();

  return (
    <section className={reveal.className} id="memberships" ref={reveal.ref}>
      <div className="section-shell">
        <SectionHeading
          title="One membership for all your fitness needs"
          description="Choose your access level and move between gyms, classes, sports, and home workouts."
        />
        <div className="membership-grid">
          {memberships.map((membership) => (
            <MembershipCard key={membership.id} membership={membership} />
          ))}
        </div>
      </div>
    </section>
  );
}
