import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ThemeCustomizer from "@/components/ThemeCustomizer";
import { company } from "@/lib/config";

export const metadata = {
  title: {
    default: `${company.name} – ${company.tagline}`,
    template: `%s | ${company.name}`,
  },
  description:
    "Pronájem, montáž a demontáž fasádního a stavebního lešení. Rychle, bezpečně a za férové ceny ve vašem regionu. Nezávazná poptávka zdarma.",
  openGraph: {
    title: `${company.name} – ${company.tagline}`,
    description:
      "Pronájem, montáž a demontáž lešení ve vašem regionu. Nezávazná poptávka zdarma.",
    type: "website",
    locale: "cs_CZ",
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: company.name,
    telephone: company.phone,
    email: company.email,
    areaServed: company.region,
    description: company.tagline,
  };

  return (
    <html lang="cs">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Poppins:wght@400;500;600;700;800&family=Montserrat:wght@400;500;600;700;800&family=Roboto:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ThemeCustomizer />
      </body>
    </html>
  );
}
