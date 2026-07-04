import type { Lang } from "./ui";

export interface ServiceItem {
  icon: string;
  title: string;
  description: string;
  tags: string[];
  slug: string;
}

export const services: Record<Lang, ServiceItem[]> = {
  en: [
    {
      icon: "plumbing",
      slug: "drainage",
      title: "Drainage & Sewage",
      description:
        "Installation, repair and upgrading of sewage systems — soil stacks, pipe routing and full leak-tightness testing. We work in new builds and existing properties using the Geberit system.",
      tags: ["New builds", "Renovations"],
    },
    {
      icon: "water_drop",
      slug: "water-heating",
      title: "Water Connections",
      description:
        "Complete water supply installations using PEX and Geberit pipe systems. We relocate water points, install meters and specialist valves.",
      tags: ["Connections", "Water installations"],
    },
    {
      icon: "heat",
      slug: "underfloor-heating",
      title: "Underfloor Heating",
      description:
        "Water-based underfloor heating systems for new builds and renovations — PEX pipe routing, manifold installation and commissioning.",
      tags: ["Comfort", "Energy savings"],
    },
    {
      icon: "heat_pump",
      slug: "heat-systems",
      title: "Heat Pumps",
      description:
        "Professional selection, installation and servicing of modern heat pumps for homes and businesses.",
      tags: ["Eco-friendly", "Energy-efficient"],
    },
    {
      icon: "air",
      slug: "heat-recovery",
      title: "Heat Recovery Ventilation",
      description:
        "HRV systems providing a constant supply of fresh air while recovering warmth from outgoing air.",
      tags: ["Fresh air", "Heat recovery"],
    },
    {
      icon: "bathtub",
      slug: "bathrooms",
      title: "Full Bathroom Renovations",
      description:
        "Complete bathrooms built from scratch — water connections, tiling, grouting and full sanitary fixture installation.",
      tags: ["Tiling", "Full renovation"],
    },
    {
      icon: "format_paint",
      slug: "plastering",
      title: "Plastering & Painting",
      description:
        "Professional wall and ceiling preparation — skim coating, grinding and interior painting with clean, quality finishes.",
      tags: ["Smooth walls", "Quality finish"],
    },
    {
      icon: "carpenter",
      slug: "carpentry",
      title: "Carpentry – Timmerman",
      description:
        "Structural carpentry and joinery in new builds and renovations — timber frames, drywall, flooring, doors and custom built-ins.",
      tags: ["Construction carpentry", "Structural assembly"],
    },
  ],
  nl: [
    {
      icon: "plumbing",
      slug: "drainage",
      title: "Riolering",
      description:
        "Installatie, reparatie en modernisering van rioleringsinstallaties — standleidingen, leidingontwerp en dichtheidscontrole. Nieuwbouw en bestaande panden met het Geberit-systeem.",
      tags: ["Nieuwbouw", "Renovaties"],
    },
    {
      icon: "water_drop",
      slug: "water-heating",
      title: "Wateraansluitingen",
      description:
        "Volledige wateraanleg met PEX- en Geberit-systemen. Wij verplaatsen waterpunten, installeren meters en speciale afsluiters.",
      tags: ["Aansluitingen", "Waterinstallaties"],
    },
    {
      icon: "heat",
      slug: "underfloor-heating",
      title: "Vloerverwarming",
      description:
        "Watergedragen vloerverwarmingssystemen voor nieuwbouw en renovaties — PEX-leidingen, verdelerinstallatie en inbedrijfstelling.",
      tags: ["Comfort", "Energiebesparing"],
    },
    {
      icon: "heat_pump",
      slug: "heat-systems",
      title: "Warmtepompen",
      description:
        "Professionele selectie, installatie en onderhoud van moderne warmtepompen voor woningen en bedrijven.",
      tags: ["Milieuvriendelijk", "Energiezuinig"],
    },
    {
      icon: "air",
      slug: "heat-recovery",
      title: "WTW-Ventilatie",
      description:
        "WTW-systemen voor een constante aanvoer van frisse lucht met terugwinning van warmte uit de afgevoerde lucht.",
      tags: ["Frisse lucht", "Warmteterugwinning"],
    },
    {
      icon: "bathtub",
      slug: "bathrooms",
      title: "Complete Badkamerrenovaties",
      description:
        "Complete badkamers van de grond af — wateraansluitingen, tegelwerk, voegen en volledige installatie van sanitair.",
      tags: ["Tegelwerk", "Complete renovatie"],
    },
    {
      icon: "format_paint",
      slug: "plastering",
      title: "Stucwerk & Schilderwerk",
      description:
        "Professionele wand- en plafondvoorbereiding — stuken, schuren en schilderwerk met nette, kwalitatieve afwerking.",
      tags: ["Gladde wanden", "Esthetische afwerking"],
    },
    {
      icon: "carpenter",
      slug: "carpentry",
      title: "Timmerwerk – Timmerman",
      description:
        "Constructie- en schrijnwerkerstimmerwerk in nieuwbouw en renovaties — houtconstructies, gipskarton, vloeren, deuren en maatwerk.",
      tags: ["Bouwtimmerwerk", "Constructiemontage"],
    },
  ],
  pl: [
    {
      icon: "plumbing",
      slug: "drainage",
      title: "Kanalizacja",
      description:
        "Montaż, naprawa i modernizacja instalacji kanalizacyjnych — piony, układanie rur, sprawdzanie szczelności. Nowe i stare budownictwo, system Geberit.",
      tags: ["Nowe instalacje", "Modernizacje"],
    },
    {
      icon: "water_drop",
      slug: "water-heating",
      title: "Przyłącza wody",
      description:
        "Kompleksowe przyłącza wodociągowe systemem PEX i Geberit. Przełączamy punkty wody wraz z licznikami i specjalnymi zaworami.",
      tags: ["Przyłącza", "Instalacje wodne"],
    },
    {
      icon: "heat",
      slug: "underfloor-heating",
      title: "Ogrzewanie podłogowe",
      description:
        "Wodne ogrzewanie podłogowe dla nowego budownictwa i remontów — układanie rur PEX, montaż rozdzielaczy, uruchomienie systemu.",
      tags: ["Komfort", "Oszczędność"],
    },
    {
      icon: "heat_pump",
      slug: "heat-systems",
      title: "Pompy ciepła",
      description:
        "Profesjonalny dobór, montaż i serwis nowoczesnych pomp ciepła dla domów i firm.",
      tags: ["Ekologiczne", "Energooszczędne"],
    },
    {
      icon: "air",
      slug: "heat-recovery",
      title: "Rekuperatory",
      description:
        "Montaż systemów rekuperacji zapewniających stały dopływ świeżego powietrza i odzysk ciepła.",
      tags: ["Świeże powietrze", "Odzysk ciepła"],
    },
    {
      icon: "bathtub",
      slug: "bathrooms",
      title: "Kompleksowe łazienki",
      description:
        "Kompleksowa realizacja łazienek od zera — przyłącza, płytki, fugi i pełen montaż białego wyposażenia.",
      tags: ["Płytki", "Kompleksowa realizacja"],
    },
    {
      icon: "format_paint",
      slug: "plastering",
      title: "Szpachlowanie i malowanie",
      description:
        "Profesjonalne przygotowanie ścian i sufitów — gładzie, szpachlowanie i malowanie wnętrz z estetycznym efektem.",
      tags: ["Gładkie ściany", "Estetyczne wykończenie"],
    },
    {
      icon: "carpenter",
      slug: "carpentry",
      title: "Timermanka – Stolarz budowlany",
      description:
        "Prace stolarskie i montażowe w nowych inwestycjach i remontach — konstrukcje drewniane, g-k, podłogi, drzwi i zabudowy na wymiar.",
      tags: ["Stolarka budowlana", "Montaż konstrukcji"],
    },
  ],
};
