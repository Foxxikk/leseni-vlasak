"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

export default function InquiryForm() {
  const params = useSearchParams();
  const [status, setStatus] = useState("idle"); // idle | sending | ok | error
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    type: "Fasádní lešení",
    area: "",
    location: "",
    term: "",
    note: "",
    gdpr: false,
    company: "", // honeypot
  });

  // Předvyplnění z kalkulačky
  useEffect(() => {
    const area = params.get("area");
    const days = params.get("days");
    const assembly = params.get("assembly");
    const transport = params.get("transport");
    if (area || days) {
      const parts = [];
      if (days) parts.push(`Délka pronájmu: ${days} dní`);
      if (assembly === "1") parts.push("Montáž a demontáž: ano");
      if (transport === "1") parts.push("Doprava: ano");
      setForm((f) => ({
        ...f,
        area: area || f.area,
        note: ["Z kalkulačky:", ...parts].join("\n"),
      }));
    }
  }, [params]);

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (!form.gdpr) {
      setStatus("error");
      setMessage("Pro odeslání je nutný souhlas se zpracováním údajů.");
      return;
    }
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/poptavka", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Chyba odeslání");
      setStatus("ok");
      setMessage("Děkujeme! Poptávku jsme přijali a brzy se vám ozveme.");
      setForm((f) => ({
        ...f,
        name: "",
        phone: "",
        email: "",
        area: "",
        location: "",
        term: "",
        note: "",
        gdpr: false,
      }));
    } catch (err) {
      setStatus("error");
      setMessage(
        "Poptávku se nepodařilo odeslat. Zavolejte nám prosím nebo to zkuste znovu."
      );
    }
  }

  const input =
    "mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:border-brand focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="rounded-xl border border-gray-200 p-6">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium">Jméno / firma *</span>
          <input
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className={input}
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Telefon *</span>
          <input
            required
            type="tel"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={input}
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium">E-mail *</span>
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className={input}
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Typ zakázky</span>
          <select
            value={form.type}
            onChange={(e) => update("type", e.target.value)}
            className={input}
          >
            <option>Fasádní lešení</option>
            <option>Stavební lešení</option>
            <option>Montáž a demontáž</option>
            <option>Jen pronájem</option>
            <option>Nevím, poradíte</option>
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-medium">Plocha fasády (m²)</span>
          <input
            value={form.area}
            onChange={(e) => update("area", e.target.value)}
            className={input}
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Lokalita / město</span>
          <input
            value={form.location}
            onChange={(e) => update("location", e.target.value)}
            className={input}
          />
        </label>
        <label className="block md:col-span-2">
          <span className="text-sm font-medium">Termín a délka pronájmu</span>
          <input
            value={form.term}
            onChange={(e) => update("term", e.target.value)}
            className={input}
          />
        </label>
        <label className="block md:col-span-2">
          <span className="text-sm font-medium">Zpráva / popis</span>
          <textarea
            rows={4}
            value={form.note}
            onChange={(e) => update("note", e.target.value)}
            className={input}
          />
        </label>
      </div>

      {/* Honeypot proti spamu – skryté pole */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={form.company}
        onChange={(e) => update("company", e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      <label className="mt-4 flex items-start gap-3">
        <input
          type="checkbox"
          checked={form.gdpr}
          onChange={(e) => update("gdpr", e.target.checked)}
          className="mt-1 h-4 w-4"
        />
        <span className="text-sm text-gray-600">
          Souhlasím se zpracováním osobních údajů za účelem vyřízení poptávky. *
        </span>
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 rounded-md bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
      >
        {status === "sending" ? "Odesílám…" : "Odeslat poptávku"}
      </button>

      {message && (
        <p
          className={`mt-4 text-sm ${
            status === "ok" ? "text-green-700" : "text-red-600"
          }`}
        >
          {message}
        </p>
      )}
    </form>
  );
}
