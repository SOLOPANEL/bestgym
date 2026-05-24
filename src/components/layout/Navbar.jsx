import { MapPin, Menu, ShoppingCart, UserCircle, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import brand from '../../constants/brand.js';
import navLinks from '../../constants/navLinks.js';
import Button from '../common/Button.jsx';
import MobileMenu from './MobileMenu.jsx';
import LocationPopup from './LocationPopup.jsx';
import useMobileMenu from '../../hooks/useMobileMenu.js';
import { useState } from 'react';

export default function Navbar() {
  const menu = useMobileMenu();
  const [locationOpen, setLocationOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <Link className="brand-mark" to="/">
          {brand.name}
        </Link>
        <div className="nav-links">
          {navLinks.slice(0, 3).map((link) => (
            <NavLink key={link.href} to={link.href}>
              {link.label}
            </NavLink>
          ))}
        </div>
        <div className="nav-actions">
          <button className="location-button" type="button" onClick={() => setLocationOpen(true)}>
            <MapPin size={17} aria-hidden="true" />
            {brand.city}
          </button>
          <Button href="/contact" variant="primary">
            {brand.appCta}
          </Button>
          <Link className="icon-button" to="/store" aria-label="Cart">
            <ShoppingCart size={19} aria-hidden="true" />
          </Link>
          <Link className="icon-button" to="/contact" aria-label="Profile">
            <UserCircle size={20} aria-hidden="true" />
          </Link>
        </div>
        <button className="mobile-toggle" type="button" onClick={menu.toggle} aria-label="Open menu">
          {menu.isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </nav>
      <MobileMenu isOpen={menu.isOpen} onClose={menu.close} />
      <LocationPopup isOpen={locationOpen} onClose={() => setLocationOpen(false)} />
    </header>
  );
}
