import { ArrowRight, CheckCircle } from 'lucide-react';
import { sports, sportsHighlights } from '../../constants/sports.js';
import useScrollAnimation from '../../hooks/useScrollAnimation.js';
import SportCard from '../cards/SportCard.jsx';
import Button from '../common/Button.jsx';

export default function SportsSection() {
  const reveal = useScrollAnimation();

  return (
    <section className={`sports-section ${reveal.className}`} ref={reveal.ref}>
      <div className="section-shell sports-layout">
        <div>
          <p className="section-label">SPORTS</p>
          <h2>Play more. Book faster. Find your crew.</h2>
          <p>Multi-sport access with coaching, premium courts, and partner matching built into every booking.</p>
          <div className="highlight-list">
            {sportsHighlights.map((highlight) => (
              <span key={highlight}>
                <CheckCircle size={17} aria-hidden="true" />
                {highlight}
              </span>
            ))}
          </div>
          <Button href="/sports" variant="primary" icon={ArrowRight}>
            Try for Free
          </Button>
        </div>
        <div className="sport-grid">
          {sports.map((sport) => (
            <SportCard key={sport.name} sport={sport} />
          ))}
        </div>
      </div>
    </section>
  );
}
