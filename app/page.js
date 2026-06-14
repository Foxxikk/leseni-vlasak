import Link from "next/link";
import Img from "@/components/Img";
import SpinBadge from "@/components/SpinBadge";
import { company, images } from "@/lib/config";

const stats = [
  { n: "1200+", t: "Realizací", d: "Spolehlivě postavené lešení na stovkách staveb." },
  { n: "80 000+", t: "m² lešení", d: "Dostatek materiálu i pro velké zakázky." },
  { n: `${company.yearsExperience}+`, t: "Let zkušeností", d: "Roky praxe v oboru a spokojení zákazníci." },
  { n: "24 h", t: "Reakce", d: "Na poptávku se ozveme nejpozději do 24 hodin." },
];

const services = [
  {
    no: "01",
    title: "Pronájem lešení",
    tag: "Fasádní i stavební",
    desc: "Modulové fasádní a stavební lešení k pronájmu na míru vašemu projektu. Vždy revidované a kompletní.",
    img: images.service1,
  },
  {
    no: "02",
    title: "Montáž a demontáž",
    tag: "Rychle a bezpečně",
    desc: "Postavíme i složíme lešení podle platných norem. O nic se nestaráte, vše zajistíme my.",
    img: images.service2,
  },
  {
    no: "03",
    title: "Doprava a poradenství",
    tag: "Servis od A do Z",
    desc: "Dovezeme a odvezeme lešení přímo na stavbu a poradíme s vhodným řešením i rozsahem.",
    img: images.service3,
  },
];

export default function Home() {
  return (
    <div className="space-y-3 px-3 pb-3">
      {/* HERO */}
      <section className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200">
        <div className="grid items-stretch gap-6 p-6 md:grid-cols-2 md:p-10">
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-navy sm:text-5xl lg:text-6xl">
              Moderní lešení
              <br />
              pro váš projekt
            </h1>
            <p className="mt-5 max-w-md text-gray-600">
              Spojujeme spolehlivost, bezpečnost a rychlost. Pronájem, montáž a
              demontáž lešení ve vašem regionu – za férové ceny.
            </p>
            <div className="mt-7">
              <Link
                href="/poptavka"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-navy transition hover:bg-brand-dark"
              >
                Nezávazná poptávka <span aria-hidden>→</span>
              </Link>
            </div>

            {/* Testimonial karta */}
            <div className="mt-auto pt-8">
              <div className="inline-block rounded-2xl bg-navy p-5 text-white">
                <div className="text-sm text-gray-300">Hodnocení zákazníků</div>
                <div className="mt-3 flex items-center gap-3">
                  <div className="text-2xl font-extrabold">{company.rating || "4.9"}/5</div>
                  <span className="text-brand">★★★★★</span>
                </div>
                <div className="mt-1 text-xs text-gray-400">Spokojení zákazníci v regionu</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative h-72 overflow-hidden rounded-2xl sm:h-96 md:h-full">
              <Img
                src={images.hero}
                alt="Montáž lešení na stavbě"
                className="h-full w-full object-cover"
              />
              {/* Lokalita */}
              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-navy shadow backdrop-blur">
                <span className="text-brand-dark">◉</span> {company.region}
              </div>
              {/* Rotující odznak */}
              <div className="absolute -bottom-4 -left-4 hidden sm:block">
                <SpinBadge />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* O NÁS + STATISTIKY */}
      <section className="mx-auto max-w-7xl rounded-3xl bg-white p-6 md:p-12">
        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
          <div>
            <div className="text-sm font-semibold uppercase tracking-wide text-brand-dark">
              O nás
            </div>
            <p className="mt-4 text-sm text-gray-500">
              Spolehlivý partner pro pronájem a montáž lešení.
            </p>
          </div>
          <h2 className="text-2xl font-bold leading-snug text-navy sm:text-3xl">
            Stavíme lešení s důrazem na bezpečnost, kvalitu a dodržení termínů –
            ať jde o rodinný dům nebo bytový komplex.
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-2xl">
            <Img
              src={images.about}
              alt="Lešení na budově"
              className="h-72 w-full object-cover md:h-full"
            />
            <div className="absolute bottom-4 left-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand text-center text-xs font-bold text-navy">
              Realizace
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div key={s.t} className="rounded-2xl bg-slate-50 p-5">
                <div className="text-3xl font-extrabold text-navy">{s.n}</div>
                <div className="mt-1 font-semibold text-navy">{s.t}</div>
                <p className="mt-2 text-xs text-gray-500">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO / EXPLORE */}
      <section className="mx-auto max-w-7xl overflow-hidden rounded-3xl">
        <div className="relative h-64 sm:h-80">
          <Img
            src={images.video}
            alt="Náš tým na stavbě"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-2xl text-navy shadow-lg">
              ▶
            </span>
          </div>
          <div className="absolute bottom-4 right-4">
            <Link
              href="/realizace"
              className="rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-navy backdrop-blur hover:bg-white"
            >
              Prohlédnout realizace →
            </Link>
          </div>
        </div>
      </section>

      {/* SLUŽBY – tmavá sekce */}
      <section className="mx-auto max-w-7xl rounded-3xl bg-navy p-6 text-white md:p-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <div className="text-sm font-semibold uppercase tracking-wide text-brand">
              Naše služby
            </div>
            <p className="mt-4 text-gray-300">
              Poskytujeme kompletní servis okolo lešení – od poradenství přes
              pronájem a montáž až po demontáž a odvoz materiálu.
            </p>
          </div>
          <Link
            href="/sluzby"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-navy hover:bg-brand-dark"
          >
            Více služeb <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="mt-10 divide-y divide-white/10">
          {services.map((s) => (
            <div
              key={s.no}
              className="grid items-center gap-6 py-8 md:grid-cols-[1fr_280px]"
            >
              <div>
                <div className="text-sm text-gray-500">{s.no}</div>
                <h3 className="mt-2 text-2xl font-bold sm:text-3xl">{s.title}</h3>
                <p className="mt-3 max-w-lg text-sm text-gray-400">{s.desc}</p>
                <div className="mt-4 text-sm font-medium text-brand">{s.tag}</div>
              </div>
              <div className="relative overflow-hidden rounded-2xl">
                <Img
                  src={s.img}
                  alt={s.title}
                  className="h-44 w-full object-cover"
                />
                <Link
                  href="/sluzby"
                  className="absolute right-3 top-3 flex h-12 w-12 items-center justify-center rounded-full bg-brand text-center text-[10px] font-bold leading-tight text-navy"
                >
                  Více
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl rounded-3xl bg-white p-8 text-center md:p-14">
        <h2 className="text-3xl font-bold text-navy">Potřebujete lešení?</h2>
        <p className="mx-auto mt-3 max-w-xl text-gray-600">
          Pošlete nezávaznou poptávku nebo si spočítejte orientační cenu. Ozveme
          se vám obratem.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/poptavka"
            className="rounded-full bg-brand px-7 py-3.5 font-semibold text-navy hover:bg-brand-dark"
          >
            Odeslat poptávku
          </Link>
          <Link
            href="/kalkulacka"
            className="rounded-full border border-gray-300 px-7 py-3.5 font-semibold text-navy hover:bg-slate-50"
          >
            Spočítat cenu
          </Link>
        </div>
      </section>
    </div>
  );
}
