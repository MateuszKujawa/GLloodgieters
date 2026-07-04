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
  "heat-recovery",
  "bathrooms",
  "plastering",
  "carpentry",
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export const servicePages: Record<Lang, ServicePage[]> = {
  en: [
    {
      slug: "drainage",
      icon: "plumbing",
      title: "Drainage & Sewage Systems",
      intro:
        "We install, repair and upgrade drainage systems in residential and commercial buildings — from pipe routing and soil stacks to sanitary connections and complete wastewater installations. All work complies with current technical standards and safety regulations. We work in both new builds and existing properties using the Geberit system: butt-welded, socket-welded and glued.",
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
        "We distribute pipework using PEX and Geberit systems, equipped with all necessary tools including crimping machines. We relocate water points together with meters and specialist shut-off valves. We carry out comprehensive water plumbing — from the main connection all the way through to individual fixtures, both in new builds and renovations.",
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
      title: "Heat Pumps & Air Conditioning",
      intro:
        "We specialise in comprehensive installation of modern heat pump and air conditioning systems. We offer professional selection, installation and servicing — creating solutions that deliver comfort, energy savings and long-term reliability. We work exclusively with proven materials and equipment from reputable manufacturers.",
      bullets: [
        "Heat pump installation and servicing",
        "Air conditioning for homes, apartments and businesses",
        "Boiler room and central heating system upgrades",
        "Hall and industrial space heating",
        "Comprehensive plumbing and water-drainage installations",
        "Inspections, maintenance and emergency repairs",
      ],
    },
    {
      slug: "heat-recovery",
      icon: "air",
      title: "Heat Recovery Ventilation (HRV/WTW)",
      intro:
        "We install heat recovery ventilation (HRV/WTW) units by leading manufacturers such as Itho Daalderop. Our systems ensure fresh, filtered air throughout the home while retaining up to 95% of heat that would otherwise be lost. We handle duct routing, unit installation, commissioning and balancing — ensuring optimal indoor air quality and energy efficiency.",
      bullets: [
        "HRV/WTW unit installation",
        "Supply and extract duct routing",
        "System balancing and commissioning",
        "Integration with existing ventilation",
        "Various system sizes — apartments to large homes",
        "Itho Daalderop and other leading brands",
      ],
    },
    {
      slug: "bathrooms",
      icon: "bathtub",
      title: "Complete Bathroom Renovations",
      intro:
        "We offer complete bathroom solutions — built entirely from scratch. We begin with the water and drainage connections, then lay and grout tiles. The work includes white goods installation: shower cabins, sinks, shower trays, toilets, concealed cistern frames and all other bathroom fixtures.",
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
        "As an experienced construction and renovation team, we offer comprehensive interior finishing services carried out with the utmost care and attention to detail. We handle all stages — from surface preparation, skim coating and grinding, through to professional painting and final finishes. We aim for perfectly smooth walls and ceilings, precise corner finishing and an impeccable end result.",
      bullets: [
        "Gypsum skim coat application",
        "Wall and ceiling preparation for painting",
        "Interior wall and ceiling painting",
        "Drywall (plasterboard) installation",
        "Partition walls and suspended ceilings",
        "Laminate flooring installation",
        "Skirting board fitting",
      ],
    },
    {
      slug: "carpentry",
      icon: "carpenter",
      title: "Carpentry & Construction – Timmerman",
      intro:
        "We offer comprehensive carpentry and joinery services carried out to Dutch construction standards. As experienced timmermani we work on new builds as well as renovations of residential and commercial properties. We specialise in timber structures, drywall systems and all types of wood-related finishing work. Precision, durability and individual approach to every client.",
      bullets: [
        "Timber wall and ceiling frame structures",
        "Partition and drywall (G-K) installation",
        "Loft and attic conversions",
        "Door, frame and trim fitting",
        "Laminate and hardwood flooring",
        "Terrace and outdoor timber structures",
        "Custom built-in furniture and units",
        "Construction joinery and structural elements",
        "Renovation and restoration of timber building elements",
      ],
    },
  ],
  nl: [
    {
      slug: "drainage",
      icon: "plumbing",
      title: "Rioleringsinstallaties",
      intro:
        "Wij installeren, repareren en moderniseren rioleringsinstallaties in woningen en bedrijfspanden — van leidingontwerp en standleidingen tot sanitaire aansluitingen en complete afvalwaterafvoer. Alle werkzaamheden voldoen aan de geldende technische normen en veiligheidsvoorschriften. Wij werken in zowel nieuwbouw als bestaande bouw met het Geberit-systeem: stompgelast, mofgelast en gelijmd.",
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
        "Wij verdelen leidingen via PEX- en Geberit-systemen en beschikken over alle benodigde gereedschappen, inclusief perspersen. Wij verplaatsen waterpunten inclusief meters en speciale afsluiters. Wij voeren complete waterinstallaties uit — van de hoofdaansluiting tot aan de individuele aftappunten, zowel in nieuwbouw als renovatie.",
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
        "Wij installeren watergedragen vloerverwarmingssystemen in nieuwbouw en renovaties. Of het nu gaat om één badkamer of een compleet gebouw — wij voeren professionele PEX-leidinginstallatie, distributieverdeler-montage en volledige inbedrijfstelling uit. Onze projecten variëren van grootschalige modulaire woningbouw tot individuele woninginstallaties.",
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
      title: "Warmtepompen & Airconditioning",
      intro:
        "Wij zijn gespecialiseerd in volledige installatie van moderne warmtepomp- en airconditioningsystemen. Wij bieden professionele selectie, installatie en onderhoud — voor iedere klant oplossingen die comfort, energiebesparing en jarenlange betrouwbaarheid bieden. Uitsluitend bewezen materialen van gerenommeerde fabrikanten.",
      bullets: [
        "Installatie en onderhoud van warmtepompen",
        "Airconditioning voor woningen, appartementen en bedrijven",
        "Modernisering van verwarmingsketelruimten en cv-installaties",
        "Verwarming van hallen en industriële ruimten",
        "Complete loodgieters- en waterafvoerinstallaties",
        "Inspecties, onderhoud en storingsdienst",
      ],
    },
    {
      slug: "heat-recovery",
      icon: "air",
      title: "WTW-ventilatie (Warmteterugwinning)",
      intro:
        "Wij installeren WTW-ventilatieunits van toonaangevende fabrikanten zoals Itho Daalderop. Onze systemen zorgen voor verse, gefilterde lucht in de woning met behoud van tot 95% van de warmte die anders verloren gaat. Wij verzorgen de leidinginstallatie, plaatsing van het apparaat, inbedrijfstelling en balancering.",
      bullets: [
        "Installatie van WTW-ventilatieunits",
        "Aanleg van toe- en afvoerleidingen",
        "Balancering en inbedrijfstelling",
        "Aansluiting op bestaande ventilatie",
        "Diverse systemen voor appartement tot grote woning",
        "Itho Daalderop en andere toonaangevende merken",
      ],
    },
    {
      slug: "bathrooms",
      icon: "bathtub",
      title: "Complete Badkamerrenovaties",
      intro:
        "Wij bieden complete badkameroplossingen — geheel van de grond af opgebouwd. Wij beginnen met de water- en rioleringsaansluitingen, leggen vervolgens tegels en voegen ze. De werkzaamheden omvatten installatie van sanitair: douchecabines, wastafels, douchecellen, toiletten, inbouwreservoirs en alle overige badkamerarmaturen.",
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
        "Als ervaren bouw- en renovatieteam bieden wij complete binnenafwerkingsdiensten, uitgevoerd met de grootste zorgvuldigheid en oog voor detail. Wij verzorgen alle stappen van het afwerkproces — van oppervlaktevoorbereiding, stuken en schuren tot professioneel schilderwerk en afwerking. Streven naar perfect gladde wanden en plafonds met een esthetisch eindresultaat.",
      bullets: [
        "Aanbrengen van gipsspuitwerk (gipspleister)",
        "Voorbereiding van wanden en plafonds voor schilderwerk",
        "Schilderwerk aan wanden en plafonds",
        "Installatie van gipskartonplaten",
        "Scheidingswanden en verlaagde plafonds",
        "Leggen van laminaatvloeren",
        "Plaatsen van plinten",
      ],
    },
    {
      slug: "carpentry",
      icon: "carpenter",
      title: "Timmerwerk & Bouwconstructie – Timmerman",
      intro:
        "Wij bieden complete timmer- en schrijnwerkdiensten uitgevoerd conform de Nederlandse bouwstandaarden. Als ervaren timmermannen werken wij aan nieuwbouwprojecten en renovaties van woon- en bedrijfspanden. Gespecialiseerd in houtconstructies, gipskarton-systemen en alle soorten houtgerelateerde afwerking. Nauwkeurigheid, duurzaamheid en individuele aanpak voor iedere klant.",
      bullets: [
        "Wand- en plafondconstructies in houtskelet",
        "Installatie van scheidingswanden en gipskarton (G-K)",
        "Zolder- en vliering-verbouwingen",
        "Montage van deuren, kozijnen en afwerklijsten",
        "Laminaat- en parketvloeren",
        "Terrassen en houten buitenconstructies",
        "Maatwerk inbouwkasten en -units",
        "Bouwkundige timmerwerken en constructie-elementen",
        "Renovatie en herstel van houten bouwelementen",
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
        "Rury rozprowadzamy systemem Pex oraz systemem Geberit. Posiadamy wszystkie niezbędne narzędzia, wraz z zaciskarkami. Przełączamy punkty wody wraz z licznikami oraz specjalnymi zaworami. Wykonujemy kompleksową hydraulikę — od głównego przyłącza aż do każdego punktu czerpalnego, zarówno w nowym jak i starym budownictwie.",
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
        "Montujemy wodne systemy ogrzewania podłogowego zarówno w nowym budownictwie jak i podczas remontów. Niezależnie od tego czy to jedna łazienka, czy cały budynek — profesjonalnie układamy rury PEX, montujemy rozdzielacze i uruchamiamy cały system. Realizujemy projekty od wielkoskalowej produkcji domów modułowych po indywidualne instalacje mieszkaniowe.",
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
      title: "Pompy ciepła i klimatyzacja",
      intro:
        "Specjalizujemy się w kompleksowym montażu nowoczesnych systemów pomp ciepła i klimatyzacji. Oferujemy profesjonalny dobór, montaż oraz serwis — dla każdego klienta tworzymy rozwiązania zapewniające komfort, oszczędność energii oraz niezawodność na lata. Korzystamy wyłącznie ze sprawdzonych materiałów i urządzeń renomowanych producentów.",
      bullets: [
        "Montaż i serwis pomp ciepła",
        "Montaż klimatyzacji do domów, mieszkań i firm",
        "Modernizacja kotłowni i instalacji centralnego ogrzewania",
        "Ogrzewanie hal i obiektów przemysłowych",
        "Kompleksowe instalacje hydrauliczne i wodno-kanalizacyjne",
        "Przeglądy, konserwacja oraz usuwanie awarii",
      ],
    },
    {
      slug: "heat-recovery",
      icon: "air",
      title: "Rekuperacja (WTW)",
      intro:
        "Montujemy centrale wentylacyjne z odzyskiem ciepła (rekuperatory) wiodących producentów, takich jak Itho Daalderop. Nasze systemy zapewniają świeże, filtrowane powietrze w całym domu, odzyskując do 95% ciepła, które normalnie byłoby tracone. Zajmujemy się rozprowadzeniem kanałów, montażem centrali, uruchomieniem i balansowaniem całego systemu.",
      bullets: [
        "Montaż central wentylacyjnych z rekuperacją",
        "Rozprowadzenie kanałów nawiewnych i wywiewnych",
        "Balansowanie i uruchomienie systemu",
        "Podłączenie do istniejącej wentylacji",
        "Różne rozmiary systemów — od mieszkania po duży dom",
        "Itho Daalderop i inne wiodące marki",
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
        "Montaż płyt gipsowo-kartonowych",
        "Wykonywanie ścianek działowych i sufitów podwieszanych",
        "Układanie paneli podłogowych",
        "Montaż listew przypodłogowych",
      ],
    },
    {
      slug: "carpentry",
      icon: "carpenter",
      title: "Prace stolarskie – Timmerman",
      intro:
        "Oferujemy kompleksowe usługi stolarskie oraz profesjonalne zabudowy wykonywane zgodnie z holenderskimi standardami budowlanymi. Jako doświadczeni timmermani realizujemy prace zarówno w nowych inwestycjach, jak i podczas remontów oraz modernizacji budynków mieszkalnych i komercyjnych. Specjalizujemy się w konstrukcjach drewnianych, zabudowach z płyt G-K oraz wszelkiego rodzaju pracach wykończeniowych związanych z drewnem.",
      bullets: [
        "Budowa ścian i sufitów w systemie drewnianym",
        "Montaż ścianek działowych i zabudów z płyt G-K",
        "Wykonywanie zabudów poddaszy",
        "Montaż drzwi, ościeżnic i listew wykończeniowych",
        "Montaż paneli, podłóg drewnianych i laminowanych",
        "Budowa tarasów oraz drewnianych konstrukcji zewnętrznych",
        "Wykonywanie zabudów na wymiar",
        "Montaż elementów stolarki budowlanej",
        "Renowacja oraz modernizacja drewnianych elementów budynków",
      ],
    },
  ],
};
