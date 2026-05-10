export default function SectionHeader({ eyebrow, title }) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <span className="text-sm font-semibold uppercase tracking-widest text-primary">{eyebrow}</span>
      <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">{title}</h2>
      <div className="mx-auto mt-4 h-1 w-16 rounded-full" style={{ background: "var(--gradient-primary)" }} />
    </div>
  );
}
