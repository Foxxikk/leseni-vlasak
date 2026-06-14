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
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl bg-white/90 px-5 py-3 shadow-sm ring-1 ring-black/5 backdrop-blur">
        <Link href="/" className="flex items-center gap-2 font-extrabold text-navy">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-brand">
            ◣
          </span>
          <span className="text-lg tracking-tight">{company.name}</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-gray-700 transition hover:text-brand-dark"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={company.phoneHref}
            className="text-sm font-semibold text-navy hover:text-brand-dark"
          >
            {company.phone}
          </a>
          <Link
            href="/poptavka"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-navy transition hover:bg-brand-dark"
          >
            Poptávka <span aria-hidden>→</span>
          </Link>
        </div>

        <button
          className="lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          <span className="block h-0.5 w-6 bg-navy" />
          <span className="mt-1.5 block h-0.5 w-6 bg-navy" />
          <span className="mt-1.5 block h-0.5 w-6 bg-navy" />
        </button>
      </div>

      {open && (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl bg-white px-5 py-4 shadow-md ring-1 ring-black/5 lg:hidden">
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
            <a href={company.phoneHref} className="text-sm font-semibold text-brand-dark">
              Zavolat: {company.phone}
            </a>
            <Link
              href="/poptavka"
              onClick={() => setOpen(false)}
              className="rounded-full bg-brand px-4 py-2 text-center text-sm font-semibold text-navy"
            >
              Nezávazná poptávka
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
