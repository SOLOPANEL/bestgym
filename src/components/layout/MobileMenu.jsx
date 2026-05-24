import { Link } from 'react-router-dom';
import brand from '../../constants/brand.js';
import navLinks from '../../constants/navLinks.js';
import Button from '../common/Button.jsx';

export default function MobileMenu({ isOpen, onClose }) {
  return (
    <div className={`mobile-menu ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen}>
      <div className="mobile-menu-panel">
        <Link className="brand-mark" to="/" onClick={onClose}>
          {brand.name}
        </Link>
        {navLinks.map((link) => (
          <Link key={link.href} to={link.href} onClick={onClose}>
            {link.label}
          </Link>
        ))}
        <Button href="/contact" variant="primary" onClick={onClose}>
          {brand.appCta}
        </Button>
      </div>
    </div>
  );
}
