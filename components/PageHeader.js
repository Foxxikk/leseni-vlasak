export default function PageHeader({ title, subtitle }) {
  return (
    <section className="px-3 pt-3">
      <div className="mx-auto max-w-7xl rounded-3xl bg-navy px-6 py-12 text-white md:px-12 md:py-16">
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-gray-300">{subtitle}</p>}
      </div>
    </section>
  );
}
