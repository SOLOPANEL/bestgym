import { Link } from 'react-router-dom';

export default function Button({ children, href, variant = 'primary', icon: Icon, className = '', ...props }) {
  const classNames = `btn btn-${variant} ${className}`.trim();
  const content = (
    <>
      {children}
      {Icon ? <Icon size={18} aria-hidden="true" /> : null}
    </>
  );

  if (href) {
    return (
      <Link className={classNames} to={href} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classNames} type="button" {...props}>
      {content}
    </button>
  );
}
