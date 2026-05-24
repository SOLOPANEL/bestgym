import { ArrowRight } from 'lucide-react';
import Button from '../common/Button.jsx';

export default function StoreCategoryCard({ category }) {
  return (
    <article className={`store-card store-${category.accent}`}>
      <div className={`store-visual ${category.imageClass}`} aria-hidden="true" />
      <div>
        <h3>{category.name}</h3>
        <p>{category.description}</p>
        <Button href="/store" variant="dark" icon={ArrowRight}>
          Shop Now
        </Button>
      </div>
    </article>
  );
}
