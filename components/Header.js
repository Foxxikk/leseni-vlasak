"use client";

import Link from "next/link";
import { useState } from "react";
import { company } from "@/lib/config";

const nav = [
  { href: "/", label: "Domů" },
  { href: "/o-nas", label: "O nás" },
  { href: "/sluzby", label: "Služby" },
  { href: "/realizace", label: "Realizace" },
  { href: "/blog", label: "Blog" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-extrabold text-ink">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-white" aria-hidden="true">
            ◣
          </span>
          <span className="text-xl tracking-tight">{company.name}</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-gray-700 transition hover:text-brand"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a href={company.phoneHref} className="text-sm font-semibold text-ink hover:text-brand">
            {company.phone}
          </a>
          <Link
            href="/poptavka"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            Nezávazná poptávka
          </Link>
        </div>

        <button className="lg:hidden" onClick={() => setOpen((v) => !v)} aria-label="Menu">
          <span className="block h-0.5 w-6 bg-ink" />
          <span className="mt-1.5 block h-0.5 w-6 bg-ink" />
          <span className="mt-1.5 block h-0.5 w-6 bg-ink" />
        </button>
      </div>

      {open && (
        <div className="border-t border-black/5 bg-cream px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-gray-700"
              >
                {item.label}
              </Link>
            ))}
            <a href={company.phoneHref} className="text-sm font-semibold text-brand">
              Zavolat: {company.phone}
            </a>
            <Link
              href="/poptavka"
              onClick={() => setOpen(false)}
              className="rounded-full bg-brand px-4 py-2 text-center text-sm font-semibold text-white"
            >
              Nezávazná poptávka
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
