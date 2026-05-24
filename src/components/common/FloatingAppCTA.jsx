import { Smartphone } from 'lucide-react';
import brand from '../../constants/brand.js';

export default function FloatingAppCTA() {
  return (
    <aside className="floating-cta" aria-label="Download app">
      <div className="qr-shape" aria-hidden="true" />
      <span>{brand.appCta}</span>
      <Smartphone size={18} aria-hidden="true" />
    </aside>
  );
}
