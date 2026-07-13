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
        "Installation, repair and upgrading of sewage systems - soil stacks, pipe routing and full leak-tightness testing. We work in new builds and existing properties using the Geberit system.",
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
        "Water-based underfloor heating systems for new builds and renovations - PEX pipe routing, manifold installation and commissioning.",
      tags: ["Comfort", "Energy savings"],
    },
    {
      icon: "heat_pump",
      slug: "heat-systems",
      title: "Heat Pumps, A/C & Ventilation",
      description:
        "Heat pumps, air conditioning and HRV/WTW heat recovery ventilation - professional installation and servicing for maximum comfort and energy efficiency.",
      tags: ["Eco-friendly", "Energy-efficient"],
    },
    {
      icon: "bathtub",
      slug: "bathrooms",
      title: "Full Bathroom Renovations",
      description:
        "Complete bathrooms built from scratch - water connections, tiling, grouting and full sanitary fixture installation.",
      tags: ["Tiling", "Full renovation"],
    },
    {
      icon: "format_paint",
      slug: "plastering",
      title: "Plastering & Painting",
      description:
        "Professional wall and ceiling preparation - skim coating, grinding and interior painting with clean, quality finishes.",
      tags: ["Smooth walls", "Quality finish"],
    },
    {
      icon: "home_repair_service",
      slug: "renovation",
      title: "Home Renovation & Fit-Out",
      description:
        "Comprehensive home renovation and interior fit-out - drywall systems, partition walls, ceilings, flooring, doors and full turnkey interior projects.",
      tags: ["Drywall", "Interior fit-out"],
    },
  ],
  nl: [
    {
      icon: "plumbing",
      slug: "drainage",
      title: "Riolering",
      description:
        "Installatie, reparatie en modernisering van rioleringsinstallaties - standleidingen, leidingontwerp en dichtheidscontrole. Nieuwbouw en bestaande panden met het Geberit-systeem.",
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
        "Watergedragen vloerverwarmingssystemen voor nieuwbouw en renovaties - PEX-leidingen, verdelerinstallatie en inbedrijfstelling.",
      tags: ["Comfort", "Energiebesparing"],
    },
    {
      icon: "heat_pump",
      slug: "heat-systems",
      title: "Warmtepompen, Airco & WTW",
      description:
        "Warmtepompen, airconditioning en WTW-ventilatie - professionele installatie en onderhoud voor maximaal comfort en energiebesparing.",
      tags: ["Milieuvriendelijk", "Energiezuinig"],
    },
    {
      icon: "bathtub",
      slug: "bathrooms",
      title: "Complete Badkamerrenovaties",
      description:
        "Complete badkamers van de grond af - wateraansluitingen, tegelwerk, voegen en volledige installatie van sanitair.",
      tags: ["Tegelwerk", "Complete renovatie"],
    },
    {
      icon: "format_paint",
      slug: "plastering",
      title: "Stucwerk & Schilderwerk",
      description:
        "Professionele wand- en plafondvoorbereiding - stuken, schuren en schilderwerk met nette, kwalitatieve afwerking.",
      tags: ["Gladde wanden", "Esthetische afwerking"],
    },
    {
      icon: "home_repair_service",
      slug: "renovation",
      title: "Woningrenovatie & Afbouw",
      description:
        "Complete woningrenovatie en interieurafbouw - gipskarton, scheidingswanden, plafonds, vloeren, deuren en volledige turnkey-projecten.",
      tags: ["Gipskarton", "Interieurafbouw"],
    },
  ],
  pl: [
    {
      icon: "plumbing",
      slug: "drainage",
      title: "Kanalizacja",
      description:
        "Montaż, naprawa i modernizacja instalacji kanalizacyjnych - piony, układanie rur, sprawdzanie szczelności. Nowe i stare budownictwo, system Geberit.",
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
        "Wodne ogrzewanie podłogowe dla nowego budownictwa i remontów - układanie rur PEX, montaż rozdzielaczy, uruchomienie systemu.",
      tags: ["Komfort", "Oszczędność"],
    },
    {
      icon: "heat_pump",
      slug: "heat-systems",
      title: "Pompy ciepła, Klimatyzacja & Rekuperacja",
      description:
        "Pompy ciepła, klimatyzacja i centrale wentylacyjne z rekuperacją - profesjonalny montaż i serwis dla maksymalnego komfortu i oszczędności.",
      tags: ["Ekologiczne", "Energooszczędne"],
    },
    {
      icon: "bathtub",
      slug: "bathrooms",
      title: "Kompleksowe łazienki",
      description:
        "Kompleksowa realizacja łazienek od zera - przyłącza, płytki, fugi i pełen montaż białego wyposażenia.",
      tags: ["Płytki", "Kompleksowa realizacja"],
    },
    {
      icon: "format_paint",
      slug: "plastering",
      title: "Szpachlowanie i malowanie",
      description:
        "Profesjonalne przygotowanie ścian i sufitów - gładzie, szpachlowanie i malowanie wnętrz z estetycznym efektem.",
      tags: ["Gładkie ściany", "Estetyczne wykończenie"],
    },
    {
      icon: "home_repair_service",
      slug: "renovation",
      title: "Renowacja domów",
      description:
        "Kompleksowa renowacja domów i wykończenia wnętrz - regipsy, ścianki działowe, sufity, podłogi, drzwi i pełna realizacja pod klucz.",
      tags: ["Regipsy G-K", "Wykończenia wnętrz"],
    },
  ],
};
