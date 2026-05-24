export default function scrollTo(target) {
  const node = typeof target === 'string' ? document.querySelector(target) : target;

  if (node) {
    node.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
