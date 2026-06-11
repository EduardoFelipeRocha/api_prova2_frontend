export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const variants = {
    primary: 'bg-ocean text-white hover:bg-teal-800',
    secondary: 'border border-line bg-white text-ink hover:bg-slate-50',
    danger: 'bg-berry text-white hover:bg-pink-800',
    ghost: 'text-slate-600 hover:bg-slate-100'
  };

  return (
    <button
      className={`focus-ring inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
