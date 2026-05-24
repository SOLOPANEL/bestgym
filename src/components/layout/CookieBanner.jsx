import { useState } from 'react';
import Button from '../common/Button.jsx';

export default function CookieBanner() {
  const [visible, setVisible] = useState(() => localStorage.getItem('brand-cookie-ok') !== 'true');

  if (!visible) {
    return null;
  }

  return (
    <div className="cookie-banner">
      <p>We use cookies to improve booking, analytics, and app download experiences.</p>
      <Button
        variant="primary"
        onClick={() => {
          localStorage.setItem('brand-cookie-ok', 'true');
          setVisible(false);
        }}
      >
        Accept
      </Button>
    </div>
  );
}
