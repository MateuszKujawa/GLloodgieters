import type { Lang } from "./ui";

export interface Realization {
  id: string;
  date: string;
  images: string[];
  category: Record<Lang, string>;
  shortTitle: Record<Lang, string>;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
}

export const realizations: Realization[] = [
  {
    id: "r_1",
    date: "2025-11-01",
    images: [
      "/images/realizations/r_1/r_1_1.jpg",
      "/images/realizations/r_1/r_1_2.jpg",
      "/images/realizations/r_1/r_1_3.jpg",
      "/images/realizations/r_1/r_1_4.jpg",
      "/images/realizations/r_1/r_1_5.jpg",
      "/images/realizations/r_1/r_1_6.jpg",
      "/images/realizations/r_1/r_1_7.jpg",
      "/images/realizations/r_1/r_1_8.jpg",
      "/images/realizations/r_1/r_1_9.jpg",
    ],
    category: { en: "Home Renovation", nl: "Woningrenovatie", pl: "Remont domu" },
    shortTitle: { en: "Full home renovation", nl: "Totaalrenovatie woning", pl: "Kompleksowy remont domu" },
    title: {
      en: "Complete bathroom renovation from scratch - plumbing connections, floor & wall tiling, full fixture installation: shower cabin, toilet and concealed cistern",
      nl: "Complete badkamerrenovatie van scratch - aansluitingen, vloer- en wandtegels, volledig sanitair: douchecabine, toilet en inbouwreservoir",
      pl: "Kompleksowy remont łazienki od zera - przyłącza, układanie płytek podłogowych i ściennych oraz pełen montaż wyposażenia: kabina prysznicowa, toaleta i stelaż podtynkowy",
    },
    description: {
      en: "A comprehensive full-home renovation carried out from scratch - skim coatings, tiling, flooring and finishing throughout. The project included two complete bathrooms, a kitchen renovation with panels and tiles, and installation of air conditioning with ventilation. Work ran from January to the end of June.",
      nl: "Een uitgebreide totaalrenovatie van de woning van de grond af - gipspleister, tegelwerk, laminaat en afwerking door het gehele huis. Het project omvatte twee complete badkamers, een keukenrenovatie met panelen en tegels, en de installatie van airconditioning met ventilatie. De werkzaamheden liepen van januari tot eind juni.",
      pl: "Realizacja obejmowała kompleksowy remont domu od podstaw - gładzie, łazienki, panele i płytki. Wykonaliśmy dwie łazienki w pełnym zakresie, remont kuchni z ułożeniem paneli i płytek oraz montaż klimatyzacji z wentylacją. Prace trwały od stycznia do końca czerwca.",
    },
  },
  {
    id: "r_2",
    date: "2025-09-15",
    images: [
      "/images/realizations/r_2/r_2_1.jpg",
      "/images/realizations/r_2/r_2_2.jpg",
      "/images/realizations/r_2/r_2_3.jpg",
      "/images/realizations/r_2/r_2_4.jpg",
      "/images/realizations/r_2/r_2_5.jpg",
    ],
    category: { en: "Modular Home", nl: "Modulaire Woning", pl: "Dom modułowy" },
    shortTitle: { en: "Bathroom - modular home", nl: "Badkamer modulaire woning", pl: "Łazienka w domu modułowym" },
    title: {
      en: "Complete bathroom fit-out in a modular home - tiling, fixtures and full plumbing from scratch",
      nl: "Complete badkamerafbouw in een modulaire woning - tegelwerk, sanitair en volledige installatie",
      pl: "Kompletna łazienka w domu modułowym - płytki, biały montaż i instalacja od podstaw",
    },
    description: {
      en: "A full bathroom fit-out in a modular home, completed from the ground up including the sewage installation. We installed floor and wall tiles, a mirror, toilet, basin with linear drain and shower valve, shower and shelving unit. All plumbing and sanitary work carried out from scratch.",
      nl: "Een complete badkamerafbouw in een modulaire woning, van de grond af uitgevoerd inclusief de rioleringsinstallatie. Wij plaatsten vloer- en wandtegels, een spiegel, toilet, wastafel met lijnafvoer en douchekraan, douche en een plank. Alle sanitaire werkzaamheden van scratch.",
      pl: "Kompletne wykończenie łazienki w domu modułowym - wszystko od podstaw wraz z kanalizacją. Zamontowaliśmy płytki podłogowe i ścienne, lustro, toaletę, zlew z odpływem liniowym i baterią prysznicową, prysznic oraz półkę. Wszystkie prace sanitarne i wykończeniowe wykonane od zera.",
    },
  },
  {
    id: "r_3",
    date: "2025-07-10",
    images: [
      "/images/realizations/r_3/r_3_1.jpg",
      "/images/realizations/r_3/r_3_2.jpg",
      "/images/realizations/r_3/r_3_3.jpg",
    ],
    category: { en: "Heat Pump & Ventilation", nl: "Warmtepomp & Ventilatie", pl: "Pompa ciepla i wentylacja" },
    shortTitle: { en: "Heat pump installation", nl: "Warmtepomp installatie", pl: "Montaż pompy ciepła" },
    title: {
      en: "Complete heat pump installation for a family home - professional selection, installation and commissioning",
      nl: "Volledige warmtepomp installatie voor een gezinswoning - professionele selectie, installatie en inbedrijfstelling",
      pl: "Pelen montaz pompy ciepla dla domu jednorodzinnego - z profesjonalnym doborem, instalacja i uruchomieniem calego systemu",
    },
    description: {
      en: "A recent project in a modular home - we routed all water pipework with connections to the heat pump, heat recovery unit (HRV) and air conditioning. The system was pressure-tested before filling to minimise any risk of flooding. Supply and extract ventilation ducts were also routed and balanced throughout the building.",
      nl: "Een recent project in een modulaire woning - wij legden alle waterleidingen inclusief aansluiting op de warmtepomp, WTW-unit en airconditioning. Het systeem werd op dichtheid getest voor het vullen om overstromingsrisico te minimaliseren. Ook de toe- en afvoerkanalen voor ventilatie werden door het gehele gebouw aangelegd en gebalanceerd.",
      pl: "Projekt z ostatnich miesiecy w domu modulowym - odprowadzilismy cala wode wraz z podlaczeniem do pompy ciepla, rekuperatora i klimatyzacji. Uklad testowalismy na szcelnosc przed napelnieniem woda, aby zminimalizowac ryzyko zalania budynku. Wykonalismy rowniez rozprowadzenie nawiewow wraz z wentylacja i powrotem.",
    },
  },
  {
    id: "r_4",
    date: "2025-05-20",
    images: [
      "/images/realizations/r_4/r_4_1.jpg",
      "/images/realizations/r_4/r_4_2.jpg",
      "/images/realizations/r_4/r_4_3.jpg",
      "/images/realizations/r_4/r_4_4.jpg",
      "/images/realizations/r_4/r_4_5.jpg",
    ],
    category: { en: "Plumbing & Heating", nl: "Loodgieterij & Verwarming", pl: "Hydraulika i ogrzewanie" },
    shortTitle: { en: "Drainage & heating renovation", nl: "Riolering & verwarmingsrenovatie", pl: "Renowacja kanalizacji i ogrzewania" },
    title: {
      en: "Complete water and drainage renovation - residential building",
      nl: "Complete water- en rioleringsrenovatie - woongebouw",
      pl: "Kompleksowa renowacja instalacji wodno-kanalizacyjnej - budynek mieszkalny",
    },
    description: {
      en: "Renovation begun in early April. The scope included full water and sewage installation routed from scratch and connected to the existing drainage system, plus radiator installation. We started by removing the old sewage pipes and copper pipework, then chose the Geberit system for its flexibility at the radiator connection points. Shut-off valve count and additional pipe insulation were agreed with the client. Further work covered heat pump connection, fitting of toilets, showers, taps and sinks. Following the client's satisfaction with the outcome, we also installed a complete underfloor heating system.",
      nl: "Renovatie gestart begin april. De werkzaamheden omvatten een volledige water- en rioleringsinstallatie van scratch inclusief aansluiting op het bestaande rioleringssysteem, plus radiatormontage. We begonnen met het verwijderen van de oude riolering en koperen leidingen en kozen voor het Geberit-systeem vanwege de flexibiliteit bij de radiatoraansluitpunten. Het aantal afsluiters en aanvullende leidingsisolatie werden met de klant afgestemd. Verder: aansluiting warmtepomp, montage van toiletten, douches, kranen en wastafels. Na de tevredenheid van de klant installeerden wij ook een compleet vloerverwarmingssysteem.",
      pl: "Renowacje rozpoczelismy na poczatku kwietnia. Zadaniem bylo rozprowadzenie calej instalacji wodnej z kanalizacja oraz podpiecie do istniejacego systemu. W zakres wchodzil rowniez montaz grzejnikow - zaczelismy od usuniecia starej kanalizacji i rur miedzianych. Wybralismy system Geberit ze wzgledu na dostepnosc miejsc montazu. Z klientem uzgodnilismy liczbe zaworow i izolacje termiczna rur. Nastepnie podlaczyilismy pompe ciepla, zamontowalismy toalety, prysznice, baterie i zlewy. Po konsultacjach i zadowoleniu klienta zamontowalismy rowniez gotowy system ogrzewania podlogowego.",
    },
  },
  {
    id: "r_5",
    date: "2026-03-05",
    images: [
      "/images/realizations/r_5/r_5_1.jpg",
      "/images/realizations/r_5/r_5_2.jpg",
      "/images/realizations/r_5/r_5_3.jpg",
      "/images/realizations/r_5/r_5_4.jpg",
      "/images/realizations/r_5/r_5_5.jpg",
      "/images/realizations/r_5/r_5_6.jpg",
      "/images/realizations/r_5/r_5_7.jpg",
      "/images/realizations/r_5/r_5_8.jpg",
      "/images/realizations/r_5/r_5_9.jpg",
      "/images/realizations/r_5/r_5_10.jpg",
      "/images/realizations/r_5/r_5_11.jpg",
      "/images/realizations/r_5/r_5_12.jpg",
      "/images/realizations/r_5/r_5_13.jpg",
    ],
    category: { en: "Home Renovation", nl: "Woningrenovatie", pl: "Remont mieszkania" },
    shortTitle: { en: "Complete apartment renovation", nl: "Complete appartementrenovatie", pl: "Kompleksowy remont mieszkania" },
    title: {
      en: "Complete apartment renovation from scratch - skim coats, tiling, painting and full fit-out",
      nl: "Complete renovatie van een appartement van scratch - gipspleister, tegelwerk, schilderwerk en afwerking",
      pl: "Kompleksowy remont mieszkania od podstaw - gladzie, plytki, malowanie i wykonczenia",
    },
    description: {
      en: "A project completed in February. The task was a full apartment renovation - starting from stripping old paint layers, followed by priming and filling imperfections in every room and the kitchen. Once dry, skim coats were applied throughout. In parallel we laid laminate flooring and painted the attic. In the bathroom we tiled the walls and floor and fitted a bath, shower and toilet. The final stage was painting with colour selection and white ceilings. The entire project took over a month.",
      nl: "Een project uitgevoerd in februari. De opdracht was een volledige renovatie van het appartement - te beginnen met het afkrabben van oude verflagen, gevolgd door gronden en het dichten van oneffenheden in alle kamers en de keuken. Na het drogen werd overal gipspleister aangebracht. Ondertussen legden wij laminaatvloeren en schilderden de zolder. In de badkamer werden tegels gelegd en een bad, douche en toilet geplaatst. De laatste fase was het schilderwerk met kleurkeuze en witte plafonds. Het gehele project duurde ruim een maand.",
      pl: "Projekt realizowany w lutym. Zadaniem byl kompleksowy remont calego mieszkania - od zdzierania starych farb, przez gruntowanie i uzupelnianie ubstkow we wszystkich pokojach i kuchni. Po wyschnieciem przyszedl czas na kladziena gladzi. W miedzyczasie ulozylismy panele laminowane oraz pomalowalismy strych. W lazience polozylismy plytki oraz zamontowalismy wanne, prysznic i toalete. Ostatnim etapem bylo malowanie z doborem kolorow i bialymi sufitami. Calosc trwala ponad miesiac.",
    },
  },
];

export function getSortedRealizations(): Realization[] {
  return [...realizations].sort((a, b) => b.date.localeCompare(a.date));
}
