"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import {
  ArrowRight,
  CalendarDays,
  Mail,
  Target,
  Radar,
  PenLine,
  Server,
  MessageSquareReply,
  Users,
  Megaphone,
  UserX,
  BarChart3,
  Linkedin,
  Calculator,
  ShieldCheck,
  Database,
  Check,
  Star,
  Zap,
} from "lucide-react";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import BlogTeaser from "@/components/BlogTeaser";

const CAL_LINK = "https://cal.com/calvin-heim-swellsystems/swellsystems-beratungsgesprach";
const GOOGLE_BEWERTUNGEN = "https://share.google/74mp6hpkXHQOcqt4J";

// Bewusst ohne Intl.NumberFormat: Node und Browser liefern fuer de-CH
// unterschiedliche Tausendertrennzeichen, was die Hydration bricht.
const chf = (n: number) =>
  Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, "’");

/*
 * Echte Zahlen aus den kommpass-Kampagnen, Stand 21.10.2026
 * (Swellsystems_GTM/clients/kommpass.ch/zusammenfassung-kampagnen-2026-10-21.md).
 * Ohne Freigabe von kommpass nur anonym als "Schweizer Digitalagentur".
 * Wer die Zahlen aendert, aendert sie hier und nirgends sonst.
 */
const KAMPAGNE = {
  firmen: 1945,
  antworten: 187,
  antwortrate: "9.6 %",
  interessenten: 16,
  bounce: "0.4 %",
  zeitraum: "September und Oktober 2026",
};

const SIGNAL_RATEN = [
  { signal: "Veraltetes CMS auf der Website", rate: 20, firmen: 178 },
  { signal: "Offene Stelle im Marketing", rate: 18, firmen: 44 },
  { signal: "Inhaberwechsel im Handelsregister", rate: 17, firmen: 108 },
  { signal: "Firmenjubiläum", rate: 8, firmen: 698 },
  { signal: "Ohne Signal, nur Vorschläge", rate: 7, firmen: 917 },
];

/*
 * Antworten aus den kommpass-Kampagnen (Screenshots von Calvin, 28.12.2026).
 * Alles Personen- und Firmenbezogene ist in den Bildern selbst geschwaerzt,
 * nicht per CSS ueberdeckt. Neue Bilder nur so: Balken in die Pixel brennen,
 * Metadaten entfernen, dann hier eintragen.
 */
const ANTWORTEN = [
  {
    bild: "/antworten/antwort-1.png",
    breite: 792,
    hoehe: 336,
    wer: "Geschäftsführer",
    ergebnis: "intern weitergeleitet",
    zitat: "Im Gegensatz zu Ihren Mitbewerbern hat Ihr Schreiben mit inhaltlicher Qualität überzeugt.",
    text: "Im Gegensatz zu Ihren Mitbewerbern hat Ihr Schreiben mit inhaltlicher Qualität überzeugt. Ich habe mir erlaubt, dieses intern an die richtige Stelle weiterzuleiten.",
  },
  {
    bild: "/antworten/antwort-3.png",
    breite: 798,
    hoehe: 378,
    wer: "Geschäftsführer",
    ergebnis: "an Marketing weitergeleitet",
    zitat: "Ihr Kaltakquisemail war eins der wenigen, welches ich lohnend zu lesen fand.",
    text: "Sie machen einen guten Job. Ihr Kaltakquisemail war eins der wenigen, welches ich lohnend zu lesen fand und an unsere Marketingfrau weitergeleitet habe.",
  },
  {
    bild: "/antworten/antwort-2.png",
    breite: 787,
    hoehe: 402,
    wer: "Marketing",
    ergebnis: "Gespräch angefragt",
    zitat: "Gerne würde ich in einem ersten unverbindlichen Gespräch hören, wie eine Zusammenarbeit mit Ihnen aussehen könnte.",
    text: "Gerne würde ich in einem ersten unverbindlichen Gespräch hören, wie eine Zusammenarbeit mit Ihnen aussehen könnte.",
  },
  {
    bild: "/antworten/antwort-4.png",
    breite: 789,
    hoehe: 445,
    wer: "Empfänger nach Umstrukturierung",
    ergebnis: "Austausch angeboten",
    zitat: "Solche Inputs wie deine sind sehr hilfreich. Wir können sehr gerne einen kurzen Austausch organisieren.",
    text: "Danke für dein wertvolles Feedback. Solche Inputs wie deine sind sehr hilfreich. Wir können sehr gerne einen kurzen Austausch organisieren.",
  },
];

