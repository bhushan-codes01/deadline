export default function Button({ children, variant = "primary", className = "", ...props }) {
  const variants = {
    primary: "bg-[var(--color-accent)] text-[var(--color-accent-text)]",
    secondary: "border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)]"
  };

  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-colors duration-150 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
