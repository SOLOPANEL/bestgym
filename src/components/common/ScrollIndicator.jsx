import { ArrowDown } from 'lucide-react';

export default function ScrollIndicator() {
  return (
    <a className="scroll-indicator" href="#memberships" aria-label="Scroll to memberships">
      <ArrowDown size={22} aria-hidden="true" />
    </a>
  );
}
