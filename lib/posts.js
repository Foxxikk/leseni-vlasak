// Jednoduchý blog bez databáze. Nový článek = nová položka v tomto poli.
// Obsah je pole odstavců (text).
export const posts = [
  {
    slug: "jak-vybrat-leseni-na-zatepleni",
    title: "Jak vybrat lešení na zateplení domu",
    date: "2026-05-20",
    perex:
      "Praktický návod, jaké lešení potřebujete pro zateplení fasády a na co si dát pozor.",
    content: [
      "Při zateplování fasády je správně postavené lešení základ. Umožní bezpečný přístup k celé ploše a urychlí práci řemeslníkům.",
      "Pro běžné rodinné domy postačí fasádní modulové lešení do výšky cca 10 metrů. U vyšších budov je potřeba statické posouzení a kotvení.",
      "Doporučujeme objednat lešení i s montáží – ušetříte čas a máte jistotu, že je vše dle bezpečnostních norem.",
    ],
  },
  {
    slug: "kolik-stoji-pronajem-leseni",
    title: "Kolik stojí pronájem lešení?",
    date: "2026-04-10",
    perex:
      "Z čeho se skládá cena pronájmu lešení a jak si spočítat orientační náklady.",
    content: [
      "Cena pronájmu lešení se odvíjí od plochy fasády, délky pronájmu a toho, zda potřebujete i montáž a dopravu.",
      "Orientační cenu si můžete spočítat v naší online kalkulačce. Přesnou nabídku připravíme po zaslání poptávky.",
      "U dlouhodobých zakázek a stálých zákazníků nabízíme výhodnější sazby.",
    ],
  },
  {
    slug: "bezpecnost-prace-ve-vyskach",
    title: "Bezpečnost práce ve výškách",
    date: "2026-03-02",
    perex:
      "Proč je revidované lešení a správná montáž klíčové pro bezpečnost na stavbě.",
    content: [
      "Práce ve výškách patří mezi nejrizikovější činnosti na stavbě. Kvalitní a revidované lešení výrazně snižuje riziko úrazu.",
      "Naše lešení procházejí pravidelnými revizemi a montáž provádějí proškolení pracovníci.",
      "Před předáním vždy provádíme kontrolu kotvení, zábradlí a podlah.",
    ],
  },
];

export function getPost(slug) {
  return posts.find((p) => p.slug === slug);
}
