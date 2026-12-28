import { setRequestLocale } from "next-intl/server";
import { ORG_ID, SITE_URL, jsonLd, seitenMetadaten } from "@/lib/seo";
import Startseite from "./startseite";

// Der Inhalt ist eine Client-Komponente (Animationen, Rechner, Video). Metadaten darf
// nur eine Server-Komponente exportieren, darum diese duenne Huelle.
export const metadata = seitenMetadaten({
  pfad: "/de",
  titel: "Neukundengewinnung per E-Mail für B2B-Firmen | Swellsystems",
  beschreibung:
    "Ein System, das Kaufsignale erkennt und Schweizer Firmen persönlich per E-Mail anschreibt. Mit Signal antwortet bis zu jede fünfte Firma.",
});

// Das VSL im Hero, damit Google und KI-Suchen es als Video der Seite erkennen.
const VIDEO_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "So gewinnt Swellsystems neue Kunden per E-Mail",
  description:
    "Calvin Heim erklärt in 75 Sekunden, wie ein signalbasiertes E-Mail-System für Schweizer B2B-Firmen neue Kunden gewinnt.",
  thumbnailUrl: `${SITE_URL}/videos/vsl-poster.jpg`,
  contentUrl: `${SITE_URL}/videos/Swellsystems_GTM_compressed.mp4`,
  uploadDate: "2026-04-20",
  duration: "PT1M15S",
  inLanguage: "de-CH",
  publisher: { "@id": ORG_ID },
};

export default function Page({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(VIDEO_SCHEMA) }} />
      <Startseite />
    </>
  );
}
