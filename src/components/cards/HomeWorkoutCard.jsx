import { Play } from 'lucide-react';
import Badge from '../common/Badge.jsx';
import Button from '../common/Button.jsx';

export default function HomeWorkoutCard({ workout }) {
  return (
    <article className="home-workout-card glass-card">
      <div className={`card-visual ${workout.imageClass}`} aria-hidden="true">
        {workout.live ? <Badge tone="yellow">Live</Badge> : null}
      </div>
      <div className="card-body compact">
        <span>{workout.tag}</span>
        <h3>{workout.name}</h3>
        <p>
          {workout.level} with {workout.trainer} - {workout.duration} min
        </p>
        <Button href="/fitness" variant="primary" icon={Play}>
          Join
        </Button>
      </div>
    </article>
  );
}
