import { Link } from 'react-router-dom';

const VARIANTS = {
  primary: 'bg-navy-800 text-white hover:bg-navy-900 shadow-sm',
  secondary: 'bg-white text-navy-900 border border-slate-300 hover:border-navy-300 hover:bg-navy-50',
  gold: 'bg-gold-500 text-navy-950 hover:bg-gold-400 shadow-sm',
  ghost: 'text-white border border-white/30 hover:bg-white/10',
};

const SIZES = {
  sm: 'h-10 px-5 text-sm',
  md: 'h-12 px-6 text-sm',
  lg: 'h-14 px-8 text-base',
};

// Looks like <Button> but is a real link.
// Pass `to` for a page inside the site, or `href` for tel:, mailto:, wa.me and other outside links.
export default function LinkButton({ to, href, variant = 'primary', size = 'md', className = '', children, ...props }) {
  const classes = `inline-flex select-none items-center justify-center gap-2 rounded-full text-center font-semibold transition-colors duration-200 ${SIZES[size]} ${VARIANTS[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  const external = href?.startsWith('http');
  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...props}
    >
      {children}
    </a>
  );
}
