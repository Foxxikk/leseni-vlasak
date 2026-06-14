import Link from "next/link";
import Img from "@/components/Img";
import Eyebrow from "@/components/Eyebrow";
import Faq from "@/components/Faq";
import { company, images } from "@/lib/config";
import { posts } from "@/lib/posts";

const serviceList = [
  "Pronájem fasádního lešení",
  "Montáž a demontáž lešení",
  "Stavební a pojízdné lešení",
  "Doprava materiálu na stavbu",
];

const steps = [
  {
    t: "Poptávka a zaměření",
    d: "Ozvěte se nám – navrhneme vhodný typ lešení a připravíme cenovou nabídku.",
  },
  {
    t: "Montáž lešení",
    d: "Lešení dovezeme a bezpečně postavíme podle platných norem a vašeho harmonogramu.",
  },
  {
    t: "Demontáž a odvoz",
    d: "Po dokončení prací lešení složíme, odvezeme a uklidíme po sobě.",
  },
];

const reasons = [
  "Revidované a pojištěné lešení",
  "Proškolení a zkušení montéři",
  "Rychlá dostupnost v regionu",
  "Férové a transparentní ceny",
];

const testimonials = [
  { n: "Petr Novák", r: "Stavební firma", t: "Lešení dorazilo přesně na čas a montáž proběhla rychle. Spolupráci určitě doporučuji." },
  { n: "Jana Dvořáková", r: "Rekonstrukce RD", t: "Profesionální přístup od poptávky až po odvoz. Vše bez starostí a za rozumnou cenu." },
  { n: "Martin Kovář", r: "SVJ", t: "Potřebovali jsme lešení na celý bytový dům. Vše bezpečné a podle domluvy." },
  { n: "Lucie Horáková", r: "Zateplení fasády", t: "Skvělá komunikace a férové jednání. Lešení bylo stabilní a kvalitní." },
  { n: "Tomáš Beneš", r: "Stavebník", t: "Rychlá reakce na poptávku a perfektní servis. Příště se opět ozvu." },
  { n: "Eva Marešová", r: "Nátěr fasády", t: "Domluva i realizace na jedničku. Oceňuji dochvilnost a čistou práci." },
];

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="px-3 pt-3">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl">
          <Img
            src={images.hero}
            alt="Lešení na stavbě"
            priority
            sizes="100vw"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />
          <div className="relative px-6 py-20 sm:px-12 sm:py-28 lg:py-36">
            <div className="max-w-2xl text-white">
              <Eyebrow light>Pronájem &amp; montáž lešení</Eyebrow>
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                Spolehlivé lešení
                <br />
                pro váš projekt
              </h1>
              <p className="mt-5 max-w-lg text-gray-200">
                Pronájem, montáž a demontáž fasádního i stavebního lešení ve
                vašem regionu. Rychle, bezpečně a za férové ceny.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  href="/poptavka"
                  className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-white transition hover:bg-brand-dark"
                >
                  Nezávazná poptávka <span aria-hidden>→</span>
                </Link>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-brand" aria-hidden="true">★★★★★</span>
                  <span className="text-gray-100">{company.rating}/5 spokojenost</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* O NÁS + STATISTIKY */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow>Kdo jsme</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Profesionálové na lešení
            </h2>
            <p className="mt-4 max-w-md text-gray-600">
              {company.name} je rodinná firma s více než {company.yearsExperience}{" "}
              lety zkušeností. Postaráme se o lešení od poptávky přes montáž až po
              demontáž a odvoz – vy se můžete soustředit na svou práci.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div>
                <div className="text-4xl font-extrabold text-brand">1200+</div>
                <div className="mt-1 text-sm text-gray-500">Dokončených realizací</div>
              </div>
              <div>
                <div className="text-4xl font-extrabold text-brand">{company.yearsExperience}+</div>
                <div className="mt-1 text-sm text-gray-500">Let zkušeností v oboru</div>
              </div>
            </div>
            <Link
              href="/o-nas"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink transition hover:bg-ink hover:text-white"
            >
              Více o nás
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Img src={images.about1} alt="Montér lešení" sizes="(max-width: 1024px) 45vw, 23vw" className="h-72 w-full rounded-2xl object-cover" />
            <Img src={images.about2} alt="Tým na stavbě" sizes="(max-width: 1024px) 45vw, 23vw" className="mt-8 h-72 w-full rounded-2xl object-cover" />
          </div>
        </div>
      </section>

      {/* SLUŽBY – číslovaný seznam */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <Eyebrow>Naše služby</Eyebrow>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Řešení na míru vašemu projektu
              </h2>
              <div className="mt-8 divide-y divide-black/10 border-y border-black/10">
                {serviceList.map((s, i) => (
                  <div key={s} className="flex items-center gap-4 py-4">
                    <span className="text-sm font-bold text-brand">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-lg font-semibold text-ink">{s}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4 rounded-2xl bg-cream p-5">
                <div className="text-sm text-gray-600">
                  Potřebujete poradit? Zavolejte nám:
                </div>
                <a href={company.phoneHref} className="font-bold text-brand-dark">
                  {company.phone}
                </a>
              </div>
            </div>
            <div className="relative">
              <Img src={images.service} alt="Lešení na fasádě" sizes="(max-width: 1024px) 100vw, 50vw" className="h-96 w-full rounded-3xl object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* KROKY */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <Eyebrow>Jak to probíhá</Eyebrow>
        <h2 className="mt-4 max-w-2xl text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Spolupráce krok za krokem
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.t} className="rounded-3xl bg-white p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-lg font-bold text-white">
                {i + 1}
              </div>
              <h3 className="mt-5 text-xl font-bold text-ink">{s.t}</h3>
              <p className="mt-2 text-sm text-gray-600">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROČ MY */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <Eyebrow>Proč si vybrat nás</Eyebrow>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                V čem jsme výjimeční
              </h2>
              <p className="mt-4 max-w-md text-gray-600">
                Zakládáme si na bezpečnosti, kvalitě a dodržení termínů. Každou
                zakázku řešíme individuálně a férově.
              </p>
              <ul className="mt-8 space-y-4">
                {reasons.map((r) => (
                  <li key={r} className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-sm text-white">
                      ✓
                    </span>
                    <span className="font-medium text-ink">{r}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Img src={images.why} alt="Práce ve výškách" sizes="(max-width: 1024px) 100vw, 50vw" className="h-96 w-full rounded-3xl object-cover" />
          </div>
        </div>
      </section>

      {/* PÁS FOTEK */}
      <section className="mx-auto max-w-7xl px-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <Img src={images.band1} alt="Lešení 1" sizes="(max-width: 640px) 100vw, 50vw" className="h-56 w-full rounded-3xl object-cover sm:h-72" />
          <Img src={images.band2} alt="Lešení 2" sizes="(max-width: 640px) 100vw, 50vw" className="h-56 w-full rounded-3xl object-cover sm:h-72" />
        </div>
      </section>

      {/* REALIZACE */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow>Naše realizace</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Stavby, na které jsme hrdí
            </h2>
            <p className="mt-4 max-w-md text-gray-600">
              Od rodinných domů přes bytové domy až po novostavby – pro každý
              projekt volíme řešení na míru.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Fasádní lešení", "Bytové domy", "Novostavby", "Rekonstrukce"].map((tag) => (
                <span key={tag} className="rounded-full bg-white px-4 py-2 text-sm font-medium text-ink">
                  {tag}
                </span>
              ))}
            </div>
            <Link
              href="/realizace"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              Všechny realizace <span aria-hidden>→</span>
            </Link>
          </div>
          <Img src={images.project} alt="Realizace lešení" sizes="(max-width: 1024px) 100vw, 50vw" className="h-96 w-full rounded-3xl object-cover" />
        </div>
      </section>

      {/* REFERENCE */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="text-center">
            <Eyebrow>Reference</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Co říkají naši zákazníci
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.n} className="rounded-3xl border border-black/5 bg-cream p-6">
                <div className="text-brand" aria-label="Hodnocení 5 z 5 hvězd">★★★★★</div>
                <p className="mt-3 text-sm leading-relaxed text-gray-700">“{t.t}”</p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand/15 font-bold text-brand">
                    {t.n.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-ink">{t.n}</div>
                    <div className="text-xs text-gray-500">{t.r}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Časté dotazy</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Co potřebujete vědět
            </h2>
            <p className="mt-4 max-w-md text-gray-600">
              Nenašli jste odpověď? Ozvěte se nám telefonicky nebo pošlete
              nezávaznou poptávku.
            </p>
            <a
              href={company.phoneHref}
              className="mt-6 inline-flex items-center gap-2 font-bold text-brand-dark"
            >
              {company.phone}
            </a>
          </div>
          <Faq />
        </div>
      </section>

      {/* BLOG */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Blog</Eyebrow>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Rady a tipy ze světa lešení
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink transition hover:bg-ink hover:text-white"
            >
              Všechny články
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {posts.slice(0, 2).map((p, i) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group overflow-hidden rounded-3xl border border-black/5 bg-cream"
              >
                <Img
                  src={i === 0 ? images.blog1 : images.blog2}
                  alt={p.title}
                  className="h-52 w-full object-cover"
                />
                <div className="p-6">
                  <div className="text-xs text-gray-500">
                    {new Date(p.date).toLocaleDateString("cs-CZ")}
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-ink group-hover:text-brand">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600">{p.perex}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA PRUH */}
      <section className="px-3 pb-3">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-4 rounded-3xl bg-brand px-6 py-8 text-center text-white">
          <span className="text-xl font-bold">Potřebujete lešení? Zavolejte nám:</span>
          <a href={company.phoneHref} className="text-2xl font-extrabold underline-offset-4 hover:underline">
            {company.phone}
          </a>
        </div>
      </section>
    </div>
  );
}
