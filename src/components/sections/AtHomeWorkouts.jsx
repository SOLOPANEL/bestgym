import { homeWorkouts } from '../../constants/workouts.js';
import useScrollAnimation from '../../hooks/useScrollAnimation.js';
import HomeWorkoutCard from '../cards/HomeWorkoutCard.jsx';
import SectionHeading from '../common/SectionHeading.jsx';

export default function AtHomeWorkouts() {
  const reveal = useScrollAnimation();

  return (
    <section className={reveal.className} ref={reveal.ref}>
      <div className="section-shell">
        <SectionHeading
          eyebrow="AT-HOME"
          title="Unlimited home workouts with calorie tracking"
          description="Go live or train on demand with guided sessions that fit between real life."
        />
        <div className="home-workout-grid">
          {homeWorkouts.map((workout) => (
            <HomeWorkoutCard key={workout.name} workout={workout} />
          ))}
        </div>
      </div>
    </section>
  );
}
