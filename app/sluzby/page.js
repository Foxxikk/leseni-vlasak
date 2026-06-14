import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Služby" };

const services = [
  {
    title: "Pronájem fasádního lešení",
    desc: "Modulové fasádní lešení pro zateplení, nátěry a opravy fasád rodinných i bytových domů. Krátkodobý i dlouhodobý pronájem.",
  },
  {
    title: "Stavební lešení",
    desc: "Lešení pro novostavby, rekonstrukce a stavební práce. Stabilní, revidované a v souladu s bezpečnostními normami.",
  },
  {
    title: "Montáž a demontáž",
    desc: "Kompletní montáž a demontáž provedou naši zkušení pracovníci. Postaráme se o vše od dovozu po úklid.",
  },
  {
    title: "Doprava",
    desc: "Dovoz a odvoz lešení přímo na stavbu v rámci regionu. Cenu dopravy zahrneme do nabídky.",
  },
  {
    title: "Poradenství zdarma",
    desc: "Pomůžeme určit potřebný rozsah a typ lešení i délku pronájmu. Konzultace je vždy nezávazná.",
  },
];

export default function Sluzby() {
  return (
    <>
      <PageHeader
        title="Služby"
        subtitle="Kompletní servis okolo lešení – od poradenství přes pronájem a montáž až po demontáž a odvoz."
      />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <div key={s.title} className="rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-semibold">{s.title}</h2>
              <p className="mt-2 text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 rounded-xl bg-gray-50 p-8 text-center">
          <h2 className="text-2xl font-bold">Nevíte, co přesně potřebujete?</h2>
          <p className="mt-2 text-gray-600">
            Rádi poradíme. Pošlete poptávku nebo si spočítejte orientační cenu.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/poptavka"
              className="rounded-md bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark"
            >
              Nezávazná poptávka
            </Link>
            <Link
              href="/kalkulacka"
              className="rounded-md border border-gray-300 px-6 py-3 font-semibold hover:bg-white"
            >
              Spočítat cenu
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
