import { useRef } from 'react';
import { centerWorkouts } from '../../constants/workouts.js';
import useScrollAnimation from '../../hooks/useScrollAnimation.js';
import WorkoutCard from '../cards/WorkoutCard.jsx';
import CarouselArrow from '../common/CarouselArrow.jsx';
import SectionHeading from '../common/SectionHeading.jsx';

export default function AtCenterWorkouts() {
  const reveal = useScrollAnimation();
  const trackRef = useRef(null);
  const slide = (direction) => {
    trackRef.current?.scrollBy({ left: direction * 340, behavior: 'smooth' });
  };

  return (
    <section className={reveal.className} ref={reveal.ref}>
      <div className="section-shell">
        <div className="section-topline">
          <SectionHeading eyebrow="AT-CENTER" title="Trainer-led group classes" description="Book high-energy formats built for strength, skill, and momentum." />
          <div className="carousel-controls">
            <CarouselArrow direction="prev" label="Previous workouts" onClick={() => slide(-1)} />
            <CarouselArrow direction="next" label="Next workouts" onClick={() => slide(1)} />
          </div>
        </div>
        <div className="horizontal-track" ref={trackRef}>
          {centerWorkouts.map((workout) => (
            <WorkoutCard key={workout.name} workout={workout} />
          ))}
        </div>
      </div>
    </section>
  );
}
