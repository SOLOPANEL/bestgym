import { ArrowUpRight, HeartPulse } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function EcosystemCard({ item }) {
  return (
    <Link className="ecosystem-card glass-card" to={item.href}>
      <HeartPulse size={26} aria-hidden="true" />
      <h3>{item.name}</h3>
      <p>{item.description}</p>
      <span>
        Explore <ArrowUpRight size={16} aria-hidden="true" />
      </span>
    </Link>
  );
}
