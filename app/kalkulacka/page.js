"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { pricing } from "@/lib/config";

function formatCZK(n) {
  return new Intl.NumberFormat("cs-CZ", {
    style: "currency",
    currency: "CZK",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function Kalkulacka() {
  const router = useRouter();
  const [area, setArea] = useState(100);
  const [days, setDays] = useState(14);
  const [assembly, setAssembly] = useState(true);
  const [transport, setTransport] = useState(true);

  const estimate = useMemo(() => {
    const a = Number(area) || 0;
    const d = Number(days) || 0;
    let total = a * pricing.pricePerM2PerDay * d;
    if (assembly) total += a * pricing.assemblyPerM2;
    if (transport) total += pricing.transportFlat;
    total = Math.max(total, pricing.minPrice);
    const low = Math.round((total * (1 - pricing.rangeSpread)) / 100) * 100;
    const high = Math.round((total * (1 + pricing.rangeSpread)) / 100) * 100;
    return { low, high };
  }, [area, days, assembly, transport]);

  function sendAsInquiry() {
    const params = new URLSearchParams({
      area: String(area),
      days: String(days),
      assembly: assembly ? "1" : "0",
      transport: transport ? "1" : "0",
    });
    router.push(`/poptavka?${params.toString()}`);
  }

  return (
    <>
      <PageHeader
        title="Kalkulačka ceny"
        subtitle="Spočítejte si orientační cenu pronájmu a montáže lešení. Výpočet je nezávazný odhad."
      />
      <section className="mx-auto max-w-3xl px-4 py-12">
        <div className="grid gap-6 rounded-xl border border-gray-200 p-6 md:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium">Plocha fasády (m²)</span>
            <input
              type="number"
              min="0"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium">Délka pronájmu (dní)</span>
            <input
              type="number"
              min="0"
              value={days}
              onChange={(e) => setDays(e.target.value)}
              className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2"
            />
          </label>
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={assembly}
              onChange={(e) => setAssembly(e.target.checked)}
              className="h-4 w-4"
            />
            <span className="text-sm font-medium">Montáž a demontáž</span>
          </label>
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={transport}
              onChange={(e) => setTransport(e.target.checked)}
              className="h-4 w-4"
            />
            <span className="text-sm font-medium">Doprava</span>
          </label>
        </div>

        <div className="mt-6 rounded-xl bg-ink p-6 text-center text-white">
          <div className="text-sm text-gray-300">Orientační cena</div>
          <div className="mt-1 text-3xl font-extrabold text-brand">
            {formatCZK(estimate.low)} – {formatCZK(estimate.high)}
          </div>
          <p className="mt-2 text-xs text-gray-400">
            Jde o nezávazný orientační odhad. Přesnou cenu stanovíme po
            zaslání poptávky.
          </p>
          <button
            onClick={sendAsInquiry}
            className="mt-5 rounded-md bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark"
          >
            Odeslat jako poptávku
          </button>
        </div>
      </section>
    </>
  );
}
