import { ArrowRight, Check } from 'lucide-react';
import Badge from '../common/Badge.jsx';
import Button from '../common/Button.jsx';

export default function MembershipCard({ membership }) {
  return (
    <article className="membership-card glass-card">
      <div className={`card-visual ${membership.imageClass}`} aria-hidden="true" />
      <div className="card-body">
        <Badge>{membership.badge}</Badge>
        <h3>{membership.name}</h3>
        <p>{membership.description}</p>
        <ul>
          {membership.features.map((feature) => (
            <li key={feature}>
              <Check size={16} aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>
        <div className="card-actions">
          <Button href="/fitness" variant="primary" icon={ArrowRight}>
            Try for Free
          </Button>
          <Button href="/fitness" variant="ghost">
            Learn More
          </Button>
        </div>
      </div>
    </article>
  );
}
