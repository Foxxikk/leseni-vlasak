// Centrální konfigurace – uprav podle skutečných údajů firmy.
export const company = {
  name: "Lešení Vlasák",
  tagline: "Pronájem, montáž a demontáž lešení ve vašem regionu",
  phone: "+420 777 123 456",
  phoneHref: "tel:+420777123456",
  email: "poptavka@leseni-vlasak.cz",
  emailHref: "mailto:poptavka@leseni-vlasak.cz",
  region: "Středočeský kraj a okolí",
  ico: "12345678",
  dic: "CZ12345678",
  hours: "Po–Pá 7:00–17:00",
  yearsExperience: 15,
  rating: "4.9",
};

// Obrázky (nahraď vlastními fotkami – stačí změnit URL nebo dát soubory do /public).
const u = (id, w = 1000) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  hero: u("1504307651254-35680f356dfd", 1200),
  about: u("1503387762-592deb58ef4e", 900),
  video: u("1581094794329-c8112a89af12", 1200),
  service1: u("1503387762-592deb58ef4e", 700),
  service2: u("1521791136064-7986c2920216", 700),
  service3: u("1581092160562-40aa08e78837", 700),
};

// Parametry pro orientační kalkulačku ceny (uprav podle ceníku).
export const pricing = {
  pricePerM2PerDay: 3, // Kč za m² a den (pronájem)
  assemblyPerM2: 60, // Kč za m² montáž + demontáž
  transportFlat: 1500, // Kč paušál za dopravu
  minPrice: 2500, // minimální cena zakázky
  rangeSpread: 0.15, // +/- rozpětí odhadu (15 %)
};
