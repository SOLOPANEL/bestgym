import { Apple, Play } from 'lucide-react';
import brand from '../../constants/brand.js';
import useScrollAnimation from '../../hooks/useScrollAnimation.js';
import Button from '../common/Button.jsx';

export default function AppDownload() {
  const reveal = useScrollAnimation();

  return (
    <section className={reveal.className} ref={reveal.ref}>
      <div className="section-shell app-download">
        <div>
          <p className="section-label">APP</p>
          <h2>Download the most loved fitness app</h2>
          <p>Start your fitness journey. Join the {brand.name} family.</p>
          <div className="app-buttons">
            <Button href="/contact" variant="secondary" icon={Apple}>
              App Store
            </Button>
            <Button href="/contact" variant="secondary" icon={Play}>
              Play Store
            </Button>
          </div>
        </div>
        <div className="phone-mockup" aria-hidden="true">
          <div className="phone-screen">
            <span>Today</span>
            <strong>872 kcal</strong>
            <div />
            <div />
            <div />
          </div>
          <div className="qr-shape large" />
        </div>
      </div>
    </section>
  );
}
