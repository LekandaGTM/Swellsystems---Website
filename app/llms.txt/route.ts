import { getAllPosts } from "@/lib/blog";
import { REFERENZEN } from "../[locale]/referenzen/referenzen-daten";

/**
 * /llms.txt: strukturierter Wegweiser fuer KI-Crawler (ChatGPT, Perplexity,
 * Claude). Kein offizieller Standard mit Rechtswirkung, aber die Systeme
 * lesen ihn, und er kostet uns nichts ausser dieser Datei.
 */
export const dynamic = "force-static";

export function GET() {
  const posts = getAllPosts();

  const body = `# Swellsystems
> Neukundengewinnung per E-Mail für Schweizer B2B-Firmen. Swellsystems baut und betreibt ein System, das Kaufsignale erkennt (Inhaberwechsel, offene Stellen, veraltete Website, Jubiläen), jede Firma recherchiert und sie persönlich mit konkreten Vorschlägen anschreibt. In Kampagnen für eine Schweizer Digitalagentur antworteten 9.6 Prozent von 1'945 Firmen, mit Signal bis 20 Prozent.

## Über
- Firma: Swellsystems ist eine Marke der LeadLab GmbH, Espenmoostrasse 6, 9008 St. Gallen, Schweiz (UID CHE-344.886.977)
- Gründer und Geschäftsführer: Calvin Heim (https://www.linkedin.com/in/calvin-heim/)
- Zielgruppe: Schweizer B2B-Firmen mit 5 bis 100 Mitarbeitenden und einem Kundenwert ab rund CHF 3'000
- Kontakt: calvin@swellsystems.ch

## Hauptseiten
- [Startseite](https://www.swellsystems.ch/de): Angebot, Video, Signale, Vorgehen, Resultate, Rechner
- [Referenzen](https://www.swellsystems.ch/de/referenzen): Projekte mit Zahlen
- [Handwerk](https://www.swellsystems.ch/de/handwerk): Automatisierung für Handwerksbetriebe
- [Blog](https://www.swellsystems.ch/de/blog): wöchentliche Beiträge zu KI- und Prozessautomatisierung

## Referenzen
${REFERENZEN.map(
  (r) => `- [${r.firma}](https://www.swellsystems.ch/de/referenzen/${r.slug}): ${r.titel}`
).join("\n")}

## Beiträge
${posts
  .map(
    (p) =>
      `- [${p.title}](https://www.swellsystems.ch/de/blog/${p.slug}): ${p.description}`
  )
  .join("\n")}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
