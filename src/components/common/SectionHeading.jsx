export default function SectionHeading({ eyebrow, title, description, align = 'left', light = false }) {
  return (
    <div className={`section-heading align-${align} ${light ? 'is-light' : ''}`}>
      {eyebrow ? <p className="section-label">{eyebrow}</p> : null}
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}
