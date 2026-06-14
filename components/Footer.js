import Link from "next/link";
import { company } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="bg-navy text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          <div>
            <div className="flex items-center gap-2 text-xl font-bold text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-white" aria-hidden="true">
                ◣
              </span>
              {company.name}
            </div>
            <p className="mt-4 max-w-xs text-2xl font-extrabold leading-snug text-white">
              Spolehlivé lešení snadno a rychle
            </p>
            <p className="mt-3 text-sm text-gray-400">{company.tagline}</p>
          </div>

          <div>
            <div className="font-semibold text-white">Web</div>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/o-nas" className="hover:text-brand">O nás</Link></li>
              <li><Link href="/sluzby" className="hover:text-brand">Služby</Link></li>
              <li><Link href="/realizace" className="hover:text-brand">Realizace</Link></li>
              <li><Link href="/blog" className="hover:text-brand">Blog</Link></li>
              <li><Link href="/kontakt" className="hover:text-brand">Kontakt</Link></li>
            </ul>
          </div>

          <div>
            <div className="font-semibold text-white">Kontakt</div>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href={company.phoneHref} className="hover:text-brand">{company.phone}</a></li>
              <li><a href={company.emailHref} className="hover:text-brand">{company.email}</a></li>
              <li>{company.hours}</li>
              <li>{company.region}</li>
              <li>IČO: {company.ico}</li>
            </ul>
          </div>

          <div>
            <div className="font-semibold text-white">Nezávazná poptávka</div>
            <p className="mt-4 text-sm text-gray-400">
              Napište nám a my se vám ozveme s cenovou nabídkou.
            </p>
            <Link
              href="/poptavka"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              Odeslat poptávku <span aria-hidden>→</span>
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-gray-400 sm:flex-row">
          <span>© {new Date().getFullYear()} {company.name}. Všechna práva vyhrazena.</span>
          <span>IČO: {company.ico} · DIČ: {company.dic}</span>
        </div>
      </div>
    </footer>
  );
}
