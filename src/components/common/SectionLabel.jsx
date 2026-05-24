export default function SectionLabel({ children, light = false }) {
  return <p className={light ? 'section-label section-label-dark' : 'section-label'}>{children}</p>;
}
