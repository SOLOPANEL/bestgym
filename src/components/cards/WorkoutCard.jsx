import { ArrowRight } from 'lucide-react';
import Button from '../common/Button.jsx';

export default function WorkoutCard({ workout }) {
  return (
    <article className="workout-card glass-card">
      <div className={`card-visual ${workout.imageClass}`} aria-hidden="true" />
      <div className="card-body compact">
        <span>{workout.category}</span>
        <h3>{workout.name}</h3>
        <p>{workout.intensity} intensity trainer-led format.</p>
        <Button href="/fitness" variant="ghost" icon={ArrowRight}>
          Explore
        </Button>
      </div>
    </article>
  );
}
