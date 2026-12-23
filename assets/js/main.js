/* FirePro® Crna Gora — Digital Security d.o.o. Podgorica
   Interactive behavior + Full Montenegrin / English (ME / ENG) localization */
(function () {
  'use strict';

  /* 0. Complete Bilingual Localization Dictionary (cnr <-> en) */
  const i18n = {
    cnr: {
      metaTitle: 'FirePro® Crna Gora — Digital Security d.o.o. Podgorica | Automatsko gašenje požara aerosolom',
      skip: 'Preskoči na sadržaj',
      'brand.country': 'Crna Gora',
      'nav.advantages': 'Prednosti',
      'nav.technology': 'Tehnologija',
      'nav.applications': 'Primjena',
      'nav.principle': 'Princip gašenja',
      'nav.video': 'Video',
      'nav.certs': 'Sertifikati',
      'nav.contact': 'Kontakt',
      'nav.cta': 'Zatražite ponudu',
      'hero.eyebrow': 'Ekskluzivni distributer za Crnu Goru — Digital Security d.o.o.',
      'hero.title': 'Svemirska tehnologija za automatsko gašenje požara.',
      'hero.lead':
        '<strong>FirePro®</strong> je revolucionarna tehnologija kondenzovanog aerosola (<em>FPC</em>) preuzeta iz svemirskog programa. Pouzdano štiti ključna sredstva prestižnih korisnika u preko <strong>110 zemalja</strong> — bez oduzimanja kiseonika i bez oštećenja opreme.',
      'hero.ctaPrimary': 'Zatražite konsultaciju',
      'hero.ctaSecondary': 'Istražite tehnologiju',
      'hero.spec1': 'Patentirana FPC smjesa',
      'hero.spec2': 'Bez boca pod pritiskom',
      'hero.spec3': '15+ god. vijek trajanja',
      'metrics.m1': 'Zemalja širom svijeta',
      'metrics.v2': '15+ god.',
      'metrics.m2': 'Komercijalne primjene',
      'metrics.m3': 'Oduzimanja kiseonika',
      'metrics.m4': 'Zamjena za zabranjeni Halon i FM-200',
      'pillars.eyebrow': 'Ključne prednosti',
      'pillars.title': 'Zašto FirePro?',
      'pillars.intro':
        'Svake godine vatra uzrokuje gubitke ljudskih života i materijalne štete mjerene u milijardama. Modularne, unaprijed projektovane FirePro jedinice efikasno štite konvencionalne i specijalne objekte.',
      'pillars.p1.title': 'Ne oduzima kiseonik',
      'pillars.p1.text':
        'Potpuno bezbjedan za ljude u zaštićenom prostoru. Za razliku od CO₂ sistema koji guše plamen smanjenjem kiseonika ispod 15%, FirePro prekida hemijsku lančanu reakciju gorenja.',
      'pillars.p1.key': 'O₂ NIVO',
      'pillars.p1.val': '20.9% Očuvano',
      'pillars.p2.title': 'Nije škodljiv za okolinu i čovjeka',
      'pillars.p2.text':
        'Efikasna i ekološki čista zamjena za zabranjeni Halon i halokarbonske plinove (FM-200, FE-13, FE-25). Bez uticaja na ozonski omotač i bez efekta staklene bašte.',
      'pillars.p3.title': 'Bez štete po opremu i bez ostataka',
      'pillars.p3.text':
        'Ne izaziva koroziju niti termalni šok na osjetljivoj elektronici, serverima, elektro-ormarima ili industrijskim mašinama — omogućavajući brz povratak u rad bez skupog čišćenja.',
      'pillars.p3.key': 'KOROZIVNOST',
      'pillars.p3.val': 'Nema ostataka',
      'tech.eyebrow': 'Tehnologija kondenzovanog aerosola',
      'tech.title': 'Šta je FirePro aerosol?',
      'tech.p1':
        'Aerosol čine čestice veličine od nekoliko mikrometara (<span class="mono-inline">10⁻⁶ m</span>) do nekoliko nanometara (<span class="mono-inline">10⁻⁹ m</span>), raspršene u vazduhu u obliku fine magle. Osnovni sastojak FirePro aerosola su prirodni kalijevi spojevi — patentirana čvrsta smjesa <span class="mono-inline">FirePro Compound (FPC)</span>.',
      'tech.p2':
        'Još u 15. vijeku kalijeve soli korišćene su u Njemačkoj kao efikasno sredstvo za gašenje. Sredinom 20. vijeka jedan od vodećih svjetskih instituta za svemirsku tehnologiju razvio je čvrstu materiju na bazi kalijevih soli koja se aktivacijom transformiše u brzo ekspandirajući aerosol za gašenje požara.',
      'tech.p3':
        'Od <strong>2010. godine u Evropskoj uniji zabranjena je upotreba svih halokarbonskih plinova</strong> u sistemima za gašenje, što kondenzovani aerosol čini jedinim dugoročno održivim, kompaktnim i ekonomičnim izborom bez cjevovoda i boca pod pritiskom.',
      'comp.title': 'FirePro FPC vs. Konvencionalni sistemi',
      'comp.sub': 'Izaberite sistem za direktno tehničko poređenje:',
      'comp.tabWater': 'Voda',
      'comp.colCriteria': 'Kriterijum',
      'comp.r1': 'Bez cjevovoda i visokog pritiska',
      'comp.y1': 'Da ✓',
      'comp.r2': 'Očuvan nivo kiseonika (bezbjednost ljudi)',
      'comp.r3': 'Sigurnost za elektroniku i mašine',
      'comp.y3': 'Bez oštećenja ✓',
      'comp.r4': 'Ugradnja, prostor i održavanje',
      'comp.y4': 'Modularno, 15+ god. ✓',
      'comp.r5': 'Ekološka usklađenost (EU propisi)',
      'sectors.eyebrow': 'Sektori primjene',
      'sectors.title': 'Primjena u ključnim industrijama',
      'sectors.intro':
        'Kompaktne i modularne FirePro jedinice projektuju se za prostore od pojedinačnih elektro-ormara do velikih mašinskih sala i industrijskih postrojenja.',
      'sectors.s1.tag': '01 / POMORSTVO',
      'sectors.s1.title': 'Zaštita plovila',
      'sectors.s1.text':
        'Mašinski prostori jahti, brodova, radnih plovila i marinskih instalacija uz vrhunske pomorske sertifikate (DNV, RINA, MCA, MED Wheelmark).',
      'sectors.s2.tag': '02 / IT & ENERGETIKA',
      'sectors.s2.title': 'Zaštita elektronike',
      'sectors.s2.text':
        'Server sale, data centri, elektro-ormari, trafo-stanice i telekomunikacioni čvorovi bez rizika od kratkog spoja ili korozije.',
      'sectors.s3.tag': '03 / TRANSPORT',
      'sectors.s3.title': 'Vozovi i transport',
      'sectors.s3.text':
        'Lokomotive, motorni i baterijski prostori, autobusi, rudarska i specijalna vozila otporna na vibracije i ekstremne uslove.',
      'sectors.s4.tag': '04 / INDUSTRIJA',
      'sectors.s4.title': 'Zaštita u industriji',
      'sectors.s4.text':
        'Proizvodni pogoni, turbine, skladišta zapaljivih materijala, vjetroturbine i specijalno projektovani industrijski objekti.',
      'sectors.cta': 'Zatražite procjenu →',
      'phases.eyebrow': 'Hemijski princip gašenja',
      'phases.title': 'Prekid lančane reakcije kroz 4 faze',
      'phases.lead':
        'Za gorenje su potrebna četiri faktora: <strong>Kiseonik</strong>, <strong>Goriva materija</strong>, <strong>Izvor topline</strong> i <strong>Hemijska lančana reakcija</strong>. Umjesto gušenja ili hlađenja vodom, FirePro prekida hemijsku lančanu reakciju vezivanjem slobodnih radikala na molekularnom nivou.',
      'phases.t1': 'Kiseonik',
      'phases.t2': 'Goriva materija',
      'phases.t3': 'Izvor topline',
      'phases.t4': 'Lančana reakcija <em>← FirePro prekida</em>',
      'phases.f1.idx': '01 / Faza 1',
      'phases.f1.title': 'Nastanak požara',
      'phases.f1.text':
        'Kod tipičnog požara atomi i nestabilni slobodni radikali (O, H, OH) stupaju u hemijske reakcije uz prisustvo kiseonika, održavajući proces gorenja sve dok se ne iscrpi gorivo ili ne prekine reakcija.',
      'phases.f2.idx': '02 / Faza 2',
      'phases.f2.title': 'Aktivacija generatora',
      'phases.f2.text':
        'Prilikom aktivacije FirePro generatora aerosola, čvrsta patentirana FPC smjesa pretvara se u kondenzovani aerosol čiji sadržaj u većini čine kalijeve soli (K₂CO₃), uz H₂O, N₂ i CO₂.',
      'phases.f3.idx': '03 / Faza 3',
      'phases.f3.title': '3D raspršivanje aerosola',
      'phases.f3.text':
        'Plinovita svojstva mikronskih 3D čestica olakšavaju i ubrzavaju ravnomjernu raspodjelu prostorom putem prirodnog strujanja. Visok odnos površine djelovanja i mase dramatično povećava efikasnost.',
      'phases.f4.idx': '04 / Faza 4',
      'phases.f4.title': 'Prekid gorenja',
      'phases.f4.text':
        'U reakciji sa plamenom molekuli kalijevih soli K₂CO₃ oslobađaju kalijeve radikale (K*). Oni se vezuju za hidroksilne radikale stvarajući stabilan negorivi spoj (KOH) — gaseći požar bez oduzimanja kiseonika.',
      'phases.prev': '← Prethodna',
      'phases.next': 'Sljedeća →',
      'phases.counterLabel': 'Faza',
      'video.eyebrow': 'Video prezentacija',
      'video.title': 'FirePro® u praksi',
      'video.intro':
        'Pogledajte 3D presjek FirePro generatora, načine aktivacije u elektro-ormarima i primjere zaštite kritične infrastrukture.',
      'video.v1.tag': '01 / 3D PRESJEK',
      'video.v1.title': 'Unutrašnjost generatora i transformacija FPC smjese',
      'video.v1.modalTitle': 'Unutrašnjost FP-100SD generatora i transformacija FPC smjese',
      'video.v1.text':
        'Detaljan 3D prikaz razvodnog postrojenja i mašinskog prostora: kako čvrsta patentirana FPC smjesa za nekoliko sekundi prelazi u efikasan aerosol kalijevih soli.',
      'video.v2.tag': '02 / KONFIGURACIJA',
      'video.v2.title': 'Aktivacija i konfiguracija za kontrolne ormare',
      'video.v2.modalTitle': 'Električna i termalna aktivacija u elektro-ormarima',
      'video.v2.text':
        'Pregled električne aktivacije (SE serija), FirePro termalnog bulb aktivatora i modularnog raspona jedinica (od FP-12 do FP-500) za kompaktne prostore.',
      'video.v3.tag': '03 / KRITIČNA OPREMA',
      'video.v3.title': 'Zaštita elektro-ormara i kontinuitet rada',
      'video.v3.modalTitle': 'Zaštita elektro-ormara i kontinuitet proizvodnje',
      'video.v3.text':
        'Naizgled običan elektro-ormar često kontroliše čitavu proizvodnu liniju i napajanje objekta. FirePro štiti ključne komponente bez oštećenja i bez zastoja.',
      'video.v3.cta': 'Pogledaj video (00:23) →',
      'video.v4.tag': '04 / ZAŠTO FIREPRO',
      'video.v4.title': 'Čist, sertifikovan i održiv sistem gašenja',
      'video.v4.modalTitle': 'Zašto izabrati FirePro®?',
      'video.v4.text':
        'Kratki pregled zašto je FirePro® izbor broj jedan za savremene bezbjednosne i ekološke standarde u preko 110 zemalja širom svijeta.',
      'video.v4.cta': 'Pogledaj video (00:29) →',
      'certs.eyebrow': 'Verifikovan kvalitet',
      'certs.title': 'Međunarodni sertifikati i standardi',
      'certs.intro':
        'FirePro sistemi su testirani i sertifikovani u skladu sa najstrožim međunarodnim standardima i zahtjevima nadležnih svjetskih institucija.',
      'certs.caption':
        'Zvanična lista međunarodnih sertifikata, testova i nadležnih organa koji su sertifikovali FirePro® sisteme.',
      'contact.eyebrow': 'Kontakt',
      'contact.heading': 'Ekskluzivni distributer FirePro proizvoda za Crnu Goru',
      'contact.sub':
        'Kontaktirajte naš inženjerski tim u Podgorici za proračun sistema, tehničku dokumentaciju ili izlazak na teren.',
      'contact.companyLabel': 'Kompanija',
      'contact.addressLabel': 'Adresa',
      'contact.addressValue': 'Ul. Marka Miljanova 30, 81000 Podgorica, Crna Gora',
      'contact.hoursLabel': 'Radno vrijeme',
      'contact.hoursValue': 'Pon – Sub, 08:00 – 17:00',
      'form.title': 'Pošaljite upit za tehničku konsultaciju',
      'form.sub':
        'Opišite objekat, vrstu opreme ili okvirnu zapreminu prostora (m³) — odgovaramo u najkraćem roku.',
      'form.nameLabel': 'Ime i prezime',
      'form.namePlaceholder': 'Marko Marković',
      'form.companyLabel': 'Naziv firme / Sektor',
      'form.companyPlaceholder': 'Naziv kompanije ili sektor',
      'form.emailLabel': 'Email adresa',
      'form.emailPlaceholder': 'ime@kompanija.me',
      'form.msgLabel': 'Vaša poruka',
      'form.msgPlaceholder': 'Opišite objekat, opremu ili zapreminu prostora koju želite zaštititi...',
      'form.submit': 'Pošaljite upit',
      'form.sending': 'Slanje upita...',
      'form.errRequired': 'Molimo popunite sva obavezna polja označena zvjezdicom (*).',
      'form.errEmail': 'Molimo unesite ispravnu e-mail adresu.',
      'form.success': 'Hvala! Vaš upit je uspješno poslat timu Digital Security d.o.o. Javićemo vam se u najkraćem roku.',
      'form.errGeneric': 'Došlo je do greške pri slanju. Molimo pokušajte ponovo.',
      'footer.copy': '© 2026 Digital Security d.o.o. Podgorica. Ekskluzivni distributer FirePro® sistema za Crnu Goru.',
      comparison: {
        co2: {
          label: 'CO₂ sistemi',
          pressure: 'Boce pod visokim pritiskom',
          oxygen: 'Smanjuje O₂ ispod 15%',
          equipment: 'Rizik termalnog šoka',
          install: 'Teška infrastruktura i atesti',
          eco: 'Gas staklene bašte',
        },
        voda: {
          label: 'Vodeni / Sprinkler',
          pressure: 'Pumpe, rezervoari i cjevovod',
          oxygen: 'Očuvan nivo kiseonika',
          equipment: 'Trajno oštećuje elektroniku',
          install: 'Zahtjevna montaža i odvodnja',
          eco: 'Otpadna zagađena voda',
        },
        halokarboni: {
          label: 'Halokarboni (FM-200)',
          pressure: 'Boce pod pritiskom i razvod',
          oxygen: 'Ograničena izloženost',
          equipment: 'Termički produkti raspadanja',
          install: 'Visoki troškovi punjenja',
          eco: 'Zabranjeno u EU od 2010.',
        },
      },
      sectorPrefill: {
        s1: 'Zaštita plovila',
        s2: 'Zaštita elektronike',
        s3: 'Vozovi i transport',
        s4: 'Zaštita u industriji',
      },
    },
    en: {
      metaTitle: 'FirePro® Montenegro — Digital Security d.o.o. Podgorica | Condensed Aerosol Fire Suppression',
      skip: 'Skip to main content',
      'brand.country': 'Montenegro',
      'nav.advantages': 'Advantages',
      'nav.technology': 'Technology',
      'nav.applications': 'Applications',
      'nav.principle': 'How It Works',
      'nav.video': 'Videos',
      'nav.certs': 'Certifications',
      'nav.contact': 'Contact',
      'nav.cta': 'Request a Quote',
      'hero.eyebrow': 'Exclusive Distributor for Montenegro — Digital Security d.o.o.',
      'hero.title': 'Space-age technology for automatic fire suppression.',
      'hero.lead':
        '<strong>FirePro®</strong> is a revolutionary condensed aerosol technology (<em>FPC</em>) derived from aerospace research. Trusted to protect critical assets across <strong>110+ countries</strong> — without depleting oxygen or damaging sensitive equipment.',
      'hero.ctaPrimary': 'Request Consultation',
      'hero.ctaSecondary': 'Explore Technology',
      'hero.spec1': 'Patented FPC Compound',
      'hero.spec2': 'No Pressurized Cylinders',
      'hero.spec3': '15+ Year Service Life',
      'metrics.m1': 'Countries worldwide',
      'metrics.v2': '15+ yrs',
      'metrics.m2': 'Commercial track record',
      'metrics.m3': 'Oxygen depletion',
      'metrics.m4': 'Replacement for banned Halon & FM-200',
      'pillars.eyebrow': 'Core Advantages',
      'pillars.title': 'Why FirePro?',
      'pillars.intro':
        'Every year fire causes devastating loss of life and billions in property damage. Modular, pre-engineered FirePro units reliably protect both conventional and specialized facilities.',
      'pillars.p1.title': 'Does Not Deplete Oxygen',
      'pillars.p1.text':
        'Completely safe for personnel in protected areas. Unlike CO₂ systems that suffocate flames by dropping oxygen below 15%, FirePro interrupts the chemical chain reaction of fire.',
      'pillars.p1.key': 'O₂ LEVEL',
      'pillars.p1.val': '20.9% Preserved',
      'pillars.p2.title': 'Safe for People & Environment',
      'pillars.p2.text':
        'An effective, eco-friendly alternative to banned Halon and halocarbon gases (FM-200, FE-13, FE-25). Zero ozone depletion potential and zero global warming impact.',
      'pillars.p3.title': 'Zero Equipment Damage or Residue',
      'pillars.p3.text':
        'Causes no corrosion or thermal shock to sensitive electronics, servers, electrical panels, or industrial machinery — enabling rapid operational recovery without costly cleanup.',
      'pillars.p3.key': 'CORROSIVITY',
      'pillars.p3.val': 'No Residue',
      'tech.eyebrow': 'Condensed Aerosol Technology',
      'tech.title': 'What is FirePro Aerosol?',
      'tech.p1':
        'Aerosol consists of microparticles ranging from a few micrometers (<span class="mono-inline">10⁻⁶ m</span>) down to nanometers (<span class="mono-inline">10⁻⁹ m</span>), dispersed evenly through the air. The core ingredient of FirePro aerosol is natural potassium salts — the patented solid <span class="mono-inline">FirePro Compound (FPC)</span>.',
      'tech.p2':
        'Potassium salts have been recognized since the 15th century as an effective fire extinguishing agent. In the mid-20th century, leading aerospace researchers developed a solid potassium-salt compound that transforms upon activation into a rapidly expanding fire-extinguishing aerosol.',
      'tech.p3':
        'Since <strong>2010, the European Union has banned all halocarbon gases</strong> in fire suppression systems, making condensed aerosol the proven, compact, and sustainable choice without piping networks or high-pressure cylinders.',
      'comp.title': 'FirePro FPC vs. Conventional Systems',
      'comp.sub': 'Select a system for a direct technical comparison:',
      'comp.tabWater': 'Water',
      'comp.colCriteria': 'Criterion',
      'comp.r1': 'No piping or high-pressure vessels',
      'comp.y1': 'Yes ✓',
      'comp.r2': 'Preserved oxygen level (life safety)',
      'comp.r3': 'Safety for electronics & machinery',
      'comp.y3': 'No Damage ✓',
      'comp.r4': 'Installation, footprint & maintenance',
      'comp.y4': 'Modular, 15+ yrs ✓',
      'comp.r5': 'Environmental compliance (EU rules)',
      'sectors.eyebrow': 'Application Sectors',
      'sectors.title': 'Applications Across Key Industries',
      'sectors.intro':
        'Compact, modular FirePro units are engineered for enclosures ranging from individual electrical cabinets to large marine engine rooms and industrial plants.',
      'sectors.s1.tag': '01 / MARINE',
      'sectors.s1.title': 'Marine & Yacht Protection',
      'sectors.s1.text':
        'Engine rooms of yachts, vessels, workboats, and marine installations backed by leading maritime approvals (DNV, RINA, MCA, MED Wheelmark).',
      'sectors.s2.tag': '02 / IT & POWER',
      'sectors.s2.title': 'Electronics & Data Centers',
      'sectors.s2.text':
        'Server rooms, data centers, switchgear cabinets, transformers, and telecom hubs with zero risk of short circuits or corrosion.',
      'sectors.s3.tag': '03 / TRANSPORT',
      'sectors.s3.title': 'Rail & Heavy Transport',
      'sectors.s3.text':
        'Locomotives, engine and battery compartments, buses, mining, and specialty vehicles built for vibration and harsh environments.',
      'sectors.s4.tag': '04 / INDUSTRIAL',
      'sectors.s4.title': 'Industrial Protection',
      'sectors.s4.text':
        'Manufacturing lines, turbines, flammable storage rooms, wind turbines, and custom-engineered industrial facilities.',
      'sectors.cta': 'Request Assessment →',
      'phases.eyebrow': 'Chemical Suppression Principle',
      'phases.title': 'Interrupting the Chain Reaction in 4 Phases',
      'phases.lead':
        'Fire requires four elements: <strong>Oxygen</strong>, <strong>Fuel</strong>, <strong>Heat Source</strong>, and a <strong>Chemical Chain Reaction</strong>. Rather than starving oxygen or flooding with water, FirePro interrupts the free-radical chain reaction at the molecular level.',
      'phases.t1': 'Oxygen',
      'phases.t2': 'Fuel Source',
      'phases.t3': 'Heat Source',
      'phases.t4': 'Chain Reaction <em>← Interrupted by FirePro</em>',
      'phases.f1.idx': '01 / Phase 1',
      'phases.f1.title': 'Fire Ignition',
      'phases.f1.text':
        'In a typical fire, unstable free radicals (O, H, OH) sustain continuous oxidation in the presence of oxygen until fuel is exhausted or the reaction is broken.',
      'phases.f2.idx': '02 / Phase 2',
      'phases.f2.title': 'Generator Activation',
      'phases.f2.text':
        'Upon activation of the FirePro aerosol generator, the solid patented FPC compound transforms into condensed aerosol composed primarily of potassium salts (K₂CO₃), plus H₂O, N₂, and CO₂.',
      'phases.f3.idx': '03 / Phase 3',
      'phases.f3.title': '3D Aerosol Dispersion',
      'phases.f3.text':
        'The gas-like 3D behavior of micron-sized particles ensures rapid, uniform flooding of the entire protected volume, achieving exceptional extinguishing efficiency per unit mass.',
      'phases.f4.idx': '04 / Phase 4',
      'phases.f4.title': 'Flame Extinction',
      'phases.f4.text':
        'Reacting with the flame, K₂CO₃ molecules release potassium radicals (K*) that bind hydroxyl radicals into stable non-combustible compounds (KOH) — extinguishing fire without depleting oxygen.',
      'phases.prev': '← Previous',
      'phases.next': 'Next →',
      'phases.counterLabel': 'Phase',
      'video.eyebrow': 'Video Showcase',
      'video.title': 'FirePro® in Action',
      'video.intro':
        'Explore a 3D cutaway of the FirePro generator, activation configurations for electrical cabinets, and real-world critical asset protection.',
      'video.v1.tag': '01 / 3D CUTAWAY',
      'video.v1.title': 'Inside the Generator & FPC Transformation',
      'video.v1.modalTitle': 'Inside the FP-100SD Generator & FPC Compound Transformation',
      'video.v1.text':
        'Detailed 3D cutaway for switchgear and engine rooms: see how the solid patented FPC compound converts within seconds into an effective potassium carbonate aerosol.',
      'video.v2.tag': '02 / CONFIGURATION',
      'video.v2.title': 'Activation & Configuration for Control Cabinets',
      'video.v2.modalTitle': 'Electrical & Thermal Activation for Control Cabinets',
      'video.v2.text':
        'Overview of electrical activation (SE series), the FirePro Bulb Thermal Activator, and the modular unit range (FP-12 to FP-500) for compact enclosures.',
      'video.v3.tag': '03 / CRITICAL ASSETS',
      'video.v3.title': 'Electrical Cabinet & Continuity Protection',
      'video.v3.modalTitle': 'Electrical Cabinet Protection & Operational Continuity',
      'video.v3.text':
        'A single electrical cabinet often controls an entire production line and facility power. FirePro safeguards critical assets without damage or costly downtime.',
      'video.v3.cta': 'Watch video (00:23) →',
      'video.v4.tag': '04 / WHY FIREPRO',
      'video.v4.title': 'Cleaner, Certified & Sustainable Suppression',
      'video.v4.modalTitle': 'Why Choose FirePro®?',
      'video.v4.text':
        'A concise overview of why FirePro® is the trusted fire suppression standard for modern safety and sustainability across 110+ countries worldwide.',
      'video.v4.cta': 'Watch video (00:29) →',
      'certs.eyebrow': 'Verified Quality',
      'certs.title': 'International Certifications & Standards',
      'certs.intro':
        'FirePro systems are independently tested and certified in compliance with the strictest international standards and regulatory authorities worldwide.',
      'certs.caption':
        'Official roster of international certifications, tests, and regulatory authorities certifying FirePro® systems.',
      'contact.eyebrow': 'Contact',
      'contact.heading': 'Exclusive Distributor of FirePro Products for Montenegro',
      'contact.sub':
        'Reach out to our engineering team in Podgorica for system sizing, technical documentation, or an on-site assessment.',
      'contact.companyLabel': 'Company',
      'contact.addressLabel': 'Address',
      'contact.addressValue': '30 Marka Miljanova St., 81000 Podgorica, Montenegro',
      'contact.hoursLabel': 'Working Hours',
      'contact.hoursValue': 'Mon – Sat, 08:00 – 17:00',
      'form.title': 'Request a Technical Consultation',
      'form.sub':
        'Describe your facility, equipment type, or approximate room volume (m³) — we respond promptly.',
      'form.nameLabel': 'Full Name',
      'form.namePlaceholder': 'John Smith',
      'form.companyLabel': 'Company / Sector',
      'form.companyPlaceholder': 'Company name or industry sector',
      'form.emailLabel': 'Email Address',
      'form.emailPlaceholder': 'name@company.com',
      'form.msgLabel': 'Your Message',
      'form.msgPlaceholder': 'Describe the facility, equipment, or enclosure volume you need to protect...',
      'form.submit': 'Send Inquiry',
      'form.sending': 'Sending inquiry...',
      'form.errRequired': 'Please fill in all required fields marked with an asterisk (*).',
      'form.errEmail': 'Please enter a valid email address.',
      'form.success': 'Thank you! Your inquiry has been sent to Digital Security d.o.o. We will get back to you shortly.',
      'form.errGeneric': 'Something went wrong while sending. Please try again.',
      'footer.copy': '© 2026 Digital Security d.o.o. Podgorica. Exclusive distributor of FirePro® systems for Montenegro.',
      comparison: {
        co2: {
          label: 'CO₂ Systems',
          pressure: 'High-pressure cylinders',
          oxygen: 'Drops O₂ below 15%',
          equipment: 'Thermal shock risk',
          install: 'Heavy piping & inspections',
          eco: 'Greenhouse gas',
        },
        voda: {
          label: 'Water / Sprinkler',
          pressure: 'Pumps, tanks & piping',
          oxygen: 'Oxygen level preserved',
          equipment: 'Destroys electronics',
          install: 'Complex install & drainage',
          eco: 'Contaminated runoff water',
        },
        halokarboni: {
          label: 'Halocarbons (FM-200)',
          pressure: 'Pressurized tanks & piping',
          oxygen: 'Restricted occupancy',
          equipment: 'Thermal decomposition byproducts',
          install: 'High refilling costs',
          eco: 'Banned in EU since 2010',
        },
      },
      sectorPrefill: {
        s1: 'Marine & Yacht Protection',
        s2: 'Electronics & Data Centers',
        s3: 'Rail & Heavy Transport',
        s4: 'Industrial Protection',
      },
    },
  };

  let currentLang = 'cnr';
  let activeCompareKey = 'co2';
  let activePhase = 1;

  function t(key) {
    return (i18n[currentLang] && i18n[currentLang][key]) || i18n.cnr[key] || '';
  }

  /* 1. Mobile Navigation Drawer */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.hidden = !open;
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    });
  }

  /* 2. Active Navigation Scroll Spy (single active item, none at hero top) */
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const observedSections = navLinks
    .map((link) => {
      const id = link.getAttribute('href')?.slice(1);
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  function updateActiveNav() {
    const scrollMarker = window.scrollY + 140;
    let activeId = '';
    for (const sec of observedSections) {
      if (scrollMarker >= sec.offsetTop) {
        activeId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', Boolean(activeId) && link.getAttribute('href') === '#' + activeId);
    });
  }

  if (observedSections.length) {
    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          updateActiveNav();
          ticking = false;
        });
      },
      { passive: true }
    );
    updateActiveNav();
  }

  /* 3. Interactive Technical Comparison Tabs (FirePro FPC vs CO2 / Water / FM-200) */
  const tabs = document.querySelectorAll('.comp-tab');
  const colLabel = document.getElementById('compare-col-label');
  const compTable = document.getElementById('comparison-table');

  function renderComparison(key) {
    activeCompareKey = key;
    const dict = i18n[currentLang].comparison;
    const data = dict[key];
    if (!data || !compTable) return;

    tabs.forEach((tab) => {
      const active = tab.getAttribute('data-compare') === key;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    if (colLabel) colLabel.textContent = data.label;
    Object.entries(data).forEach(([field, text]) => {
      if (field === 'label') return;
      const cell = compTable.querySelector('[data-field="' + field + '"]');
      if (cell) cell.textContent = text;
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-compare');
      if (key) renderComparison(key);
    });
  });

  /* 4. Interactive 4-Phase Chemical Extinguishing Stepper */
  const phaseCards = Array.from(document.querySelectorAll('.phase-card'));
  const progressFill = document.getElementById('phase-progress-fill');
  const phaseCounter = document.getElementById('phase-counter');
  const prevBtn = document.getElementById('phase-prev');
  const nextBtn = document.getElementById('phase-next');

  function setActivePhase(step) {
    const clamped = ((step - 1 + phaseCards.length) % phaseCards.length) + 1;
    activePhase = clamped;
    phaseCards.forEach((card) => {
      const idx = Number(card.getAttribute('data-phase'));
      card.classList.toggle('is-active', idx === activePhase);
    });
    if (progressFill) {
      progressFill.style.width = (activePhase / phaseCards.length) * 100 + '%';
    }
    if (phaseCounter) {
      phaseCounter.textContent = t('phases.counterLabel') + ' ' + activePhase + ' / ' + phaseCards.length;
    }
  }

  phaseCards.forEach((card) => {
    const activate = () => setActivePhase(Number(card.getAttribute('data-phase')));
    card.addEventListener('click', activate);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  });

  if (prevBtn) prevBtn.addEventListener('click', () => setActivePhase(activePhase - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => setActivePhase(activePhase + 1));

  /* 5. Sector "Request Assessment" Quick Prefill */
  const firmaInput = document.getElementById('firma');
  document.querySelectorAll('.sector-link[data-sector-key]').forEach((link) => {
    link.addEventListener('click', () => {
      const key = link.getAttribute('data-sector-key');
      const sector = (key && i18n[currentLang].sectorPrefill[key]) || link.getAttribute('data-sector');
      if (firmaInput && sector && !firmaInput.value.trim()) {
        firmaInput.value = sector;
      }
    });
  });

  /* 6. Contact Form Submission (HostGator index.php + ModSecurity-safe URLSearchParams) */
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const statusBox = document.getElementById('form-status');
  const formLangInput = document.getElementById('form-lang');

  function showStatus(type, textMessage) {
    if (!statusBox) return;
    statusBox.className = 'form-status is-' + type;
    statusBox.textContent = textMessage;
    statusBox.hidden = false;
  }

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const ime = (contactForm.ime?.value || '').trim();
      const firma = (contactForm.firma?.value || '').trim();
      const email = (contactForm.email?.value || '').trim();
      const poruka = (contactForm.poruka?.value || '').trim();

      if (!ime || !firma || !email || !poruka) {
        showStatus('error', t('form.errRequired'));
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showStatus('error', t('form.errEmail'));
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = t('form.sending');
      }

      const params = new URLSearchParams();
      params.set('form_action', 'inquiry');
      params.set('lang', currentLang);
      params.set('website', (contactForm.website?.value || '').trim());
      params.set('ime', ime);
      params.set('firma', firma);
      params.set('email', email);
      params.set('poruka', poruka);

      try {
        const response = await fetch(window.location.pathname || '/', {
          method: 'POST',
          credentials: 'same-origin',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
            'X-Requested-With': 'XMLHttpRequest',
          },
          body: params.toString(),
        });

        const contentType = response.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
          const result = await response.json();
          if (result.ok) {
            showStatus('success', result.message || t('form.success'));
            contactForm.reset();
          } else {
            showStatus('error', result.message || t('form.errGeneric'));
          }
        } else {
          contactForm.submit();
          return;
        }
      } catch (_err) {
        contactForm.submit();
        return;
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = t('form.submit');
        }
      }
    });
  }

  /* 7. Video Showcase Cinema Lightbox */
  const videoModal = document.getElementById('video-modal');
  const videoPlayer = document.getElementById('video-modal-player');
  const videoStage = document.getElementById('video-modal-stage');
  const videoModalTitle = document.getElementById('video-modal-title');
  const videoModalTag = document.getElementById('video-modal-tag');
  const videoCloseBtn = document.getElementById('video-modal-close');
  let lastVideoTrigger = null;

  function openVideoModal(trigger) {
    if (!videoModal || !videoPlayer || !videoStage) return;
    const src = trigger.getAttribute('data-video-src');
    const poster = trigger.getAttribute('data-video-poster') || '';
    const vKey = trigger.getAttribute('data-video-key');
    const title = (vKey && t('video.' + vKey + '.modalTitle')) || trigger.getAttribute('data-video-title') || 'FirePro Video';
    const tag = (vKey && t('video.' + vKey + '.tag')) || trigger.getAttribute('data-video-tag') || '';
    const aspect = trigger.getAttribute('data-video-aspect') || '16-9';
    if (!src) return;

    lastVideoTrigger = trigger;
    videoStage.className = 'video-modal-stage video-stage--' + aspect;
    if (videoModalTitle) videoModalTitle.textContent = title;
    if (videoModalTag) videoModalTag.textContent = tag;

    videoPlayer.pause();
    videoPlayer.poster = poster;
    videoPlayer.src = src;
    videoPlayer.load();

    videoModal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (videoCloseBtn) videoCloseBtn.focus();

    const playPromise = videoPlayer.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  }

  function closeVideoModal() {
    if (!videoModal || videoModal.hidden) return;
    if (videoPlayer) {
      videoPlayer.pause();
      videoPlayer.removeAttribute('src');
      videoPlayer.load();
    }
    videoModal.hidden = true;
    document.body.style.overflow = '';
    if (lastVideoTrigger && typeof lastVideoTrigger.focus === 'function') {
      lastVideoTrigger.focus();
    }
  }

  document.querySelectorAll('[data-video-src]').forEach((btn) => {
    btn.addEventListener('click', () => openVideoModal(btn));
  });

  if (videoCloseBtn) {
    videoCloseBtn.addEventListener('click', closeVideoModal);
  }

  if (videoModal) {
    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) closeVideoModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && videoModal && !videoModal.hidden) {
      closeVideoModal();
    }
  });

  /* 8. Language Switcher Engine (ME / ENG + localStorage + ?lang=en URL support) */
  const langButtons = document.querySelectorAll('.lang-btn[data-lang]');

  function applyLanguage(lang, persist) {
    currentLang = lang === 'en' ? 'en' : 'cnr';
    document.documentElement.lang = currentLang;
    document.title = t('metaTitle');

    if (formLangInput) formLangInput.value = currentLang;

    langButtons.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = key ? t(key) : '';
      if (val) el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      const val = key ? t(key) : '';
      if (val) el.innerHTML = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = key ? t(key) : '';
      if (val) el.setAttribute('placeholder', val);
    });

    renderComparison(activeCompareKey);
    setActivePhase(activePhase);

    if (persist) {
      try {
        window.localStorage.setItem('firepro_lang', currentLang);
      } catch (_e) {}
    }
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-lang');
      if (target) applyLanguage(target, true);
    });
  });

  // Resolve initial language from ?lang=en query param or saved preference (default: cnr)
  (function initLanguage() {
    let initial = 'cnr';
    try {
      const urlLang = new URLSearchParams(window.location.search).get('lang');
      if (urlLang && urlLang.toLowerCase().startsWith('en')) {
        initial = 'en';
      } else {
        const saved = window.localStorage.getItem('firepro_lang');
        if (saved === 'en' || saved === 'cnr') initial = saved;
      }
    } catch (_e) {}
    applyLanguage(initial, false);
  })();
})();
