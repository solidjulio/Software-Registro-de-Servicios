function stylesByVariant(variant) {
  const base =
    'inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-60';

  const variants = {
    primary: `${base} bg-ink-900 text-white hover:bg-ink-800 focus:ring-ink-100`,
    secondary: `${base} bg-sun-300 text-ink-900 ring-1 ring-sun-400 hover:bg-sun-200 focus:ring-sun-100`,
    ghost: `${base} bg-transparent text-ink-700 hover:bg-sun-50 focus:ring-sun-100`,
  };

  return variants[variant] || variants.primary;
}

function Button({ type = 'button', variant = 'primary', className = '', ...props }) {
  return <button type={type} className={`${stylesByVariant(variant)} ${className}`} {...props} />;
}

export default Button;
