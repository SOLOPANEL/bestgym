import useIntersectionObserver from './useIntersectionObserver.js';

export default function useScrollAnimation(options) {
  const { ref, isIntersecting } = useIntersectionObserver(options);

  return {
    ref,
    className: isIntersecting ? 'reveal is-visible' : 'reveal',
    isVisible: isIntersecting,
  };
}
