import { motion } from 'motion/react';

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

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  ...props
}) {
  return (
    <motion.button
      type={type}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex cursor-pointer select-none items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${SIZES[size]} ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
