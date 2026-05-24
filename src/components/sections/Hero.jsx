import { ArrowRight, Play } from 'lucide-react';
import brand from '../../constants/brand.js';
import Button from '../common/Button.jsx';
import ScrollIndicator from '../common/ScrollIndicator.jsx';

export default function Hero() {
  return (
    <section className="hero-section" id="hero">
      <div className="hero-video" aria-hidden="true">
        <div className="hero-athlete-shape" />
      </div>
      <div className="hero-overlay" aria-hidden="true" />
      <div className="ribbon ribbon-one" aria-hidden="true" />
      <div className="ribbon ribbon-two" aria-hidden="true" />
      <div className="hero-content">
        <p>{brand.hashtag}</p>
        <h1>
          WE ARE <span>{brand.name}</span>
        </h1>
        <strong>{brand.tagline}</strong>
        <div className="hero-actions">
          <Button href="/fitness" variant="primary" icon={ArrowRight}>
            {brand.primaryCta}
          </Button>
          <Button href="/sports" variant="secondary" icon={Play}>
            {brand.secondaryCta}
          </Button>
        </div>
      </div>
      <ScrollIndicator />
    </section>
  );
}
