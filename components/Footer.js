import Link from "next/link";
import { company } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="px-3 pb-3">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-navy text-gray-300">
        <div className="grid gap-8 p-8 sm:grid-cols-3 md:p-12">
          <div>
            <div className="flex items-center gap-2 text-lg font-bold text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-navy">
                ◣
              </span>
              {company.name}
            </div>
            <p className="mt-3 text-sm text-gray-400">{company.tagline}</p>
            <p className="mt-2 text-sm text-gray-400">Působnost: {company.region}</p>
          </div>
          <div>
            <div className="font-semibold text-white">Kontakt</div>
            <ul className="mt-3 space-y-1.5 text-sm">
              <li>
                <a href={company.phoneHref} className="hover:text-brand">
                  {company.phone}
                </a>
              </li>
              <li>
                <a href={company.emailHref} className="hover:text-brand">
                  {company.email}
                </a>
              </li>
              <li>{company.hours}</li>
              <li>
                IČO: {company.ico} · DIČ: {company.dic}
              </li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-white">Rychlé odkazy</div>
            <ul className="mt-3 space-y-1.5 text-sm">
              <li><Link href="/sluzby" className="hover:text-brand">Služby</Link></li>
              <li><Link href="/kalkulacka" className="hover:text-brand">Kalkulačka ceny</Link></li>
              <li><Link href="/poptavka" className="hover:text-brand">Poptávka</Link></li>
              <li><Link href="/realizace" className="hover:text-brand">Realizace</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-4 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} {company.name}. Všechna práva vyhrazena.
        </div>
      </div>
    </footer>
  );
}
