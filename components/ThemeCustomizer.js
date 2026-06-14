"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "lv-theme";

const DEFAULTS = {
  brand: "#EC6A2C",
  navy: "#15181E",
  cream: "#F4F1EC",
  ink: "#1A1A1A",
  font: "'Inter', sans-serif",
  scale: 1,
};

const FONTS = [
  { label: "Inter", value: "'Inter', sans-serif" },
  { label: "Poppins", value: "'Poppins', sans-serif" },
  { label: "Montserrat", value: "'Montserrat', sans-serif" },
  { label: "Roboto", value: "'Roboto', sans-serif" },
  { label: "Georgia (patkové)", value: "Georgia, 'Times New Roman', serif" },
  { label: "Systémové", value: "system-ui, sans-serif" },
];

const PRESETS = [
  { name: "Oranžová", brand: "#EC6A2C", navy: "#15181E", cream: "#F4F1EC", ink: "#1A1A1A" },
  { name: "Žlutá", brand: "#F5A623", navy: "#0C2233", cream: "#F2F4F7", ink: "#1F2937" },
  { name: "Modrá", brand: "#2563EB", navy: "#0F172A", cream: "#F1F5F9", ink: "#0F172A" },
  { name: "Zelená", brand: "#16A34A", navy: "#14271C", cream: "#F0F5F1", ink: "#16261C" },
  { name: "Červená", brand: "#DC2626", navy: "#1C1212", cream: "#F6F1F1", ink: "#1A1A1A" },
];

function hexToTriplet(hex) {
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `${r} ${g} ${b}`;
}

function darken(hex, amount) {
  const h = hex.replace("#", "");
  const f = (i) =>
    Math.max(0, Math.round(parseInt(h.substring(i, i + 2), 16) * (1 - amount)))
      .toString(16)
      .padStart(2, "0");
  return `#${f(0)}${f(2)}${f(4)}`;
}

function lighten(hex, amount) {
  const h = hex.replace("#", "");
  const f = (i) => {
    const v = parseInt(h.substring(i, i + 2), 16);
    return Math.min(255, Math.round(v + (255 - v) * amount))
      .toString(16)
      .padStart(2, "0");
  };
  return `#${f(0)}${f(2)}${f(4)}`;
}

function applyTheme(t) {
  const root = document.documentElement.style;
  root.setProperty("--color-brand", hexToTriplet(t.brand));
  root.setProperty("--color-brand-dark", hexToTriplet(darken(t.brand, 0.15)));
  root.setProperty("--color-navy", hexToTriplet(t.navy));
  root.setProperty("--color-navy-light", hexToTriplet(lighten(t.navy, 0.12)));
  root.setProperty("--color-cream", hexToTriplet(t.cream));
  root.setProperty("--color-ink", hexToTriplet(t.ink));
  root.setProperty("--font-sans", t.font);
  root.setProperty("--font-scale", String(t.scale));
}

export default function ThemeCustomizer() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(DEFAULTS);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = { ...DEFAULTS, ...JSON.parse(saved) };
        setTheme(parsed);
        applyTheme(parsed);
      }
    } catch (e) {}
  }, []);

  function update(patch) {
    const next = { ...theme, ...patch };
    setTheme(next);
    applyTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {}
  }

  function reset() {
    setTheme(DEFAULTS);
    applyTheme(DEFAULTS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
  }

  function copyCss() {
    const css = `:root{
  --color-brand: ${hexToTriplet(theme.brand)};
  --color-brand-dark: ${hexToTriplet(darken(theme.brand, 0.15))};
  --color-navy: ${hexToTriplet(theme.navy)};
  --color-navy-light: ${hexToTriplet(lighten(theme.navy, 0.12))};
  --color-cream: ${hexToTriplet(theme.cream)};
  --color-ink: ${hexToTriplet(theme.ink)};
  --font-sans: ${theme.font};
  --font-scale: ${theme.scale};
}`;
    navigator.clipboard?.writeText(css);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  const colorFields = [
    { key: "brand", label: "Hlavní barva" },
    { key: "ink", label: "Barva textu" },
    { key: "cream", label: "Pozadí" },
    { key: "navy", label: "Tmavé sekce" },
  ];

  return (
    <>
      {/* Plovoucí tlačítko */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Nastavení vzhledu"
        className="fixed bottom-5 right-5 z-[60] flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-lg transition hover:bg-brand-dark"
      >
        <span className="text-xl" aria-hidden="true">{open ? "✕" : "🎨"}</span>
      </button>

      {/* Panel */}
      <aside
        className={`fixed right-0 top-0 z-[55] h-full w-[300px] max-w-[88vw] overflow-y-auto bg-white shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="border-b border-black/10 px-5 py-4">
          <div className="text-lg font-bold text-ink">Vzhled webu</div>
          <p className="mt-1 text-xs text-gray-500">
            Změny se projeví okamžitě a uloží se ve vašem prohlížeči.
          </p>
        </div>

        <div className="space-y-6 px-5 py-5">
          {/* Presety */}
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
              Barevné předlohy
            </div>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.name}
                  onClick={() =>
                    update({ brand: p.brand, navy: p.navy, cream: p.cream, ink: p.ink })
                  }
                  className="flex items-center gap-2 rounded-full border border-black/10 px-3 py-1.5 text-xs font-medium text-ink hover:border-black/30"
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full"
                    style={{ background: p.brand }}
                  />
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          {/* Barvy */}
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
              Barvy
            </div>
            <div className="space-y-3">
              {colorFields.map((f) => (
                <label key={f.key} className="flex items-center justify-between gap-3">
                  <span className="text-sm text-ink">{f.label}</span>
                  <span className="flex items-center gap-2">
                    <span className="text-xs uppercase text-gray-400">{theme[f.key]}</span>
                    <input
                      type="color"
                      value={theme[f.key]}
                      onChange={(e) => update({ [f.key]: e.target.value })}
                      className="h-8 w-10 cursor-pointer rounded border border-black/10 bg-white"
                    />
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Písmo */}
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
              Písmo
            </div>
            <select
              value={theme.font}
              onChange={(e) => update({ font: e.target.value })}
              aria-label="Výběr písma"
              className="w-full rounded-lg border border-black/15 px-3 py-2 text-sm"
            >
              {FONTS.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>

          {/* Velikost písma */}
          <div>
            <div className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-gray-500">
              <span>Velikost písma</span>
              <span className="text-ink">{Math.round(theme.scale * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.85"
              max="1.25"
              step="0.05"
              value={theme.scale}
              onChange={(e) => update({ scale: parseFloat(e.target.value) })}
              aria-label="Velikost písma"
              className="w-full accent-current text-brand"
            />
          </div>

          {/* Akce */}
          <div className="space-y-2 pt-2">
            <button
              onClick={copyCss}
              className="w-full rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
            >
              {copied ? "Zkopírováno ✓" : "Zkopírovat CSS"}
            </button>
            <button
              onClick={reset}
              className="w-full rounded-lg border border-black/15 px-4 py-2.5 text-sm font-semibold text-ink hover:bg-cream"
            >
              Obnovit výchozí
            </button>
          </div>

          <p className="text-[11px] leading-relaxed text-gray-400">
            Tip: tlačítkem „Zkopírovat CSS" získáte hodnoty, které stačí vložit
            do souboru <code>app/globals.css</code> a vzhled se stane trvalým pro
            všechny návštěvníky.
          </p>
        </div>
      </aside>
    </>
  );
}
