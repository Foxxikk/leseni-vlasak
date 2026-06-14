import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { company } from "@/lib/config";

export const metadata = { title: "Kontakt" };

export default function Kontakt() {
  return (
    <>
      <PageHeader title="Kontakt" subtitle="Ozvěte se nám – rádi vám poradíme a připravíme nabídku." />
      <section className="mx-auto max-w-3xl px-4 py-12">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-gray-200 p-6">
            <div className="text-sm text-gray-500">Telefon</div>
            <a href={company.phoneHref} className="text-xl font-bold text-brand-dark">
              {company.phone}
            </a>
            <div className="mt-4 text-sm text-gray-500">E-mail</div>
            <a href={company.emailHref} className="font-semibold">
              {company.email}
            </a>
            <div className="mt-4 text-sm text-gray-500">Provozní doba</div>
            <div className="font-semibold">{company.hours}</div>
          </div>
          <div className="rounded-xl border border-gray-200 p-6">
            <div className="text-sm text-gray-500">Působnost</div>
            <div className="font-semibold">{company.region}</div>
            <div className="mt-4 text-sm text-gray-500">Fakturační údaje</div>
            <div className="font-semibold">IČO: {company.ico}</div>
            <div className="font-semibold">DIČ: {company.dic}</div>
          </div>
        </div>

        <div className="mt-8 rounded-xl bg-gray-50 p-8 text-center">
          <h2 className="text-2xl font-bold">Raději napíšete?</h2>
          <p className="mt-2 text-gray-600">Pošlete nezávaznou poptávku online.</p>
          <Link
            href="/poptavka"
            className="mt-5 inline-block rounded-md bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark"
          >
            Odeslat poptávku
          </Link>
        </div>
      </section>
    </>
  );
}
