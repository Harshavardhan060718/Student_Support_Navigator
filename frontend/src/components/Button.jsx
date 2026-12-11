const VARIANTS = {
  primary:
    "bg-forest text-ivory hover:bg-forest-dark disabled:bg-ink/15 disabled:text-ink/45",
  secondary:
    "border border-ink/15 bg-white text-ink hover:bg-ivory disabled:text-ink/35 disabled:hover:bg-white",
  ghost: "text-forest hover:bg-forest/10 disabled:text-ink/35 disabled:hover:bg-transparent",
};

const SIZES = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2 text-sm",
  lg: "px-5 py-3 text-sm",
};

function Button({ variant = "primary", size = "md", icon: Icon, className = "", children, ...props }) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors disabled:cursor-not-allowed ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {Icon && <Icon aria-hidden="true" className="h-4 w-4" />}
      {children}
    </button>
  );
}

export default Button;
