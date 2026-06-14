import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Realizace" };

// Doplň skutečné fotky do /public a uprav seznam níže.
const projects = [
  { title: "Zateplení rodinného domu", place: "Kladno", area: "180 m²" },
  { title: "Oprava fasády bytového domu", place: "Beroun", area: "420 m²" },
  { title: "Novostavba RD", place: "Slaný", area: "150 m²" },
  { title: "Nátěr fasády", place: "Rakovník", area: "95 m²" },
  { title: "Rekonstrukce střechy", place: "Kralupy n. Vlt.", area: "210 m²" },
  { title: "Bytový dům – zateplení", place: "Mělník", area: "360 m²" },
];

export default function Realizace() {
  return (
    <>
      <PageHeader
        title="Realizace"
        subtitle="Ukázky našich montáží lešení. Pro každou zakázku volíme řešení na míru."
      />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <figure
              key={i}
              className="overflow-hidden rounded-xl border border-gray-200"
            >
              <div className="flex h-48 items-center justify-center bg-gradient-to-br from-brand to-brand-dark text-white">
                <span className="text-sm font-semibold opacity-80">
                  Fotka realizace
                </span>
              </div>
              <figcaption className="p-4">
                <div className="font-semibold">{p.title}</div>
                <div className="mt-1 text-sm text-gray-600">
                  {p.place} · {p.area}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-8 text-sm text-gray-500">
          Tip: fotky nahraj do složky <code>/public</code> a v tomto souboru je
          zobraz pomocí komponenty <code>next/image</code>.
        </p>
      </section>
    </>
  );
}
