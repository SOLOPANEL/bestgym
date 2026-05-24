import { ArrowRight } from 'lucide-react';
import useScrollAnimation from '../../hooks/useScrollAnimation.js';
import Button from '../common/Button.jsx';

export default function CareersAndFranchise() {
  const reveal = useScrollAnimation();

  return (
    <section className={reveal.className} ref={reveal.ref}>
      <div className="section-shell split-cards">
        <article className="glass-card feature-panel visual-careers">
          <h2>Careers at Brand Name</h2>
          <p>Build the next generation of fitness, sport, and wellbeing experiences.</p>
          <Button href="/careers" variant="primary" icon={ArrowRight}>
            Join our team
          </Button>
        </article>
        <article className="glass-card feature-panel visual-franchise">
          <h2>Franchise Opportunities</h2>
          <p>Partner with a premium fitness platform built for ambitious local operators.</p>
          <Button href="/franchise" variant="secondary" icon={ArrowRight}>
            Partner with us
          </Button>
        </article>
      </div>
    </section>
  );
}
