"use client";

import { useState } from "react";

const items = [
  {
    q: "Jak rychle dokážete lešení postavit?",
    a: "U běžných zakázek montujeme lešení do několika dní od potvrzení poptávky. Termín vždy potvrdíme předem podle rozsahu a dostupnosti.",
  },
  {
    q: "Zajišťujete i dopravu na stavbu?",
    a: "Ano. Lešení dovezeme i odvezeme přímo na vaši stavbu v rámci regionu. Cenu dopravy zahrneme do nabídky.",
  },
  {
    q: "Je v ceně i montáž a demontáž?",
    a: "Montáž a demontáž nabízíme jako součást služby. Pokud chcete jen pronájem materiálu, i to je možné – stačí uvést v poptávce.",
  },
  {
    q: "Je lešení revidované a pojištěné?",
    a: "Veškeré lešení je pravidelně revidované a montáž provádějí proškolení pracovníci v souladu s platnými bezpečnostními předpisy.",
  },
  {
    q: "Jak dlouho si mohu lešení pronajmout?",
    a: "Pronájem nabízíme krátkodobě i dlouhodobě. U delších zakázek a stálých zákazníků poskytujeme výhodnější sazby.",
  },
];

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const open = openIdx === i;
        return (
          <div
            key={i}
            className="overflow-hidden rounded-2xl border border-black/10 bg-white"
          >
            <button
              onClick={() => setOpenIdx(open ? -1 : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="font-semibold text-ink">{item.q}</span>
              <span
                className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-sm transition ${
                  open ? "bg-brand text-white" : "bg-cream text-ink"
                }`}
              >
                {open ? "−" : "+"}
              </span>
            </button>
            {open && (
              <div className="px-5 pb-5 text-sm leading-relaxed text-gray-600">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
