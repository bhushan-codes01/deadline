export default function Card({ children, className = "" }) {
  return (
    <section className={`rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)] ${className}`}>
      {children}
    </section>
  );
}
