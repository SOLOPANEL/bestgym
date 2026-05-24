import { X } from 'lucide-react';
import brand from '../../constants/brand.js';

export default function LocationPopup({ isOpen, onClose }) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div className="modal-panel" role="dialog" aria-modal="true" aria-label="Choose city" onClick={(event) => event.stopPropagation()}>
        <button className="icon-button modal-close" type="button" onClick={onClose} aria-label="Close city selector">
          <X size={18} aria-hidden="true" />
        </button>
        <h2>Choose your city</h2>
        <p>Find centers, sports courts, and classes near you.</p>
        <div className="city-grid">
          {brand.cities.map((city) => (
            <button key={city} type="button" onClick={onClose}>
              {city}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
