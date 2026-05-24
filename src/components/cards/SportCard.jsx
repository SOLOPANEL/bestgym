import { Dumbbell } from 'lucide-react';

export default function SportCard({ sport }) {
  return (
    <article className="sport-card glass-card">
      <div className="sport-icon">
        <Dumbbell size={22} aria-hidden="true" />
      </div>
      <h3>{sport.name}</h3>
      <p>{sport.description}</p>
    </article>
  );
}
