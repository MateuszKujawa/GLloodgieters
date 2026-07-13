import type { Lang } from "./ui";

export interface ServicePage {
  slug: string;
  icon: string;
  title: string;
  intro: string;
  bullets: string[];
}

export const SERVICE_SLUGS = [
  "drainage",
  "water-heating",
  "underfloor-heating",
  "heat-systems",
  "bathrooms",
  "plastering",
  "renovation",
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export const servicePages: Record<Lang, ServicePage[]> = {
  en: [
    {
      slug: "drainage",
      icon: "plumbing",
      title: "Drainage & Sewage Systems",
      intro:
        "We install, repair and upgrade drainage systems in residential and commercial buildings - from pipe routing and soil stacks to sanitary connections and complete wastewater installations. All work complies with current technical standards and safety regulations. We work in both new builds and existing properties using the Geberit system: butt-welded, socket-welded and glued.",
      bullets: [
        "Pipe routing and system design",
        "Connection of all sanitary appliances",
        "Fault finding and leak repair",
        "Full leak-tightness testing of the entire installation",
        "New builds and renovation projects",
        "Geberit system: butt-welded, socket-welded and glued",
      ],
    },
    {
      slug: "water-heating",
      icon: "water_drop",
      title: "Water Connections & Pipework",
      intro:
        "We distribute pipework using PEX and Geberit systems, equipped with all necessary tools including crimping machines. We relocate water points together with meters and specialist shut-off valves. We carry out comprehensive water plumbing - from the main connection all the way through to individual fixtures, both in new builds and renovations.",
      bullets: [
        "PEX and Geberit pipe distribution systems",
        "Water point relocation with meters and specialist valves",
        "Radiator systems for the whole house",
        "All necessary tooling including crimping machines",
        "Complete water plumbing from connection to fixture",
        "New builds and renovation projects",
      ],
    },
    {
      slug: "underfloor-heating",
      icon: "heat",
      title: "Underfloor Heating Systems",
      intro:
        "We install water-based underfloor heating systems in new builds and renovations. Whether it's a single bathroom or an entire building, we carry out professional routing of PEX pipes, installation of distribution manifolds and full commissioning. Our projects range from large-scale modular home production to individual residential installations.",
      bullets: [
        "PEX pipe routing for water-based floor heating",
        "Manifold installation and zone balancing",
        "System pressure testing and commissioning",
        "Integration with heat pump or boiler",
        "Large-scale production and modular home installations",
        "Individual bathroom and whole-house floor heating",
      ],
    },
    {
      slug: "heat-systems",
      icon: "heat_pump",
      title: "Heat Pumps, Air Conditioning & Ventilation",
      intro:
        "We specialise in comprehensive installation of modern energy systems - heat pumps, air conditioning and heat recovery ventilation (HRV/WTW). We handle professional selection, installation and servicing to ensure comfort, energy savings and long-term reliability. HRV units by Itho Daalderop and other leading brands guarantee fresh, filtered air throughout the home while recovering up to 95% of heat that would otherwise be lost.",
      bullets: [
        "Heat pump installation and servicing",
        "Air conditioning for homes, apartments and businesses",
        "HRV/WTW unit installation (Itho Daalderop and others)",
        "Supply and extract duct routing and balancing",
        "Boiler room and central heating system upgrades",
        "Hall and industrial space heating",
        "Inspections, maintenance and emergency repairs",
      ],
    },
    {
      slug: "bathrooms",
      icon: "bathtub",
      title: "Complete Bathroom Renovations",
      intro:
        "We offer complete bathroom solutions - built entirely from scratch. We begin with the water and drainage connections, then lay and grout tiles. The work includes white goods installation: shower cabins, sinks, shower trays, toilets, concealed cistern frames and all other bathroom fixtures.",
      bullets: [
        "Water and drainage connections from scratch",
        "Floor and wall tiling and grouting",
        "Shower cabin installation",
        "Sink and basin fitting",
        "Toilet and concealed cistern (WC frame) installation",
        "Shower tray fitting",
        "All bathroom fixture and accessory installation",
      ],
    },
    {
      slug: "plastering",
      icon: "format_paint",
      title: "Plastering, Skim Coating & Painting",
      intro:
        "As an experienced construction and renovation team, we offer comprehensive interior finishing services carried out with the utmost care and attention to detail. We handle all stages - from surface preparation, skim coating and grinding, through to professional painting and final finishes. We aim for perfectly smooth walls and ceilings, precise corner finishing and an impeccable end result.",
      bullets: [
        "Gypsum skim coat application",
        "Wall and ceiling preparation for painting",
        "Interior wall and ceiling painting",
        "Plasterboard installation and taping",
        "Partition walls and suspended ceilings",
        "Laminate flooring installation",
        "Skirting board fitting",
      ],
    },
    {
      slug: "renovation",
      icon: "home_repair_service",
      title: "Home Renovation & Interior Fit-Out",
      intro:
        "We offer comprehensive home renovation and interior fit-out services - from structural drywall systems and partition walls, through flooring and door installation, to full turnkey renovation of residential and commercial spaces. As an experienced construction team we work to Dutch building standards, delivering precise, durable results on every project.",
      bullets: [
        "Partition walls and drywall (plasterboard / G-K) systems",
        "Suspended and lowered ceiling installations",
        "Timber stud wall and ceiling frame structures",
        "Loft and attic conversions",
        "Door, frame and trim fitting",
        "Laminate and hardwood flooring",
        "Skirting board and finishing trim installation",
        "Custom built-in furniture and fitted units",
        "Full interior renovation and fit-out",
      ],
    },
  ],
  nl: [
    {
      slug: "drainage",
      icon: "plumbing",
      title: "Rioleringsinstallaties",
      intro:
        "Wij installeren, repareren en moderniseren rioleringsinstallaties in woningen en bedrijfspanden - van leidingontwerp en standleidingen tot sanitaire aansluitingen en complete afvalwaterafvoer. Alle werkzaamheden voldoen aan de geldende technische normen en veiligheidsvoorschriften. Wij werken in zowel nieuwbouw als bestaande bouw met het Geberit-systeem: stompgelast, mofgelast en gelijmd.",
      bullets: [
        "Leidingontwerp en systeemindeling",
        "Aansluiting van alle sanitaire apparatuur",
        "Opsporing en reparatie van lekkages en storingen",
        "Volledige dichtheidstest van de installatie",
        "Nieuwbouw en renovatieprojecten",
        "Geberit-systeem: stompgelast, mofgelast en gelijmd",
      ],
    },
    {
      slug: "water-heating",
      icon: "water_drop",
      title: "Wateraansluitingen & Leidingwerk",
      intro:
        "Wij verdelen leidingen via PEX- en Geberit-systemen en beschikken over alle benodigde gereedschappen, inclusief perspersen. Wij verplaatsen waterpunten inclusief meters en speciale afsluiters. Wij voeren complete waterinstallaties uit - van de hoofdaansluiting tot aan de individuele aftappunten, zowel in nieuwbouw als renovatie.",
      bullets: [
        "PEX- en Geberit-leidingdistributiesystemen",
        "Verplaatsen van waterpunten met meters en afsluiters",
        "Radiatorsystemen door het gehele huis",
        "Volledig gereedschap inclusief perspersen",
        "Complete waterinstallatie van aansluiting tot armatuur",
        "Nieuwbouw en renovatieprojecten",
      ],
    },
    {
      slug: "underfloor-heating",
      icon: "heat",
      title: "Vloerverwarming",
      intro:
        "Wij installeren watergedragen vloerverwarmingssystemen in nieuwbouw en renovaties. Of het nu gaat om één badkamer of een compleet gebouw - wij voeren professionele PEX-leidinginstallatie, distributieverdeler-montage en volledige inbedrijfstelling uit. Onze projecten variëren van grootschalige modulaire woningbouw tot individuele woninginstallaties.",
      bullets: [
        "PEX-leidinginstallatie voor watergedragen vloerverwarming",
        "Montage en balancering van distributieverdelers",
        "Druktest en inbedrijfstelling van het systeem",
        "Aansluiting op warmtepomp of CV-ketel",
        "Grootschalige productie en modulaire woningbouw",
        "Vloerverwarming voor badkamer en hele woning",
      ],
    },
    {
      slug: "heat-systems",
      icon: "heat_pump",
      title: "Warmtepompen, Airconditioning & WTW-Ventilatie",
      intro:
        "Wij zijn gespecialiseerd in volledige installatie van moderne energiesystemen - warmtepompen, airconditioning en WTW-ventilatie (warmteterugwinning). Wij verzorgen professionele selectie, installatie en onderhoud voor comfort, energiebesparing en jarenlange betrouwbaarheid. WTW-units van Itho Daalderop en andere toonaangevende merken zorgen voor verse, gefilterde lucht met behoud van tot 95% van de warmte.",
      bullets: [
        "Installatie en onderhoud van warmtepompen",
        "Airconditioning voor woningen, appartementen en bedrijven",
        "WTW-ventilatieunits (Itho Daalderop en anderen)",
        "Aanleg en balancering van toe- en afvoerleidingen",
        "Modernisering van verwarmingsketelruimten en cv-installaties",
        "Verwarming van hallen en industriële ruimten",
        "Inspecties, onderhoud en storingsdienst",
      ],
    },
    {
      slug: "bathrooms",
      icon: "bathtub",
      title: "Complete Badkamerrenovaties",
      intro:
        "Wij bieden complete badkameroplossingen - geheel van de grond af opgebouwd. Wij beginnen met de water- en rioleringsaansluitingen, leggen vervolgens tegels en voegen ze. De werkzaamheden omvatten installatie van sanitair: douchecabines, wastafels, douchecellen, toiletten, inbouwreservoirs en alle overige badkamerarmaturen.",
      bullets: [
        "Water- en rioleringsaansluitingen van scratch",
        "Vloer- en wandtegelwerk inclusief voegen",
        "Installatie van douchecabines",
        "Plaatsen van wastafels en fonteinen",
        "Installatie van toiletten en inbouwreservoirs",
        "Plaatsen van douchecellen",
        "Installatie van alle badkamerarmaturen en -accessoires",
      ],
    },
    {
      slug: "plastering",
      icon: "format_paint",
      title: "Stucwerk, Gladspuiten & Schilderwerk",
      intro:
        "Als ervaren bouw- en renovatieteam bieden wij complete binnenafwerkingsdiensten, uitgevoerd met de grootste zorgvuldigheid en oog voor detail. Wij verzorgen alle stappen van het afwerkproces - van oppervlaktevoorbereiding, stuken en schuren tot professioneel schilderwerk en afwerking. Streven naar perfect gladde wanden en plafonds met een esthetisch eindresultaat.",
      bullets: [
        "Aanbrengen van gipsspuitwerk (gipspleister)",
        "Voorbereiding van wanden en plafonds voor schilderwerk",
        "Schilderwerk aan wanden en plafonds",
        "Gipskartonplaten plaatsen en afwerken",
        "Scheidingswanden en verlaagde plafonds",
        "Leggen van laminaatvloeren",
        "Plaatsen van plinten",
      ],
    },
    {
      slug: "renovation",
      icon: "home_repair_service",
      title: "Woningrenovatie & Interieurafbouw",
      intro:
        "Wij bieden complete woningrenovatie en interieurafbouw - van gipskarton-systemen en scheidingswanden, vloer- en deurinstallatie tot volledige turnkey-renovatie van woon- en bedrijfsruimten. Als ervaren bouwteam werken wij conform de Nederlandse bouwstandaarden en leveren nauwkeurige, duurzame resultaten op ieder project.",
      bullets: [
        "Scheidingswanden en gipskarton (G-K) systemen",
        "Verlaagde en systeemplafonds",
        "Wand- en plafondconstructies in houtskelet",
        "Zolder- en vlieringverbouwingen",
        "Montage van deuren, kozijnen en afwerklijsten",
        "Laminaat- en parketvloeren",
        "Plinten en afwerkprofielen",
        "Maatwerk inbouwkasten en -units",
        "Complete interieurverbouwing en afbouw",
      ],
    },
  ],
  pl: [
    {
      slug: "drainage",
      icon: "plumbing",
      title: "Instalacje kanalizacyjne",
      intro:
        "Prace kanalizacyjne w domach obejmują montaż, naprawę oraz modernizację instalacji kanalizacyjnych. Do zakresu prac należy układanie rur, podłączanie urządzeń sanitarnych, usuwanie awarii i nieszczelności oraz sprawdzanie szczelności całej instalacji. Wszystkie prace wykonywane są zgodnie z obowiązującymi normami technicznymi oraz zasadami bezpieczeństwa. Prace kanalizacyjne wykonujemy w nowym jak i starym budownictwie.",
      bullets: [
        "Układanie rur i projektowanie tras instalacji",
        "Podłączanie urządzeń sanitarnych",
        "Usuwanie awarii i nieszczelności",
        "Sprawdzanie szczelności całej instalacji",
        "Prace w nowym i starym budownictwie",
        "System Geberit: zgrzewany doczołowo, za pomocą muf oraz klejony",
      ],
    },
    {
      slug: "water-heating",
      icon: "water_drop",
      title: "Przyłącza wody i instalacje",
      intro:
        "Rury rozprowadzamy systemem Pex oraz systemem Geberit. Posiadamy wszystkie niezbędne narzędzia, wraz z zaciskarkami. Przełączamy punkty wody wraz z licznikami oraz specjalnymi zaworami. Wykonujemy kompleksową hydraulikę - od głównego przyłącza aż do każdego punktu czerpalnego, zarówno w nowym jak i starym budownictwie.",
      bullets: [
        "Systemy rur PEX i Geberit",
        "Przełączanie punktów wody z licznikami i zaworami",
        "Instalacje grzejnikowe w całym domu",
        "Pełne wyposażenie narzędziowe, w tym zaciskarki",
        "Kompleksowa hydraulika od przyłącza do punktu czerpalnego",
        "Prace w nowym i starym budownictwie",
      ],
    },
    {
      slug: "underfloor-heating",
      icon: "heat",
      title: "Ogrzewanie podłogowe",
      intro:
        "Montujemy wodne systemy ogrzewania podłogowego zarówno w nowym budownictwie jak i podczas remontów. Niezależnie od tego czy to jedna łazienka, czy cały budynek - profesjonalnie układamy rury PEX, montujemy rozdzielacze i uruchamiamy cały system. Realizujemy projekty od wielkoskalowej produkcji domów modułowych po indywidualne instalacje mieszkaniowe.",
      bullets: [
        "Układanie rur PEX do wodnego ogrzewania podłogowego",
        "Montaż i balansowanie rozdzielaczy",
        "Próba ciśnieniowa i uruchomienie systemu",
        "Podłączenie do pompy ciepła lub kotła",
        "Wielkoskalowa produkcja i domy modułowe",
        "Ogrzewanie podłogowe w łazience i całym domu",
      ],
    },
    {
      slug: "heat-systems",
      icon: "heat_pump",
      title: "Pompy ciepła, Klimatyzacja i Rekuperacja",
      intro:
        "Specjalizujemy się w kompleksowym montażu nowoczesnych systemów energetycznych - pomp ciepła, klimatyzacji oraz central wentylacyjnych z rekuperacją (WTW). Oferujemy profesjonalny dobór, montaż i serwis zapewniający komfort, oszczędność energii i niezawodność na lata. Centrale rekuperacyjne Itho Daalderop i innych wiodących producentów gwarantują świeże, filtrowane powietrze przy odzysku do 95% ciepła.",
      bullets: [
        "Montaż i serwis pomp ciepła",
        "Montaż klimatyzacji do domów, mieszkań i firm",
        "Montaż central wentylacyjnych z rekuperacją (WTW)",
        "Rozprowadzenie i balansowanie kanałów nawiewnych i wywiewnych",
        "Modernizacja kotłowni i instalacji centralnego ogrzewania",
        "Ogrzewanie hal i obiektów przemysłowych",
        "Przeglądy, konserwacja oraz usuwanie awarii",
      ],
    },
    {
      slug: "bathrooms",
      icon: "bathtub",
      title: "Kompleksowe łazienki z płytkami",
      intro:
        "W naszej ofercie znajdują się kompleksowe realizacje łazienek – budujemy od zera. Zaczynamy od przyłączy wodnych i kanalizacyjnych, następnie kładziemy płytki i fugujemy. W skład prac wchodzi biały montaż: montaż kabin prysznicowych, zlewów, pryszniców, toalet, stelaży podtynkowych oraz innych elementów wyposażenia łazienki.",
      bullets: [
        "Przyłącza wodne i kanalizacyjne od zera",
        "Układanie i fugowanie płytek podłogowych i ściennych",
        "Montaż kabin prysznicowych",
        "Montaż zlewów i umywalek",
        "Montaż toalet i stelaży podtynkowych",
        "Montaż brodzików prysznicowych",
        "Montaż całego wyposażenia i akcesoriów łazienki",
      ],
    },
    {
      slug: "plastering",
      icon: "format_paint",
      title: "Szpachlowanie, gładzie i malowanie",
      intro:
        "Jako doświadczona ekipa budowlano-remontowa oferujemy kompleksowe usługi wykończenia wnętrz, realizowane z najwyższą starannością i dbałością o każdy detal. Wykonujemy wszystkie etapy prac wykończeniowych – od przygotowania powierzchni, przez kładzenie gładzi gipsowych, szpachlowanie i gruntowanie ścian, aż po profesjonalne malowanie oraz prace wykończeniowe.",
      bullets: [
        "Kładzenie gładzi gipsowych",
        "Szpachlowanie i przygotowanie ścian do malowania",
        "Malowanie ścian i sufitów",
        "Montaż i wykończenie płyt gipsowo-kartonowych",
        "Wykonywanie ścianek działowych i sufitów podwieszanych",
        "Układanie paneli podłogowych",
        "Montaż listew przypodłogowych",
      ],
    },
    {
      slug: "renovation",
      icon: "home_repair_service",
      title: "Remonty i prace wykończeniowe",
      intro:
        "Oferujemy kompleksowe usługi remontowe i wykończeniowe - od systemów regipsowych i ścianek działowych, przez montaż podłóg i drzwi, aż po pełną renowację mieszkań i lokali komercyjnych pod klucz. Jako doświadczona ekipa budowlana pracujemy zgodnie z holenderskimi standardami i dostarczamy precyzyjne, trwałe rezultaty na każdym projekcie.",
      bullets: [
        "Ścianki działowe i systemy regipsowe (G-K)",
        "Sufity podwieszane i systemowe",
        "Konstrukcje ścian i sufitów w systemie drewnianym",
        "Zabudowy poddaszy",
        "Montaż drzwi, ościeżnic i listew wykończeniowych",
        "Panele, podłogi laminowane i drewniane",
        "Listwy przypodłogowe i profile wykończeniowe",
        "Zabudowy meblowe na wymiar",
        "Kompleksowy remont i wykończenie wnętrz",
      ],
    },
  ],
};
