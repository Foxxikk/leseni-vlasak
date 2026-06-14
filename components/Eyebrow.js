export default function Eyebrow({ children, light = false }) {
  return (
    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]">
      <span className="h-1.5 w-1.5 rounded-full bg-brand" />
      <span className={light ? "text-gray-200" : "text-brand-dark"}>{children}</span>
    </div>
  );
}
