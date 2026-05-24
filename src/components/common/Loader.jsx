import brand from '../../constants/brand.js';

export default function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <div className="loader-mark">{brand.name}</div>
    </div>
  );
}
