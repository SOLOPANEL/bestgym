import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function CarouselArrow({ direction = 'next', onClick, label }) {
  const Icon = direction === 'prev' ? ChevronLeft : ChevronRight;

  return (
    <button className="icon-button" type="button" onClick={onClick} aria-label={label}>
      <Icon size={20} aria-hidden="true" />
    </button>
  );
}
