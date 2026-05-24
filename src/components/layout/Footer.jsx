import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import brand from '../../constants/brand.js';
import footerLinks, { seoLinks } from '../../constants/footerLinks.js';
import Button from '../common/Button.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Link className="brand-mark" to="/">
            {brand.name}
          </Link>
          <p>{brand.tagline}</p>
          <strong>{brand.hashtag}</strong>
          <div className="footer-apps">
            <Button href="/contact" variant="primary">
              App Store
            </Button>
            <Button href="/contact" variant="secondary">
              Play Store
            </Button>
          </div>
        </div>
        {footerLinks.map((column) => (
          <div className="footer-column" key={column.title}>
            <h3>{column.title}</h3>
            {column.links.map((link) => (
              <Link key={link.href + link.label} to={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        ))}
      </div>
      <div className="seo-links">
        {seoLinks.map((link) => (
          <span key={link}>{link}</span>
        ))}
      </div>
      <div className="footer-bottom">
        <span>Copyright 2026 {brand.name}. All rights reserved.</span>
        <div className="social-row">
          {brand.social.map((item) => {
            return (
              <a key={item.label} href={item.href} aria-label={item.label}>
                <ExternalLink size={18} aria-hidden="true" />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
