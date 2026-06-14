import PageHeader from "@/components/PageHeader";
import { company } from "@/lib/config";

export const metadata = { title: "O nás" };

export default function ONas() {
  return (
    <>
      <PageHeader title="O nás" subtitle={`Spolehlivý partner pro lešení – ${company.region}.`} />
      <section className="mx-auto max-w-3xl px-4 py-12">
        <p className="text-lg text-gray-700">
          {company.name} je rodinná firma s více než {company.yearsExperience} lety
          zkušeností s pronájmem a montáží lešení. Specializujeme se na fasádní a
          stavební lešení pro rekonstrukce, zateplení i novostavby.
        </p>
        <p className="mt-4 text-gray-700">
          Veškeré lešení je pravidelně revidované a pojištěné. Montáž provádějí
          proškolení pracovníci v souladu s platnými bezpečnostními předpisy.
          Zakládáme si na rychlém jednání, dodržení termínů a férových cenách.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { n: `${company.yearsExperience}+`, l: "let zkušeností" },
            { n: "100 %", l: "revidované lešení" },
            { n: "24 h", l: "reakce na poptávku" },
          ].map((s) => (
            <div key={s.l} className="rounded-xl border border-gray-200 p-6 text-center">
              <div className="text-3xl font-extrabold text-brand-dark">{s.n}</div>
              <div className="mt-1 text-sm text-gray-600">{s.l}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