/* ─── Grafik: vom Signal bis zur Antwort ─────────────────────── */
function SignalGrafik() {
  const reduce = useReducedMotion();

  const stufen = [
    { icon: Radar, titel: "Signal", sub: "Muster AG hat einen neuen Inhaber" },
    { icon: Database, titel: "Recherche", sub: "Website, Team und Angebot geprüft" },
    { icon: PenLine, titel: "Persönliche Mail", sub: "Mit drei konkreten Vorschlägen zur Firma" },
    { icon: MessageSquareReply, titel: "Antwort", sub: "«Klingt spannend, wann passt es Ihnen?»" },
  ];

  const LINE_X = 40;
  const GAP = 56;

  return (
    <div className="relative w-full max-w-[420px] mx-auto">
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-radial from-ocean-100/40 via-ocean-50/10 to-transparent blur-2xl pointer-events-none" />

      <div className="relative">
        {stufen.map(({ icon: Icon, titel, sub }, i) => {
          const letzte = i === stufen.length - 1;
          return (
            <div key={titel}>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.12 }}
                className={
                  letzte
                    ? "relative bg-slate-900 border border-slate-700 rounded-2xl px-5 py-4 flex items-center gap-4 shadow-lg"
                    : "relative bg-white border border-slate-200 rounded-2xl px-5 py-4 flex items-center gap-4 shadow-sm"
                }
              >
                <div
                  className={
                    letzte
                      ? "w-10 h-10 rounded-xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center shrink-0"
                      : "w-10 h-10 rounded-xl bg-ocean-50 border border-ocean-100 flex items-center justify-center shrink-0"
                  }
                >
                  <Icon className={letzte ? "w-[18px] h-[18px] text-orange-300" : "w-[18px] h-[18px] text-ocean-500"} />
                </div>
                <div className="min-w-0">
                  <p className={letzte ? "font-display font-bold text-white text-[15px] leading-tight" : "font-display font-bold text-slate-900 text-[15px] leading-tight"}>
                    {titel}
                  </p>
                  <p className={letzte ? "text-slate-400 text-xs leading-snug mt-0.5" : "text-slate-500 text-xs leading-snug mt-0.5"}>
                    {sub}
                  </p>
                </div>
              </motion.div>

              {!letzte && (
                <div className="relative" style={{ height: GAP }}>
                  <div
                    className="absolute top-0 bottom-0 w-px border-l border-dashed border-slate-300"
                    style={{ left: LINE_X }}
                  />
                  <motion.span
                    className="absolute w-[7px] h-[7px] rounded-full bg-ocean-400"
                    style={{ left: LINE_X - 3, top: 0 }}
                    animate={reduce ? { opacity: 0.6 } : { y: [0, GAP], opacity: [0, 1, 1, 0] }}
                    transition={
                      reduce
                        ? {}
                        : { duration: 1.6, repeat: Infinity, delay: i * 0.5, ease: "linear", times: [0, 0.15, 0.8, 1] }
                    }
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="mt-6 text-center text-xs text-slate-500"
      >
        Läuft für jede Firma einzeln, jeden Tag.
      </motion.p>
    </div>
  );
}

/* ─── Antwortraten je Signal, echte Kampagnen ────────────────── */
function SignalBalken() {
  const max = Math.max(...SIGNAL_RATEN.map((s) => s.rate));
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-7 md:p-9 shadow-sm">
      <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-6">
        Persönliche Antworten je angeschriebener Firma
      </p>
      <div className="space-y-5">
        {SIGNAL_RATEN.map(({ signal, rate, firmen }, i) => {
          const ohne = i === SIGNAL_RATEN.length - 1;
          return (
            <div key={signal}>
              <div className="flex items-baseline justify-between gap-4 mb-1.5">
                <span className={ohne ? "text-sm text-slate-500" : "text-sm font-semibold text-slate-800"}>{signal}</span>
                <span className={ohne ? "font-display font-bold text-slate-500 shrink-0" : "font-display font-bold text-ocean-600 shrink-0"}>
                  {rate} %
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(rate / max) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.08, ease: "easeOut" }}
                  className={ohne ? "h-full rounded-full bg-slate-300" : "h-full rounded-full bg-ocean-500"}
                />
              </div>
              <p className="text-[11px] text-slate-400 mt-1">{chf(firmen)} Firmen angeschrieben</p>
            </div>
          );
        })}
      </div>
      <p className="mt-7 pt-5 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
        Kampagnen für eine Schweizer Digitalagentur, {KAMPAGNE.zeitraum}. Gezählt sind persönliche
        Antworten inklusive Absagen, ohne Abwesenheitsnotizen. Die Listen mit Signal sind kleiner,
        dafür antwortet bis zu jede fünfte Firma.
      </p>
    </div>
  );
}

/* ─── Rechner: was ein Outbound-System bringen kann ──────────── */
function PipelineRechner() {
  const [firmen, setFirmen] = useState(500);
  const [auftrag, setAuftrag] = useState(15000);
  const [abschluss, setAbschluss] = useState(25);

  // Interessenten je angeschriebener Firma. Realistisch = gemessen:
  // 16 Interessenten auf 1'945 Firmen = 0.82 %.
  const szenarien = [
    { name: "Konservativ", quote: 0.005, hervorgehoben: false },
    { name: "Realistisch", quote: 0.008, hervorgehoben: true },
    { name: "Optimistisch", quote: 0.012, hervorgehoben: false },
  ];

  const slider =
    "w-full h-1.5 rounded-full appearance-none bg-slate-200 accent-ocean-500 cursor-pointer";

  const realistisch = firmen * 0.008;
  const gespraecheJahr = realistisch * 12;
  const kundenJahr = gespraecheJahr * (abschluss / 100);

  return (
    <>
      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="p-8 md:p-10 space-y-8">
            <div>
              <div className="flex items-baseline justify-between mb-3">
                <label htmlFor="rechner-firmen" className="text-sm font-semibold text-slate-700 pr-3">
                  Angeschriebene Firmen pro Monat
                </label>
                <span className="font-display font-bold text-ocean-600 shrink-0">{chf(firmen)}</span>
              </div>
              <input
                id="rechner-firmen"
                type="range"
                min={100}
                max={1500}
                step={50}
                value={firmen}
                onChange={(e) => setFirmen(Number(e.target.value))}
                className={slider}
              />
            </div>

            <div>
              <div className="flex items-baseline justify-between mb-3">
                <label htmlFor="rechner-auftrag" className="text-sm font-semibold text-slate-700 pr-3">
                  Wert eines Neukunden im ersten Jahr
                </label>
                <span className="font-display font-bold text-ocean-600 shrink-0 whitespace-nowrap">
                  CHF {chf(auftrag)}
                </span>
              </div>
              <input
                id="rechner-auftrag"
                type="range"
                min={3000}
                max={100000}
                step={1000}
                value={auftrag}
                onChange={(e) => setAuftrag(Number(e.target.value))}
                className={slider}
              />
            </div>

            <div>
              <div className="flex items-baseline justify-between mb-3">
                <label htmlFor="rechner-abschluss" className="text-sm font-semibold text-slate-700 pr-3">
                  Wie viele Interessenten Kunden werden
                </label>
                <span className="font-display font-bold text-ocean-600 shrink-0">{abschluss} %</span>
              </div>
              <input
                id="rechner-abschluss"
                type="range"
                min={5}
                max={60}
                step={5}
                value={abschluss}
                onChange={(e) => setAbschluss(Number(e.target.value))}
                className={slider}
              />
              <p className="text-xs text-slate-400 mt-2 leading-snug">
                Das hängt an deinem Angebot und deinem Verkauf, nicht am System.
              </p>
            </div>
          </div>

          <div className="relative bg-slate-900 p-8 md:p-10 flex flex-col justify-center">
            <div
              className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl pointer-events-none"
              style={{ background: "radial-gradient(circle, rgba(249,115,22,0.12) 0%, transparent 70%)" }}
            />
            <div className="relative space-y-6">
              <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
                Realistisch pro Jahr
              </p>
              <div>
                <p className="font-display font-bold text-3xl md:text-4xl text-white">
                  CHF {chf(kundenJahr * auftrag)}
                </p>
                <p className="text-slate-500 text-xs mt-1">Umsatz aus Neukunden</p>
              </div>
              <div className="pt-5 border-t border-white/10 grid grid-cols-2 gap-4">
                <div>
                  <p className="font-display font-bold text-2xl text-slate-300">{Math.round(gespraecheJahr)}</p>
                  <p className="text-slate-500 text-xs mt-1">interessierte Firmen</p>
                </div>
                <div>
                  <p className="font-display font-bold text-2xl text-slate-300">{Math.round(kundenJahr)}</p>
                  <p className="text-slate-500 text-xs mt-1">neue Kunden</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 bg-slate-50 px-6 py-7 md:px-10 md:py-8">
          <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-5 text-center md:text-left">
            Drei Szenarien, Umsatz pro Jahr
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {szenarien.map(({ name, quote, hervorgehoben }) => {
              const interessenten = firmen * quote * 12;
              const kunden = interessenten * (abschluss / 100);
              return (
                <div
                  key={name}
                  className={
                    hervorgehoben
                      ? "rounded-2xl border-2 border-ocean-300 bg-white p-5 shadow-sm"
                      : "rounded-2xl border border-slate-200 bg-white p-5"
                  }
                >
                  <div className="flex items-baseline justify-between mb-4">
                    <span
                      className={
                        hervorgehoben
                          ? "text-xs font-bold uppercase tracking-widest text-ocean-600"
                          : "text-xs font-bold uppercase tracking-widest text-slate-400"
                      }
                    >
                      {name}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      {(quote * 100).toFixed(1)} %
                    </span>
                  </div>
                  <p className="font-display font-bold text-2xl text-slate-900 leading-tight">
                    CHF {chf(kunden * auftrag)}
                  </p>
                  <p className="text-slate-500 text-xs mt-0.5">Umsatz pro Jahr</p>
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <p className="font-display font-bold text-lg text-ocean-600 leading-tight">
                      {Math.round(interessenten)} Interessenten
                    </p>
                    <p className="text-slate-500 text-xs mt-0.5">{Math.round(kunden)} davon werden Kunden</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <p className="mt-5 text-center text-xs text-slate-500 leading-relaxed max-w-2xl mx-auto">
        Der Prozentsatz ist der Anteil der angeschriebenen Firmen, die Interesse zeigen. Realistisch
        sind 0.8 Prozent: so viele waren es über {chf(KAMPAGNE.firmen)} Firmen in echten Kampagnen.
        Eine Zusage ist das nicht, aber eine ehrliche Grundlage.
      </p>
    </>
  );
}

/* ─── Kundenstimmen: Google-Bewertungen, alle 5 Sterne ───────── */
// Wortlaut wie auf Google, nur Tippfehler und Kommas korrigiert. Kein
// Review-Schema: Google zeigt selbst ausgezeichnete Bewertungen nicht an.
const STIMMEN: { name: string; rolle: string; absaetze: string[]; link?: string }[] = [
  {
    name: "Christoph Lienhard",
    rolle: "Gründer, Kreativkind",
    absaetze: [
      "Die Zusammenarbeit mit Calvin von Swellsystems war für unsere Agentur ein echter Glücksgriff. Wir wollten uns agiler aufstellen und wiederkehrende Aufgaben automatisieren, um mehr Zeit für unsere Kundenprojekte zu haben. Uns war von Anfang an wichtig, mit einem Partner aus der Schweiz zu arbeiten. Also Automatisierung made in Switzerland, direkt in unserer Zeitzone und in unserer Sprache.",
      "Calvin macht die Zusammenarbeit unglaublich unkompliziert und angenehm. Er bringt genau die richtigen Impulse mit und hat uns direkt blinde Flecke aufgezeigt, die uns selbst gar nicht mehr aufgefallen wären. Überrascht hat uns vor allem, wie schnell die neuen Abläufe bei uns im Team angekommen sind. Schon nach kurzer Zeit waren die Optimierungen aus unserem Arbeitsalltag gar nicht mehr wegzudenken.",
      "Heute ist unser Schreibtisch spürbar leerer, wir sparen wertvolle Zeit und behalten trotzdem bei allem den vollen Überblick. Wir können die Zusammenarbeit jedem empfehlen, der repetitive Arbeitsprozesse automatisieren und wieder den Kopf fürs Wesentliche freibekommen möchte.",
    ],
  },
  {
    name: "Michael P.",
    rolle: "Gründer, Maschinenbau-Firma",
    absaetze: [
      "Der Ablauf der Zusammenarbeit lief von A bis Z ohne Problem und wie besprochen. Die Prozesse wurden analysiert und dann automatisiert, sodass wir jede Woche mehrere Stunden zurückgewinnen konnten.",
      "Jeder, der operative Aufgaben automatisieren möchte, ist hier genau richtig.",
    ],
  },
  {
    name: "Max Taubenheim",
    rolle: "Flowzone Zürich, Personal Coaching",
    absaetze: [
      "Swellsystems hat mir geholfen, meine Prozesse zu verbessern und zu automatisieren, sodass ich mehr Kapazität frei habe, um weitere Kunden zu betreuen.",
    ],
  },
  {
    name: "Francisco Galan",
    rolle: "Gründer, Doggyworld",
    absaetze: ["Sehr gute Zusammenarbeit, sehr gute Ergebnisse. Kommunikation auch sehr gut. Rundum zufrieden."],
    link: "/de/referenzen/doggyworld",
  },
];

function FuenfSterne() {
  return (
    <div className="flex gap-0.5" role="img" aria-label="5 von 5 Sternen">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

function Initialen({ name }: { name: string }) {
  const kuerzel = name
    .replace(".", "")
    .split(" ")
    .map((teil) => teil[0])
    .join("")
    .slice(0, 2);
  return (
    <div className="w-10 h-10 rounded-full bg-ocean-100 text-ocean-700 font-display font-bold text-sm flex items-center justify-center shrink-0">
      {kuerzel}
    </div>
  );
}

// Zeigt den Anfang der Bewertung (4 Zeilen). "Mehr lesen" erscheint nur, wenn
// der Text wirklich abgeschnitten ist; gemessen wird nach jedem Resize.
function StimmeKarte({ name, rolle, absaetze, link }: (typeof STIMMEN)[number]) {
  const [offen, setOffen] = useState(false);
  const [gekuerzt, setGekuerzt] = useState(false);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el || offen) return;
    const messen = () => setGekuerzt(el.scrollHeight > el.clientHeight + 1);
    messen();
    const beobachter = new ResizeObserver(messen);
    beobachter.observe(el);
    return () => beobachter.disconnect();
  }, [offen]);

  return (
    <figure className="bg-white border border-slate-100 rounded-2xl p-6 h-full flex flex-col hover:border-ocean-200 hover:shadow-lg hover:shadow-ocean-50 transition-all duration-300">
      <FuenfSterne />
      <blockquote className="text-slate-700 text-sm leading-relaxed mt-3 flex-1">
        {offen ? (
          <div className="space-y-3">
            {absaetze.map((absatz) => (
              <p key={absatz.slice(0, 24)}>{absatz}</p>
            ))}
          </div>
        ) : (
          <div ref={textRef} className="line-clamp-4 min-h-[5.7rem]">
            {absaetze.join(" ")}
          </div>
        )}
      </blockquote>
      {/* Ohne Kuerzung unsichtbar, aber platzhaltend: alle Karten gleich hoch */}
      <button
        type="button"
        onClick={() => setOffen(!offen)}
        aria-expanded={offen}
        aria-hidden={!(gekuerzt || offen)}
        tabIndex={gekuerzt || offen ? 0 : -1}
        className={`self-start text-ocean-600 hover:text-ocean-700 text-xs font-semibold mt-2 ${gekuerzt || offen ? "" : "invisible"}`}
      >
        {offen ? "Weniger anzeigen" : "Mehr lesen"}
      </button>
      <figcaption className="flex items-center gap-3 mt-5 pt-5 border-t border-slate-100 min-h-[4.75rem]">
        <Initialen name={name} />
        <div className="min-w-0">
          <p className="font-display font-bold text-slate-900 text-sm">{name}</p>
          <p className="text-slate-500 text-xs">{rolle}</p>
          {link && (
            <Link
              href={link}
              className="inline-flex items-center gap-1 text-ocean-600 hover:text-ocean-700 text-xs font-semibold mt-0.5"
            >
              Zur Fallstudie
              <ArrowRight className="w-3 h-3" />
            </Link>
          )}
        </div>
      </figcaption>
    </figure>
  );
}

function Kundenstimmen() {
  return (
    <section id="kundenstimmen" className="py-20 px-6 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-10">
          <span className="inline-flex items-center gap-2 bg-ocean-50 border border-ocean-200 text-ocean-700 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
            <Star className="w-3.5 h-3.5" />
            Kundenstimmen
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-slate-900 mb-4">Was Kunden über die Zusammenarbeit sagen.</h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">Bewertungen auf Google, alle mit fünf Sternen.</p>
        </AnimatedSection>

        {/* Mobil: horizontal wischen statt vier Karten untereinander */}
        <AnimatedSection className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-start overflow-x-auto sm:overflow-visible snap-x snap-mandatory -mx-6 px-6 sm:mx-0 sm:px-0 pb-2 [scrollbar-width:none]">
          {STIMMEN.map((stimme) => (
            <div key={stimme.name} className="shrink-0 w-[85%] sm:w-auto snap-center">
              <StimmeKarte {...stimme} />
            </div>
          ))}
        </AnimatedSection>

        <AnimatedSection className="text-center mt-8">
          <a
            href={GOOGLE_BEWERTUNGEN}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-slate-600 hover:text-ocean-600 text-sm font-semibold transition-colors"
          >
            Alle Bewertungen auf Google
            <ArrowRight className="w-4 h-4" />
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}


/* ─── Wellen-Trenner zwischen den Abschnitten ────────────────── */
function Welle({ von, nach, flach = false }: { von: string; nach: string; flach?: boolean }) {
  const pfad = flach
    ? "M0 30 Q360 0 720 30 Q1080 60 1440 30 L1440 60 L0 60 Z"
    : "M0 30 Q360 60 720 30 Q1080 0 1440 30 L1440 60 L0 60 Z";
  return (
    <div className="overflow-hidden leading-none" style={{ backgroundColor: von }}>
      <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d={pfad} fill={nach} />
      </svg>
    </div>
  );
}

const WEISS = "#ffffff";
const GRAU = "#f8fafc";

export default function OutboundPage() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const irrtuemer = [
    {
      icon: UserX,
      glaube: "Kaltakquise ist Spam.",
      realitaet:
        "Spam ist dieselbe Vorlage an tausend Adressen. Eine Mail, die sich auf die Firma bezieht, auf ihren Anlass und ihre Website, wird gelesen. Manche Empfänger bedanken sich sogar für die Hinweise, auch wenn sie gerade keinen Bedarf haben.",
    },
    {
      icon: Users,
      glaube: "Wir brauchen einen Verkäufer.",
      realitaet:
        "Ein Verkäufer kostet dich schnell CHF 100’000 im Jahr und verbringt den grössten Teil seiner Zeit mit Recherche und Listen. Genau diesen Teil übernimmt ein System. Dein Team führt nur noch die Gespräche, die schon Interesse zeigen.",
    },
    {
      icon: Megaphone,
      glaube: "Wir brauchen mehr Werbung.",
      realitaet:
        "Werbung erreicht viele, aber selten die eine Firma, die gerade sucht. Du zahlst für Klicks, solange die Kampagne läuft. Eine Mail zum richtigen Zeitpunkt landet direkt bei der Geschäftsleitung, ohne Klickpreis und ohne Algorithmus dazwischen.",
    },
  ];

  const signale = [
    "Inhaberwechsel",
    "Neue Geschäftsleitung",
    "Offene Stellen",
    "Veraltete Website",
    "Firmenjubiläum",
    "Neue Werbekampagnen",
    "Expansion an einen neuen Standort",
    "Neue Technologie im Einsatz",
  ];

  const mechanismSteps = [
    {
      number: "01",
      week: "Woche 1",
      phase: "Zielmarkt",
      icon: Target,
      title: "Wer wirklich zu dir passt",
      desc: "Wir klären, welche Kunden für dich am meisten wert sind und woran man sie erkennt: Branche, Grösse, Region, Ausschlüsse. Daraus entsteht die Liste aller passenden Firmen in deinem Markt, abgeglichen mit deinen bestehenden Kunden, damit niemand doppelt angeschrieben wird.",
      tags: ["Zielkunden", "Firmenliste", "Sperrliste"],
      effort: "Ein Kickoff, deine Kundenliste für den Abgleich",
      dark: false,
    },
    {
      number: "02",
      week: "Woche 1 bis 2",
      phase: "Signale",
      icon: Radar,
      title: "Der Anlass, warum gerade jetzt",
      desc: "Ich suche die Signale, die bei deinen Kunden einem Kauf vorausgehen: ein Inhaberwechsel, eine offene Stelle, eine Website, die in die Jahre gekommen ist. Diese Firmen schreibe ich zuerst an, weil dort der Bedarf am grössten ist.",
      tags: ["Handelsregister", "Stellenanzeigen", "Website-Analyse"],
      effort: "Keiner",
      dark: false,
    },
    {
      number: "03",
      week: "Woche 2",
      phase: "Texte",
      icon: PenLine,
      title: "Jede Mail auf die Firma geschrieben",
      desc: "Für jede Firma wird die Website gelesen und ausgewertet. Die Mail nennt den Anlass und bringt konkrete Vorschläge mit, die dem Empfänger auch ohne Antwort etwas bringen. Kein Termin-Druck, keine Floskeln.",
      tags: ["Recherche je Firma", "Konkrete Vorschläge", "Kurze Sequenz"],
      effort: "Texte durchlesen und freigeben",
      dark: false,
    },
    {
      number: "04",
      week: "Woche 1 bis 3",
      phase: "Infrastruktur",
      icon: Server,
      title: "Versand, der im Posteingang landet",
      desc: "Die Mails gehen über eigene Versanddomains und Postfächer, die vorher zwei bis drei Wochen aufgewärmt werden. Deine Hauptdomain bleibt unberührt. Absagen und Abmeldungen kommen automatisch auf die Sperrliste.",
      tags: ["Eigene Domains", "Aufwärmen", "Zustellbarkeit"],
      effort: "Domains freigeben, den Rest richte ich ein",
      dark: false,
    },
    {
      number: "05",
      week: "Ab Woche 3, laufend",
      phase: "Antworten und Optimierung",
      icon: MessageSquareReply,
      title: "Antworten landen bei dir",
      desc: "Interessierte Firmen antworten direkt dir. Ich messe jede Kampagne, behalte, was funktioniert, und ersetze, was nicht zieht. Du siehst jederzeit, wie viele Firmen angeschrieben wurden, wer geantwortet hat und was daraus geworden ist.",
      tags: ["Antworten", "Reporting", "Neue Signale testen"],
      effort: "Die Gespräche führen",
      dark: true,
    },
  ];

  const faqs = [
    {
      q: "Ist das nicht einfach Spam?",
      a: "Spam ist dieselbe Mail an tausend Adressen, ohne Grund und ohne Bezug. Hier bekommt jede Firma eine Mail, die sich auf ihren Anlass und ihre Website bezieht. Wer keine weiteren Mails möchte, sagt es einmal und wird nie wieder angeschrieben.",
    },
    {
      q: "Leidet meine eigene Domain darunter?",
      a: "Nein. Versendet wird über eigene Domains und Postfächer, die nur dafür eingerichtet und vorher aufgewärmt werden. Deine Hauptdomain und dein normales Postfach bleiben davon unberührt.",
    },
    {
      q: "In wessen Namen wird geschrieben?",
      a: "In deinem oder dem deines Teams. Bevor etwas rausgeht, liest du die Texte und gibst sie frei. Die Antworten kommen bei euch an, nicht bei mir.",
    },
    {
      q: "Wie schnell kommen die ersten Antworten?",
      a: "Die Versandpostfächer brauchen zwei bis drei Wochen zum Aufwärmen. In dieser Zeit entstehen Liste, Signale und Texte. Sobald der Versand startet, kommen die ersten Antworten in den ersten Tagen.",
    },
    {
      q: "Für wen passt das nicht?",
      a: "Wenn ein Kunde für dich weniger als rund CHF 3’000 wert ist, wenn dein Markt nur aus ein paar Dutzend Firmen besteht oder wenn du an Privatpersonen verkaufst. Dann rechnet sich der Aufwand nicht, und das sage ich dir auch so.",
    },
    {
      q: "Was ist mit Datenschutz?",
      a: "Ich arbeite mit öffentlich zugänglichen Firmendaten, schreibe Geschäftsadressen an und gleiche jede Liste mit einer Sperrliste ab. Jede Mail lässt sich abbestellen. Welche Daten wo liegen, legen wir vor dem Start fest.",
    },
    {
      q: "Was kostet die Zusammenarbeit?",
      a: "Das hängt von deinem Zielmarkt, dem Volumen und der Anzahl Kampagnen ab, darum gibt es keinen Einheitspreis. Im Erstgespräch rechnen wir gemeinsam durch, ob es sich für dich lohnt. Eine Offerte kommt erst danach.",
    },
  ];

  return (
    <>
      {/* ─── HERO ─────────────────────────────────────────────────── */}
      <section className="relative flex flex-col items-center px-6 pt-28 pb-16">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-radial from-ocean-100/60 via-ocean-50/20 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-swell-orange-light/20 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-5xl mx-auto text-center w-full space-y-8">
          {/*
            Der Hero erscheint ohne Einblenden. Mit opacity 0 als Startwert galt
            der Text fuer den Browser bis nach dem JavaScript als unsichtbar, und
            der LCP auf dem Handy lag bei ueber drei Sekunden.
          */}
          <div>
            <span className="inline-flex items-center gap-2 bg-ocean-50 border border-ocean-200 text-ocean-700 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-ocean-500 animate-pulse" />
              Neukundengewinnung für Schweizer B2B-Firmen
            </span>
          </div>

          <h1 className="space-y-2">
            <span className="block font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight text-slate-900 leading-[1.15]">
              Neue Kunden <span className="whitespace-nowrap">per E-Mail,</span>
            </span>
            {/*
              Verlauf nur im Blaubereich (siehe Kommentar in der Git-Geschichte:
              Blau nach Orange wird in der Mitte graubraun). leading und pb so
              gross, dass die Unterlaengen von g und j im Verlauf bleiben.
            */}
            <span
              className="block font-display font-bold text-3xl sm:text-4xl md:text-[2.75rem] lg:text-[3.25rem] tracking-tight leading-[1.3] gradient-text pb-3"
              style={{
                backgroundImage: "linear-gradient(120deg, #0ea5e9 0%, #0284c7 55%, #075985 100%)",
              }}
            >
              genau dann, wenn sie suchen.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-slate-600 text-lg leading-relaxed">
            Ich baue dir ein System, das Kaufsignale erkennt, jede Firma recherchiert und ihr eine
            persönliche Mail mit konkreten Vorschlägen schickt. Du führst nur noch die Gespräche.
          </p>

          {/* VSL */}
          <div className="w-full max-w-4xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-ocean-200/40 border border-slate-200/60 bg-slate-900">
              <video
                src="/videos/Swellsystems_GTM_compressed.mp4"
                poster="/videos/vsl-poster.jpg"
                controls
                playsInline
                preload="none"
                className="w-full aspect-video object-cover"
                aria-label="Video: Calvin Heim erklärt, wie Swellsystems neue Kunden per E-Mail gewinnt"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={CAL_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 bg-ocean-700 hover:bg-ocean-800 text-white font-semibold px-8 py-4 rounded-full transition-all duration-200 hover:shadow-xl hover:shadow-ocean-200 hover:-translate-y-1"
            >
              Kostenloses Erstgespräch buchen
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <button
              onClick={() => scrollTo("mechanismus")}
              className="flex items-center gap-2 border border-slate-300 hover:border-ocean-400 text-slate-700 hover:text-ocean-700 font-semibold px-8 py-4 rounded-full transition-all duration-200"
            >
              So funktioniert&apos;s
            </button>
          </div>

          <ul className="flex flex-col sm:flex-row items-center justify-center gap-x-8 gap-y-3 pt-2">
            {["Persönlich statt Massenmail", "Deine Domain bleibt geschützt", "Gebaut für den Schweizer Markt"].map(
              (nutzen) => (
                <li key={nutzen} className="flex items-center gap-2 text-slate-600 text-sm font-medium">
                  <Check className="w-4 h-4 text-ocean-500 shrink-0" strokeWidth={3} />
                  {nutzen}
                </li>
              )
            )}
          </ul>
        </div>
      </section>

      {/* Wave divider */}
      <div className="overflow-hidden leading-none -mt-2">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 40 Q180 10 360 40 Q540 70 720 40 Q900 10 1080 40 Q1260 70 1440 40 L1440 80 L0 80 Z" fill={GRAU} />
        </svg>
      </div>

      {/* ─── ZAHLEN ───────────────────────────────────────────────── */}
      <section className="bg-slate-50 pb-6 px-6">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { wert: chf(KAMPAGNE.firmen), was: "Firmen angeschrieben" },
                { wert: KAMPAGNE.antwortrate, was: "haben persönlich geantwortet" },
                { wert: "bis 20 %", was: "Antwortrate mit Signal" },
                { wert: KAMPAGNE.bounce, was: "Bounce-Rate" },
              ].map(({ wert, was }) => (
                <div key={was} className="bg-white border border-slate-100 rounded-2xl p-5 text-center">
                  <p className="font-display font-bold text-2xl md:text-3xl text-ocean-600">{wert}</p>
                  <p className="text-slate-600 text-xs md:text-sm mt-1 leading-snug">{was}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-xs text-slate-400 mt-4">
              Kampagnen für eine Schweizer Digitalagentur, {KAMPAGNE.zeitraum}.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── PROBLEM ──────────────────────────────────────────────── */}
      <section id="problem" className="bg-slate-50 py-24 px-6 scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
            <AnimatedSection direction="left">
              <span className="inline-flex items-center gap-2 bg-ocean-50 border border-ocean-200 text-ocean-700 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
                Realität
              </span>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-900 mb-6 leading-tight">
                Neue Kunden kommen
                <br />
                über Empfehlungen.
                <br />
                Bis sie ausbleiben.
              </h2>
              <div className="space-y-5 text-slate-600 leading-relaxed">
                <p>
                  In den meisten Schweizer B2B-Firmen hängt die Neukundengewinnung an der
                  Geschäftsleitung und an Empfehlungen. Das funktioniert, solange das Netzwerk
                  liefert. Planen lässt es sich nicht: Ein Quartal ist voll, das nächste fast leer.
                </p>
                <p>
                  Selbst akquirieren kostet Zeit, die im Tagesgeschäft fehlt. Firmen suchen,
                  Ansprechpersonen finden, Websites lesen, Mails schreiben, nachfassen. Nach zwei
                  Wochen bleibt es liegen, weil ein Kundenprojekt dringender ist.
                </p>
                <p>
                  Genau diesen Teil übernimmt mein System. Es findet die Firmen, die gerade einen
                  Anlass haben, schreibt sie persönlich an und gibt dir die Antworten weiter. Jeden
                  Tag, auch wenn du im Projekt steckst.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={0.1}>
              <SignalGrafik />
            </AnimatedSection>
          </div>
        </div>
      </section>

      <Welle von={GRAU} nach={WEISS} />

      {/* ─── IRRGLAUBE ────────────────────────────────────────────── */}
      <section id="irrglaube" className="py-24 px-6 scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-14">
            <span className="inline-flex items-center gap-2 bg-ocean-50 border border-ocean-200 text-ocean-700 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
              Der Irrglaube
            </span>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-slate-900 mb-4">
              Das Problem ist nicht der Kanal.
            </h2>
            <p className="text-slate-600 text-lg max-w-3xl mx-auto">
              Kaltakquise per E-Mail hat einen schlechten Ruf, weil die meisten sie schlecht machen:
              dieselbe Vorlage an alle, ohne Anlass, mit der Bitte um einen Termin. Das Problem ist
              nicht die E-Mail, sondern was drinsteht und wann sie ankommt.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {irrtuemer.map(({ icon: Icon, glaube, realitaet }, i) => (
              <AnimatedSection key={glaube} delay={i * 0.1}>
                <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden h-full flex flex-col hover:shadow-lg transition-shadow duration-300">
                  <div className="bg-slate-50 border-b border-slate-200 p-6 md:min-h-[132px]">
                    <Icon className="w-5 h-5 text-slate-400 mb-3" />
                    <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-2">Die Annahme</p>
                    <p className="font-display font-bold text-lg text-slate-900 leading-snug">{glaube}</p>
                  </div>
                  <div className="p-6 flex-1">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-ocean-600 mb-2">
                      Was tatsächlich passiert
                    </p>
                    <p className="text-slate-600 text-sm leading-relaxed">{realitaet}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <Welle von={WEISS} nach={GRAU} flach />

      {/* ─── SIGNALE ──────────────────────────────────────────────── */}
      <section id="signale" className="bg-slate-50 py-24 px-6 scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
            <AnimatedSection direction="left">
              <span className="inline-flex items-center gap-2 bg-ocean-50 border border-ocean-200 text-ocean-700 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
                <Zap className="w-3.5 h-3.5" />
                Signale
              </span>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-900 mb-6 leading-tight">
                Der Zeitpunkt entscheidet, ob jemand antwortet.
              </h2>
              <div className="space-y-5 text-slate-600 leading-relaxed">
                <p>
                  Eine Firma, die gerade den Inhaber gewechselt hat, schaut sich alles neu an. Eine
                  Firma, die eine Marketingstelle ausschreibt, hat ein Problem, das sie lösen will.
                  Wer in diesem Moment mit einer passenden Idee kommt, wird gehört.
                </p>
                <p>
                  Darum schreibe ich nicht einfach alle Firmen einer Branche an, sondern zuerst die,
                  bei denen sich gerade etwas bewegt. In echten Kampagnen hat das die Antwortrate mehr
                  als verdoppelt.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 mt-7">
                {signale.map((s) => (
                  <span key={s} className="text-xs bg-white border border-slate-200 text-slate-600 px-3 py-1.5 rounded-full">
                    {s}
                  </span>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={0.1}>
              <SignalBalken />
            </AnimatedSection>
          </div>
        </div>
      </section>

      <Welle von={GRAU} nach={WEISS} />

      {/* ─── MECHANISMUS ──────────────────────────────────────────── */}
      <section id="mechanismus" className="py-24 px-6 scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-flex items-center gap-2 bg-ocean-50 border border-ocean-200 text-ocean-700 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
              Der Prozess
            </span>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-slate-900 mb-4">
              In 3 Wochen zum laufenden System
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Kein Tool, das du selbst bedienen musst, sondern ein System, das ich für dich aufbaue
              und betreibe. Du gibst frei und führst die Gespräche.
            </p>
          </AnimatedSection>

          <div className="relative">
            <div className="absolute left-[28px] md:left-1/2 top-8 bottom-8 w-px bg-gradient-to-b from-ocean-200 via-ocean-300 to-orange-300 hidden sm:block md:-translate-x-px" />

            <div className="space-y-8">
              {mechanismSteps.map((step, i) => {
                const isLeft = i % 2 === 0;
                const Icon = step.icon;
                const content = (
                  <div
                    className={
                      step.dark
                        ? "relative bg-slate-900 border border-slate-700 rounded-2xl p-7 overflow-hidden"
                        : "bg-white border border-slate-200 rounded-2xl p-7 hover:shadow-lg hover:border-ocean-200 transition-all duration-300"
                    }
                  >
                    {step.dark && (
                      <div
                        className="absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl pointer-events-none"
                        style={{ background: "radial-gradient(circle, rgba(249,115,22,0.12) 0%, transparent 70%)" }}
                      />
                    )}
                    <div className="relative">
                      <div className={`flex items-center gap-3 mb-4 ${isLeft ? "md:flex-row-reverse" : ""}`}>
                        <span
                          className={
                            step.dark
                              ? "text-xs font-bold bg-orange-500/20 text-orange-300 border border-orange-500/30 px-3 py-1 rounded-full"
                              : "text-xs font-bold bg-ocean-50 text-ocean-600 border border-ocean-200 px-3 py-1 rounded-full"
                          }
                        >
                          {step.week}
                        </span>
                        <span className={step.dark ? "text-xs text-slate-500 font-medium" : "text-xs text-slate-400 font-medium"}>
                          {step.phase}
                        </span>
                      </div>
                      <div className={`flex items-center gap-2.5 mb-2 ${isLeft ? "md:flex-row-reverse md:text-right" : ""}`}>
                        <Icon className={step.dark ? "w-4 h-4 text-orange-300 shrink-0" : "w-4 h-4 text-ocean-500 shrink-0"} />
                        <h3 className={step.dark ? "font-display font-bold text-xl text-white" : "font-display font-bold text-xl text-slate-900"}>
                          {step.title}
                        </h3>
                      </div>
                      <p className={step.dark ? "text-slate-400 text-sm leading-relaxed mb-5" : "text-slate-500 text-sm leading-relaxed mb-5"}>
                        {step.desc}
                      </p>
                      <div className={`flex flex-wrap gap-2 ${isLeft ? "md:justify-end" : ""}`}>
                        {step.tags.map((tag) => (
                          <span
                            key={tag}
                            className={step.dark ? "text-xs bg-white/10 text-slate-300 px-2.5 py-1 rounded-full" : "text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full"}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div
                        className={`mt-4 pt-4 border-t flex items-center gap-2 text-xs ${step.dark ? "border-white/10 text-slate-500" : "border-slate-100 text-slate-400"} ${isLeft ? "md:justify-end" : ""}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${step.dark ? "bg-orange-400" : "bg-emerald-400"}`} />
                        <span>
                          <span className={step.dark ? "font-semibold text-slate-300" : "font-semibold text-slate-600"}>Dein Aufwand:</span>{" "}
                          {step.effort}
                        </span>
                      </div>
                    </div>
                  </div>
                );

                return (
                  <AnimatedSection key={step.number} delay={i * 0.08} direction={isLeft ? "left" : "right"}>
                    <div className="relative flex flex-col md:flex-row items-start gap-6 md:gap-0">
                      {isLeft ? (
                        <>
                          <div className="flex-1 md:pr-12 md:text-right order-2 md:order-1">{content}</div>
                          <div className={`hidden md:flex shrink-0 w-7 h-7 rounded-full border-4 border-white shadow-lg items-center justify-center z-10 mt-8 order-2 ${step.dark ? "bg-orange-500" : "bg-ocean-500"}`}>
                            <span className="text-white text-[9px] font-black">{step.number}</span>
                          </div>
                          <div className="hidden md:block flex-1 md:pl-12 order-3" />
                        </>
                      ) : (
                        <>
                          <div className="hidden md:block flex-1 md:pr-12 order-1" />
                          <div className={`hidden md:flex shrink-0 w-7 h-7 rounded-full border-4 border-white shadow-lg items-center justify-center z-10 mt-8 order-2 ${step.dark ? "bg-orange-500" : "bg-ocean-500"}`}>
                            <span className="text-white text-[9px] font-black">{step.number}</span>
                          </div>
                          <div className="flex-1 md:pl-12 order-2 md:order-3">{content}</div>
                        </>
                      )}
                    </div>
                  </AnimatedSection>
                );
              })}
            </div>
          </div>

          <AnimatedSection delay={0.3} className="mt-14 text-center">
            <a
              href={CAL_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 bg-ocean-700 hover:bg-ocean-800 text-white font-semibold px-8 py-4 rounded-full transition-all duration-200 hover:shadow-xl hover:shadow-ocean-200 hover:-translate-y-0.5"
            >
              <CalendarDays className="w-4 h-4" />
              Kostenloses Erstgespräch buchen
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </AnimatedSection>
        </div>
      </section>

      <Welle von={WEISS} nach={GRAU} flach />

      {/* ─── RESULTATE ────────────────────────────────────────────── */}
      <section id="beweis" className="bg-slate-50 py-24 px-6 scroll-mt-20">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection className="text-center mb-14">
            <span className="inline-flex items-center gap-2 bg-ocean-50 border border-ocean-200 text-ocean-700 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
              Resultate
            </span>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-slate-900 mb-4">Was die Kampagnen bringen.</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Zahlen und Ausschnitte aus echten Kampagnen. Die Namen der Kunden bleiben weg, die
              Zahlen sind ungeschönt.
            </p>
          </AnimatedSection>

          <div className="space-y-6">
            {/* Fall: Digitalagentur */}
            <AnimatedSection>
              <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-5">
                  <div className="md:col-span-3 p-8 md:p-10">
                    <p className="text-xs font-bold uppercase tracking-widest text-ocean-600 mb-3">
                      Digitalagentur, Schweiz
                    </p>
                    <h3 className="font-display font-bold text-2xl text-slate-900 mb-4 leading-snug">
                      {chf(KAMPAGNE.firmen)} Firmen in zwei Monaten, {KAMPAGNE.antworten} persönliche Antworten,{" "}
                      {KAMPAGNE.interessenten} mit konkretem Interesse.
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4">
                      Sieben Kampagnen mit unterschiedlichen Signalen und Angeboten. Jede Mail brachte
                      Vorschläge zur Website der angeschriebenen Firma mit. Am stärksten war das Signal
                      «veraltetes CMS»: Dort hat jede fünfte Firma geantwortet.
                    </p>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Der häufigste Grund für ein Nein war das Timing, nicht das Thema. Diese Firmen
                      kommen mit Datum auf eine Wiedervorlage.
                    </p>
                  </div>
                  <div className="md:col-span-2 bg-slate-900 p-8 md:p-10 flex flex-col justify-center">
                    {/* Das Zitat, das hier stand, zeigt jetzt die Sektion "Antworten" als Screenshot. */}
                    <p className="font-display font-bold text-5xl text-white leading-none">{KAMPAGNE.interessenten}</p>
                    <p className="text-slate-300 text-sm mt-2">Firmen mit konkretem Interesse</p>
                    <p className="text-slate-400 text-sm leading-relaxed mt-5 pt-5 border-t border-white/10">
                      Darunter Gesprächsanfragen, ein angefordertes Dokument mit Vorschlägen und ein
                      Platz auf der Liste für eine Website-Ausschreibung.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden">
                <div className="bg-gradient-to-r from-ocean-500 to-ocean-700 px-6 py-4 flex items-center gap-3">
                  <Mail className="w-4 h-4 text-white/80" />
                  <p className="text-white text-sm font-semibold">Vier Kampagnen im Februar 2026</p>
                </div>
                <div className="p-6">
                  <Image
                    src="/smartlead-kampagne-resultate-outbound-schweiz.png"
                    alt="Auswertung von vier E-Mail-Kampagnen: bis 12.6 Prozent Antwortrate und bis 26 Prozent positive Antworten"
                    width={1276}
                    height={364}
                    className="rounded-xl w-full h-auto"
                  />
                </div>
                <div className="px-6 pb-6">
                  <p className="text-slate-500 text-sm">
                    Bis 12.6 Prozent Antwortrate. In der besten Kampagne war jede vierte Antwort positiv.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden">
                <div className="bg-gradient-to-r from-slate-700 to-slate-900 px-6 py-4 flex items-center gap-3">
                  <Database className="w-4 h-4 text-white/80" />
                  <p className="text-white text-sm font-semibold">Das System dahinter</p>
                </div>
                <div className="p-6">
                  <Image
                    src="/clay-enrichment-workflow-outbound-dach.png"
                    alt="Automatischer Ablauf je Firma: Domain finden, Sperrliste prüfen, CRM abgleichen, Firmendaten anreichern"
                    width={1905}
                    height={1140}
                    className="rounded-xl w-full h-auto"
                  />
                </div>
                <div className="px-6 pb-6">
                  <p className="text-slate-500 text-sm">
                    Bevor eine Firma angeschrieben wird, läuft sie durch denselben Ablauf: Domain
                    finden, Sperrliste prüfen, mit dem CRM abgleichen, Firmendaten ergänzen.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <Welle von={GRAU} nach={WEISS} />

      {/* ─── ANTWORTEN ────────────────────────────────────────────── */}
      <section id="antworten" className="py-24 px-6 scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-14">
            <span className="inline-flex items-center gap-2 bg-ocean-50 border border-ocean-200 text-ocean-700 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
              <MessageSquareReply className="w-3.5 h-3.5" />
              Antworten
            </span>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-slate-900 mb-4">
              Was Empfänger zurückschreiben.
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Echte Antworten auf Kampagnen, die ich für einen Kunden betreibe. Namen, Firmen und
              Adressen sind geschwärzt.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {ANTWORTEN.map(({ bild, breite, hoehe, wer, ergebnis, zitat, text }, i) => (
              <AnimatedSection key={bild} delay={(i % 2) * 0.1}>
                <figure className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                  <figcaption className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-100">
                    <span className="text-sm font-semibold text-slate-800">{wer}</span>
                    <span className="text-xs font-semibold text-ocean-600 bg-ocean-50 border border-ocean-100 px-2.5 py-1 rounded-full shrink-0">
                      {ergebnis}
                    </span>
                  </figcaption>
                  {/* Der Screenshot ist auf dem Handy zu klein zum Lesen, darum der Kernsatz als Text. */}
                  <blockquote className="px-5 py-5 text-slate-800 text-base leading-relaxed">
                    «{zitat}»
                  </blockquote>
                  <Image
                    src={bild}
                    alt={`Geschwärzte Antwort-Mail: ${text}`}
                    width={breite}
                    height={hoehe}
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="w-full h-auto"
                  />
                </figure>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <Welle von={WEISS} nach={GRAU} flach />

      {/* ─── RECHNER ──────────────────────────────────────────────── */}
      <section id="rechner" className="bg-slate-50 py-24 px-6 scroll-mt-20">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection className="text-center mb-10">
            <span className="inline-flex items-center gap-2 bg-ocean-50 border border-ocean-200 text-ocean-700 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
              <Calculator className="w-3.5 h-3.5" />
              Rechner
            </span>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-slate-900 mb-4">
              Was ein System dir bringen kann.
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Trag ein, was ein Kunde für dich wert ist, und sieh, was bei echten Antwortraten
              herauskommt.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <PipelineRechner />
          </AnimatedSection>
        </div>
      </section>

      <Welle von={GRAU} nach={WEISS} />

      <Kundenstimmen />

      {/* ─── ABOUT ────────────────────────────────────────────────── */}
      <section id="about" className="py-24 px-6 scroll-mt-20 border-t border-slate-100">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-14">
            <span className="inline-flex items-center gap-2 bg-ocean-50 border border-ocean-200 text-ocean-700 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
              Über mich
            </span>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-slate-900 mb-4">Hinter der Welle.</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Swellsystems baut Neukundengewinnung, die nicht davon abhängt, ob du gerade Zeit hast.
            </p>
          </AnimatedSection>

          <AnimatedSection>
            <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="relative overflow-hidden min-h-[500px]">
                  <Image
                    src="/Hero_Bild_bearbeitet.png"
                    alt="Calvin Heim"
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover object-[center_15%]"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-950 via-slate-900/70 to-transparent p-8">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <h3 className="font-display font-bold text-2xl text-white leading-tight mb-1">Calvin Heim</h3>
                        <p className="text-ocean-300 text-sm">Gründer & GTM Engineer</p>
                      </div>
                      <a
                        href="https://www.linkedin.com/in/calvin-heim/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs font-semibold px-4 py-2.5 rounded-full transition-all duration-200 shrink-0"
                      >
                        <Linkedin className="w-3.5 h-3.5" />
                        LinkedIn
                      </a>
                    </div>
                  </div>
                </div>

                <div className="p-10 md:p-14 flex flex-col justify-center">
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-6">Über mich</p>
                  <p className="text-slate-600 leading-relaxed mb-5">
                    Ich baue Systeme für die Neukundengewinnung von B2B-Firmen: Listen, Signale,
                    Recherche und Versand, die im Hintergrund laufen. Angefangen habe ich als
                    Freelancer für Agenturen im deutschsprachigen Raum, mit Kampagnen für Software-,
                    Energie- und Robotikfirmen.
                  </p>
                  <p className="text-slate-600 leading-relaxed mb-5">
                    Dabei habe ich gesehen, woran Outbound meistens scheitert: dieselbe Vorlage an
                    tausend Adressen, ohne Grund, warum gerade jetzt. Das bringt kaum Antworten und
                    verbrennt den Markt.
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    Darum schreibe ich nur Firmen an, bei denen es einen Anlass gibt, und jede Mail
                    bringt etwas mit, das dem Empfänger auch ohne Antwort nützt. Ich arbeite mit
                    wenigen Kunden, dafür eng und direkt.
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: Radar,
                title: "Erst der Anlass, dann die Mail",
                desc: "Angeschrieben wird, wer gerade einen Grund hat. Das schont deinen Markt und bringt mehr Antworten.",
              },
              {
                icon: ShieldCheck,
                title: "Nichts geht ohne deine Freigabe raus",
                desc: "Du liest jede Sequenz, bevor sie startet. Deine Kunden und Absagen stehen auf der Sperrliste.",
              },
              {
                icon: BarChart3,
                title: "Zahlen statt Bauchgefühl",
                desc: "Du siehst, wie viele Firmen angeschrieben wurden, wer geantwortet hat und welche Kampagne trägt.",
              },
            ].map(({ icon: Icon, title, desc }, i) => (
              <AnimatedSection key={title} delay={i * 0.1}>
                <div className="bg-white border border-slate-100 rounded-2xl p-8 hover:border-ocean-200 hover:shadow-lg hover:shadow-ocean-50 transition-all duration-300 h-full">
                  <div className="w-10 h-10 rounded-xl bg-ocean-50 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-ocean-500" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-900 mb-2">{title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ──────────────────────────────────────────────────── */}
      <section className="py-24 px-6 bg-slate-950">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection className="text-center mb-14">
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 text-slate-300 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
              FAQ
            </span>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">Häufige Fragen</h2>
            <p className="text-slate-400 text-lg">Alles, was du wissen möchtest, bevor du dich meldest.</p>
          </AnimatedSection>

          <div className="divide-y divide-white/10">
            {faqs.map(({ q, a }, i) => (
              <AnimatedSection key={i} delay={i * 0.05}>
                <details className="group py-6 cursor-pointer list-none">
                  <summary className="flex items-start justify-between gap-6 text-white font-semibold text-base leading-snug marker:hidden [&::-webkit-details-marker]:hidden">
                    <h3 className="font-semibold text-base">{q}</h3>
                    <span className="shrink-0 w-5 h-5 rounded-full border border-white/20 flex items-center justify-center mt-0.5 group-open:bg-ocean-500 group-open:border-ocean-500 transition-all duration-200">
                      <svg viewBox="0 0 10 10" className="w-2.5 h-2.5 text-white fill-none stroke-current stroke-[1.5] group-open:rotate-45 transition-transform duration-200">
                        <path d="M5 1v8M1 5h8" strokeLinecap="round" />
                      </svg>
                    </span>
                  </summary>
                  <p className="mt-4 text-slate-400 text-sm leading-relaxed">{a}</p>
                </details>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BLOG ─────────────────────────────────────────────────── */}
      <BlogTeaser locale="de" />

      {/* ─── CONTACT ──────────────────────────────────────────────── */}
      <section id="contact" className="py-24 px-6 scroll-mt-20">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection>
            <div className="relative bg-slate-900 rounded-3xl overflow-hidden px-10 py-16 text-center">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-64 rounded-full blur-3xl pointer-events-none" style={{ background: "radial-gradient(circle, rgba(14,165,233,0.15) 0%, transparent 70%)" }} />
              <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full blur-3xl pointer-events-none" style={{ background: "radial-gradient(circle, rgba(249,115,22,0.1) 0%, transparent 70%)" }} />

              <div className="relative">
                <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 text-slate-300 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-8">
                  Kontakt
                </span>
                <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-5 leading-tight">
                  Lass uns schauen, ob es sich für dich rechnet.
                </h2>
                <p className="text-slate-400 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
                  Im Erstgespräch schauen wir uns deinen Markt an: wer deine besten Kunden sind,
                  welche Signale es bei ihnen gibt und wie viele Firmen in Frage kommen. Danach weisst
                  du, ob ein System für dich Sinn macht, auch wenn wir nicht zusammenarbeiten.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a
                    href={CAL_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 bg-ocean-700 hover:bg-ocean-600 text-white font-semibold px-8 py-4 rounded-full transition-all duration-200 hover:shadow-xl hover:shadow-ocean-500/25 hover:-translate-y-0.5"
                  >
                    <CalendarDays className="w-4 h-4" />
                    Kostenloses Erstgespräch buchen
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </a>
                  <a
                    href="mailto:calvin@swellsystems.ch"
                    className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm font-medium transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    calvin@swellsystems.ch
                  </a>
                </div>

                <p className="mt-8 text-xs text-slate-600">Keine Verpflichtung. Kein Pitch. Nur ein ehrliches Gespräch.</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
