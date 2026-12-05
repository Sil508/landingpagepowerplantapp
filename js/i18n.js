/**
 * PowerPlant landing page — Dutch (default) / English copy.
 */
window.PowerPlantI18n = (() => {
  const STORAGE_KEY = "pp-lang";

  const dict = {
    nl: {
      "meta.title": "PowerPlant — Energiebalans voor je huis",
      "meta.description":
        "PowerPlant is een rekentool: schat opbrengst, verbruik en jaarkosten van zonnepanelen en batterij in voor huishoudens in Nederland.",
      "nav.features": "Functies",
      "nav.pro": "Pro",
      "nav.screenshots": "Screenshots",
      "nav.download": "Download",
      "nav.how": "Hoe het werkt",
      "nav.privacy": "Privacy",
      "nav.lang": "EN",
      "nav.langAria": "Switch to English",
      "hero.headline":
        "Bereken of zonnepanelen en een batterij de moeite waard zijn",
      "hero.lead":
        "PowerPlant is een rekentool: vul je situatie in en krijg een inschatting van opbrengst, verbruik en jaarkosten.",
      "hero.ctaPrimary": "Download PowerPlant",
      "hero.ctaSecondary": "Bekijk functies",
      "features.eyebrow": "Functies",
      "features.title": "Alles voor een heldere energiebalans",
      "features.lead":
        "Van zonnepanelen tot tarieven: één app die productie, verbruik en kosten samenbrengt.",
      "features.solar.title": "Zonnepanelen",
      "features.solar.body":
        "Stel locatie in via GPS of Nederlands adres (PDOK). Bereken maandelijkse opbrengst met Wp, helling, oriëntatie en systeemrendement — met een lokaal Nederland-instralingsraster (afgeleid van PVGIS).",
      "features.usage.title": "Verbruik",
      "features.usage.body":
        "Kies woningtype, bewoners en apparaten. PowerPlant bouwt een realistisch maand- en uurverbruiksprofiel voor jouw huishouden.",
      "features.battery.title": "Batterij",
      "features.battery.body":
        "Voeg opslagcapaciteit toe en zie hoe overtollige zonnestroom thuis blijft in plaats van teruggeleverd te worden.",
      "features.tariffs.title": "Leveranciers & tarieven",
      "features.tariffs.body":
        "Vul inkoop- en teruglevertarieven in plus vaste kosten. Geschikt voor situaties zonder saldering.",
      "features.results.title": "Resultaten",
      "features.results.body":
        "Jaarkosten, zelfvoorzieningsgraad, terugleververgoeding en duidelijke grafieken van energiestroom en maandkosten.",
      "pro.eyebrow": "PowerPlant Pro",
      "pro.title": "Meer mogelijkheden met een eenmalige aankoop",
      "pro.lead":
        "De kern van PowerPlant is gratis. PowerPlant Pro is een eenmalige unlock — geen abonnement — en ondersteunt de verdere ontwikkeling van de app.",
      "pro.nowTitle": "Nu in Pro",
      "pro.now1": "Configuraties opslaan, openen en opnieuw gebruiken.",
      "pro.now2": "Selectie uit batterijmerken en -types met realistische presets.",
      "pro.now3": "Meerdere paneeloriëntaties, bijvoorbeeld oost–west.",
      "pro.now4":
        "Jaarverbruik van woning en apparaten aanpassen, en eigen apparaten toevoegen.",
      "pro.now5": "Dynamische energietarieven.",
      "pro.now6": "Terugverdientijd voor panelen en batterij.",
      "pro.now7": "Vergelijk geen systeem, alleen panelen en panelen plus batterij.",
      "pro.now8":
        "Vergelijk batterijgrootte (5–20 kWh) en zie wanneer groter nauwelijks meer oplevert.",
      "pro.now9": "Selectie uit populaire energieleveranciers.",
      "pro.laterTitle": "Later gepland",
      "pro.later1": "Energiehandelen met de batterij.",
      "pro.later2": "En meer.",
      "screens.eyebrow": "App",
      "screens.title": "Zo ziet PowerPlant eruit",
      "screens.lead":
        "Donkere, overzichtelijke interface — gericht op snelle inzichten in plaats van spreadsheets.",
      "screens.results": "Resultaten",
      "screens.resultsCosts": "Kosten",
      "screens.resultsKpis": "Kerncijfers",
      "screens.solar": "Zonnepanelen",
      "screens.usage": "Verbruik",
      "screens.battery": "Batterij",
      "download.eyebrow": "Download",
      "download.title": "Download PowerPlant",
      "download.lead":
        "Beschikbaar op Google Play en in de App Store. Scan de QR-code of tik erop.",
      "download.play": "Google Play",
      "download.appstore": "App Store",
      "download.playHint": "Scan of tik om te downloaden",
      "download.appstoreHint": "Scan of tik om te downloaden",
      "footer.tagline": "Energiebalans voor Nederlandse huishoudens",
      "footer.how": "Hoe het werkt",
      "footer.privacy": "Privacyverklaring",
      "footer.company": "GenCode Utrecht",
      "footer.rights": "© 2026 GenCode Utrecht",
      "how.meta.title":
        "Zonnepanelen en thuisbatterij berekenen | Hoe PowerPlant werkt",
      "how.meta.description":
        "Schat opbrengst, verbruik, batterij en jaarkosten in voor jouw woning in Nederland. Indicatief — geen live monitoring.",
      "how.back": "← Terug naar PowerPlant",
      "how.title": "Hoe PowerPlant werkt",
      "how.lead":
        "PowerPlant is een rekentool, geen live monitoring-app. Je vult jouw situatie in en krijgt een indicatieve inschatting van zonne-opbrengst, verbruik, batterijgebruik en jaarkosten — zodat je beter kunt beoordelen of zonnepanelen en een thuisbatterij de moeite waard zijn.",
      "how.audience":
        "De app is bedoeld voor huishoudens in Nederland.",
      "how.who.title": "Voor wie is PowerPlant?",
      "how.who.intro": "PowerPlant is handig als je wilt:",
      "how.who.li1":
        "zonnepanelen-opbrengst berekenen voor jouw locatie en dakoriëntatie.",
      "how.who.li2":
        "inschatten wat een thuisbatterij doet voor eigen verbruik en jaarkosten.",
      "how.who.li3":
        "vooraf rekenen zonder slimme meter, omvormer-koppeling of account.",
      "how.who.note":
        "De app vervangt geen installatieadvies of offerte, maar helpt je om sneller een realistisch beeld te vormen.",
      "how.inputs.title": "Wat je invult",
      "how.inputs.li1": "Locatie — via GPS of een Nederlands adres.",
      "how.inputs.li2":
        "Zonnepanelen — vermogen (Wp), helling, oriëntatie en systeemrendement (eventueel meerdere oriëntaties).",
      "how.inputs.li3":
        "Verbruik — woningtype, aantal bewoners en selecteer apparaten, of een aangepast jaarverbruik.",
      "how.inputs.li4":
        "Batterij — capaciteit, bruikbare opslag en rendement.",
      "how.inputs.li5":
        "Tarieven — inkoop- en teruglevertarieven, vaste kosten; ook dynamische tarieven zijn mogelijk.",
      "how.prod.title": "Hoe de zonne-opbrengst wordt berekend",
      "how.prod.p1":
        "PowerPlant gebruikt een lokaal Nederland-instralingsraster (maandgemiddelden), afgeleid van PVGIS (Europese Commissie / JRC). Voor jouw coördinaten zoekt de app de passende stralingsdata op.",
      "how.prod.p2":
        "Daarna berekent de app de verwachte productie uit jouw paneelopstelling (Wp, helling, oriëntatie, rendement). Resultaten zijn gebaseerd op maandgemiddelden, niet op het weer van vandaag.",
      "how.prod.p3":
        "Adreszoeken verloopt via PDOK (Nederlandse overheid).",
      "how.prod.whyTitle": "Waarom maandgemiddelden?",
      "how.prod.whyBody":
        "Voor een beslissing over panelen of een batterij telt vooral het jaarbeeld, niet één zonnige of bewolkte dag. Maandgemiddelden uit klimaatdata zijn daarvoor stabieler dan korte weersvoorspellingen.",
      "how.usage.title": "Hoe verbruik en batterij meedoen",
      "how.usage.p1":
        "Het verbruik volgt een profiel per maand en per uur (basisverbruik plus apparaten).",
      "how.usage.p2":
        "Overtollige zonnestroom kan (als je een batterij invult) eerst worden opgeslagen en later worden gebruikt. Wat overblijft gaat naar het net (teruglevering); tekorten komen van het net (import).",
      "how.costs.title": "Hoe de kosten worden geschat",
      "how.costs.p1":
        "Uit import, export en vaste lasten volgt een indicatief jaarkostenplaatje, plus kerncijfers zoals zelfvoorziening en eigen verbruik van zonnestroom.",
      "how.costs.p2":
        "De berekening werkt met aparte import- en exporttarieven (geen saldering). Netbeheerkosten en vermindering energiebelasting zitten niet in de standaardberekening.",
      "how.costs.whyTitle": "Waarom geen saldering in het model?",
      "how.costs.whyBody":
        "In Nederland stopt saldering in 2027. Door import en export apart te rekenen, zie je duidelijker wat zonnestroom en een batterij doen voor je kosten — ook na het einde van saldering en in scenario’s mét dynamische tarieven.",
      "how.not.title": "Wat PowerPlant niet is",
      "how.not.li1": "Geen koppeling met je slimme meter of omvormer.",
      "how.not.li2": "Geen real-time monitoring van productie of verbruik.",
      "how.not.li3":
        "Geen garantie op werkelijke besparing of terugverdientijd.",
      "how.sources.title": "Bronnen",
      "how.sources.li1":
        "Instraling: PVGIS © European Commission, JRC (via lokaal NL-raster).",
      "how.sources.li2": "Adressen: PDOK Locatieserver.",
      "how.faq.title": "Veelgestelde vragen",
      "how.faq.q1": "Is dit live data?",
      "how.faq.a1":
        "Nee. Het zijn inschattingen op basis van klimaatnormalen en jouw invoer.",
      "how.faq.q2": "Hoe nauwkeurig is de berekening?",
      "how.faq.a2":
        "Indicatief. Echte opbrengst hangt af van schaduw, exacte installatie, gedrag en tarieven. De app geeft een onderbouwd startpunt, geen garantie.",
      "how.faq.q3": "Rekent PowerPlant met saldering?",
      "how.faq.a3":
        "Nee. Saldering stopt in Nederland in 2027. Import en export worden apart gerekend, zodat het effect van panelen en batterij duidelijker blijft.",
      "how.faq.q4": "Kan ik meerdere dakvlakken invoeren?",
      "how.faq.a4":
        "Ja. Je kunt meerdere oriëntaties (dakvlakken) meenemen in de berekening.",
      "how.faq.q5": "Werkt het met dynamische energieprijzen?",
      "how.faq.a5":
        "Ja. Je kunt met dynamische tarieven rekenen naast vaste inkoop- en teruglevertarieven.",
      "how.faq.q6": "Wat heb ik nodig om te starten?",
      "how.faq.a6":
        "Alleen een idee van je locatie, panelen (of plannen), verbruik en eventueel batterij. Geen account, geen meter-koppeling.",
      "how.faq.q7": "Moet ik een account aanmaken?",
      "how.faq.a7": "Nee.",
      "how.faq.q8": "Werkt de app buiten Nederland?",
      "how.faq.a8":
        "Locatie en instraling zijn gericht op Nederland.",
      "how.cta": "Download PowerPlant",
      "privacy.meta.title": "Privacyverklaring — PowerPlant",
      "privacy.meta.description":
        "Privacyverklaring van PowerPlant / GenCode Utrecht.",
      "privacy.back": "← Terug naar PowerPlant",
      "privacy.title": "Privacyverklaring",
      "privacy.updated": "Laatst bijgewerkt: 26 oktober 2026",
      "privacy.intro":
        "Deze privacyverklaring beschrijft hoe GenCode Utrecht persoonsgegevens verwerkt bij het gebruik van de PowerPlant-app en de bijbehorende website (powerplantapp.nl).",
      "privacy.s1.title": "1. Verantwoordelijke",
      "privacy.s1.body":
        "De verwerkingsverantwoordelijke voor de gegevensverwerking is:\nGenCode Utrecht\nGroenedijk 78\n3544 AB Utrecht\nNederland\nContact: support@powerplantapp.nl",
      "privacy.s2.title": "2. Welke gegevens we verwerken",
      "privacy.s2.body":
        "PowerPlant is ontworpen op basis van het principe van minimale gegevensverwerking. Wij verwerken uitsluitend gegevens die technisch noodzakelijk zijn om energie-inschattingen te maken en de app te laten functioneren:",
      "privacy.s2.li1":
        "Locatiegegevens: GPS-coördinaten of een handmatig ingevoerd Nederlands adres, uitsluitend om lokale zonne-instraling en energieproductie te schatten. GPS-coördinaten blijven op jouw apparaat en worden lokaal vergeleken met een meegeleverd Nederland-instralingsraster. Alleen bij adreszoeken wordt de zoektekst naar PDOK gestuurd om coördinaten te bepalen.",
      "privacy.s2.li2":
        "Installatie- en huishoudgegevens: Gegevens die je zelf invult (zoals het vermogen in Wp, de hellingshoek van panelen, je verbruiksprofiel, batterijcapaciteit en energietarieven). Deze blijven op het apparaat.",
      "privacy.s2.li3":
        "Technische opslag op het apparaat: Instellingen, sessiegegevens en je Pro-aankoopstatus worden uitsluitend via lokale opslag op jouw eigen apparaat bewaard.",
      "privacy.s2.li4":
        "Transactiegegevens (Pro-versie): Indien je de Pro-versie aanschaft, wordt de betaling volledig afgehandeld door de app-store van jouw apparaat (Apple App Store of Google Play Store). GenCode Utrecht heeft geen toegang tot jouw bank- of creditcardgegevens.",
      "privacy.s2.note":
        "Wij verplichten je niet om een account aan te maken. Wij verkopen geen persoonsgegevens aan derden. GenCode Utrecht heeft geen eigen backend die jouw locatie of configuratie opslaat.",
      "privacy.s3.title": "3. Doeleinden en grondslag",
      "privacy.s3.body":
        "Wij verwerken jouw gegevens voor de volgende doeleinden en op basis van de volgende AVG-rechtsgrondslagen:",
      "privacy.s3.li1":
        "Uitvoering van de overeenkomst (art. 6 lid 1 onder b AVG): Om de functies en berekeningen van de app te leveren die je zelf opstart.",
      "privacy.s3.li2":
        "Gerechtvaardigd belang (art. 6 lid 1 onder f AVG): Voor het technisch optimaliseren en beveiligen van de website en de app, en om ondersteuning te bieden wanneer je contact met ons opneemt.",
      "privacy.s3.li3":
        "Toestemming (art. 6 lid 1 onder a AVG): Indien van toepassing voor specifieke functies waar je expliciet akkoord voor geeft (zoals het live ophalen van je GPS-locatie). Gegeven toestemming kun je op elk moment weer intrekken via de instellingen van je apparaat.",
      "privacy.s4.title": "4. Delen met derden en internationale doorgifte",
      "privacy.s4.body":
        "De app stuurt geen GPS-coördinaten of installatiegegevens naar GenCode Utrecht. Instralingsberekeningen gebeuren op het apparaat met een lokaal meegeleverd raster. Alleen de volgende, strikt noodzakelijke doorgiften vinden plaats:",
      "privacy.s4.li1":
        "PDOK Locatieserver (Kadaster / Nederlandse overheid): Alleen als je een Nederlands adres zoekt. Dan wordt de zoektekst/adresreferentie verstuurd om coördinaten te bepalen (geocodering).",
      "privacy.s4.li2":
        "PVGIS (Joint Research Centre van de Europese Commissie): Bron van de instralingsnormalen. Die data is vooraf afgeleid en lokaal in de app gebundeld. Tijdens normaal gebruik worden jouw coördinaten niet naar PVGIS gestuurd.",
      "privacy.s4.li3":
        "GitHub Inc. (GitHub Pages): Voor het hosten en tonen van de website powerplantapp.nl. GitHub verwerkt hierbij technische serverlogs (zoals IP-adressen). Omdat GitHub een Amerikaans bedrijf is, worden deze gegevens doorgegeven naar de Verenigde Staten. GitHub waarborgt een passend beschermingsniveau via de EU-U.S. Data Privacy Framework-certificering.",
      "privacy.s4.li4":
        "Google Play / Apple App Store: Bij aankoop of herstel van PowerPlant Pro handelen zij de betaling en aankoopstatus af volgens hun eigen voorwaarden.",
      "privacy.s4.note":
        "Wij gebruiken in de huidige versie van de app en website geen commerciële advertentienetwerken of analytische trackers (zoals Google Analytics).",
      "privacy.s5.title": "5. Bewaartermijn",
      "privacy.s5.body":
        "Locatie- en configuratiegegevens blijven op jouw eigen apparaat staan totdat je deze zelf wist of de app verwijdert. E-mails die je naar onze ondersteuningsservice stuurt, bewaren wij zolang als nodig is om je vraag volledig te beantwoorden en eventuele nazorg te leveren. Daarna worden deze berichten binnen een redelijke termijn verwijderd of geanonimiseerd.",
      "privacy.s6.title": "6. Beveiliging",
      "privacy.s6.body":
        "Wij nemen passende technische en organisatorische maatregelen om jouw gegevens te beschermen. Alle gegevensuitwisseling met externe API's en servers verloopt via streng versleutelde HTTPS-verbindingen. We minimaliseren de data die wordt verzonden tot het absolute minimum dat nodig is voor de werking van de dienst.",
      "privacy.s7.title": "7. Jouw rechten",
      "privacy.s7.body":
        "Onder de AVG heb je verschillende rechten met betrekking tot je persoonsgegevens:",
      "privacy.s7.li1":
        "Recht op inzage, rectificatie of verwijdering van je gegevens.",
      "privacy.s7.li2":
        "Recht op beperking van de verwerking of om bezwaar te maken tegen de verwerking (bijvoorbeeld tegen verwerking op basis van gerechtvaardigd belang).",
      "privacy.s7.li3": "Recht op dataportabiliteit.",
      "privacy.s7.body2":
        "Omdat de meeste gegevens uitsluitend lokaal op jouw telefoon staan, kun je het recht op verwijdering en inzage grotendeels zelf uitoefenen door de app-gegevens te wissen of de app te deinstalleren. Voor overige vragen of verzoeken kun je contact met ons opnemen via support@powerplantapp.nl.",
      "privacy.s7.body3":
        "Je hebt daarnaast altijd het recht om een klacht in te dienen bij de bevoegde privacytoezichthouder, de Nederlandse Autoriteit Persoonsgegevens.",
      "privacy.s8.title": "8. Kinderen",
      "privacy.s8.body":
        "PowerPlant is niet specifiek gericht op kinderen onder de 16 jaar. Wij verzamelen niet bewust gegevens van minderjarigen.",
      "privacy.s9.title": "9. Website-specifieke informatie",
      "privacy.s9.body":
        "Onze website powerplantapp.nl slaat jouw taalvoorkeur lokaal op in je browser via localStorage zodat de website de volgende keer in de juiste taal opent. Wij plaatsen geen trackingcookies of marketingcookies van derden.",
      "privacy.s10.title": "10. Wijzigingen",
      "privacy.s10.body":
        "Wij kunnen deze privacyverklaring van tijd tot tijd aanpassen, bijvoorbeeld wanneer de app updates krijgt of wanneer wetgeving verandert. De datum bovenaan deze pagina geeft aan wanneer de laatste wijziging heeft plaatsgevonden. Bij ingrijpende wijzigingen zullen we dit duidelijk vermelden op de website of via een notificatie in de app.",
      "privacy.s11.title": "11. Contact",
      "privacy.s11.body":
        "Voor vragen, opmerkingen of verzoeken omtrent jouw privacy kun je contact opnemen met:\nGenCode Utrecht\nGroenedijk 78\n3544 AB Utrecht\nNederland\nE-mail: support@powerplantapp.nl",
    },
    en: {
      "meta.title": "PowerPlant — Home energy balance",
      "meta.description":
        "PowerPlant is a calculation tool: estimate solar production, usage and annual costs of panels and battery for households in the Netherlands.",
      "nav.features": "Features",
      "nav.pro": "Pro",
      "nav.screenshots": "Screenshots",
      "nav.download": "Download",
      "nav.how": "How it works",
      "nav.privacy": "Privacy",
      "nav.lang": "NL",
      "nav.langAria": "Schakel naar Nederlands",
      "hero.headline":
        "Calculate whether solar panels and a battery are worth it",
      "hero.lead":
        "PowerPlant is a calculation tool: enter your situation and get an estimate of production, usage and annual costs.",
      "hero.ctaPrimary": "Download PowerPlant",
      "hero.ctaSecondary": "Explore features",
      "features.eyebrow": "Features",
      "features.title": "Everything for a clear energy balance",
      "features.lead":
        "From solar panels to tariffs: one app that brings production, usage and costs together.",
      "features.solar.title": "Solar panels",
      "features.solar.body":
        "Set location via GPS or a Dutch address (PDOK). Calculate monthly yield from Wp, tilt, orientation and system efficiency — using a local Netherlands irradiance grid (derived from PVGIS).",
      "features.usage.title": "Usage",
      "features.usage.body":
        "Choose house type, residents and appliances. PowerPlant builds a realistic monthly and hourly usage profile for your household.",
      "features.battery.title": "Battery",
      "features.battery.body":
        "Add storage capacity and see how surplus solar stays at home instead of being exported to the grid.",
      "features.tariffs.title": "Suppliers & tariffs",
      "features.tariffs.body":
        "Enter import and export rates plus fixed monthly costs. Built for situations without net metering (saldering).",
      "features.results.title": "Results",
      "features.results.body":
        "Annual cost, self-sufficiency, export credit and clear charts of energy flow and monthly costs.",
      "pro.eyebrow": "PowerPlant Pro",
      "pro.title": "More options with a one-time purchase",
      "pro.lead":
        "The core of PowerPlant is free. PowerPlant Pro is a one-time unlock — no subscription — and supports further development of the app.",
      "pro.nowTitle": "Included in Pro now",
      "pro.now1": "Save, open and reuse configurations.",
      "pro.now2": "Choose battery brands and types with realistic presets.",
      "pro.now3": "Multiple panel orientations, for example east–west.",
      "pro.now4":
        "Customize yearly household and appliance usage, and add your own appliances.",
      "pro.now5": "Dynamic energy rates.",
      "pro.now6": "Payback calculation for panels and battery.",
      "pro.now7": "Compare no system, panels only, and panels plus battery.",
      "pro.now8":
        "Compare battery size (5–20 kWh) and see when bigger barely pays more.",
      "pro.now9": "Select from popular energy suppliers.",
      "pro.laterTitle": "Coming later",
      "pro.later1": "Battery energy trading.",
      "pro.later2": "And more.",
      "screens.eyebrow": "App",
      "screens.title": "A look inside PowerPlant",
      "screens.lead":
        "A dark, focused interface — built for quick insight instead of spreadsheets.",
      "screens.results": "Results",
      "screens.resultsCosts": "Costs",
      "screens.resultsKpis": "Key figures",
      "screens.solar": "Solar",
      "screens.usage": "Usage",
      "screens.battery": "Battery",
      "download.eyebrow": "Download",
      "download.title": "Download PowerPlant",
      "download.lead":
        "Available on Google Play and the App Store. Scan or tap the QR code.",
      "download.play": "Google Play",
      "download.appstore": "App Store",
      "download.playHint": "Scan or tap to download",
      "download.appstoreHint": "Scan or tap to download",
      "footer.tagline": "Energy balance for Dutch households",
      "footer.company": "GenCode Utrecht",
      "footer.how": "How it works",
      "footer.privacy": "Privacy Policy",
      "footer.rights": "© 2026 GenCode Utrecht",
      "how.meta.title":
        "Calculate solar panels and home battery | How PowerPlant works",
      "how.meta.description":
        "Estimate solar yield, usage, battery use and annual costs for your home in the Netherlands. Indicative — not live monitoring.",
      "how.back": "← Back to PowerPlant",
      "how.title": "How PowerPlant works",
      "how.lead":
        "PowerPlant is a calculation tool, not a live monitoring app. Enter your setup and get an indicative estimate of solar production, usage, battery use and annual costs — so you can judge whether solar panels and a home battery are worth it.",
      "how.audience":
        "The app is designed for households in the Netherlands.",
      "how.who.title": "Who is PowerPlant for?",
      "how.who.intro": "PowerPlant is useful if you want to:",
      "how.who.li1":
        "estimate solar panel yield for your location and roof orientation.",
      "how.who.li2":
        "see what a home battery does for self-consumption and annual costs.",
      "how.who.li3":
        "calculate ahead without a smart meter, inverter link or account.",
      "how.who.note":
        "The app does not replace installer advice or a quote, but helps you form a realistic picture faster.",
      "how.inputs.title": "What you enter",
      "how.inputs.li1": "Location — GPS or a Dutch address.",
      "how.inputs.li2":
        "Solar panels — capacity (Wp), tilt, orientation and system efficiency (multiple orientations supported).",
      "how.inputs.li3":
        "Usage — house type, number of residents and select appliances, or a custom annual usage.",
      "how.inputs.li4":
        "Battery — capacity, usable storage and efficiency.",
      "how.inputs.li5":
        "Tariffs — import and export rates, fixed costs; dynamic tariffs are also possible.",
      "how.prod.title": "How solar production is calculated",
      "how.prod.p1":
        "PowerPlant uses a local Netherlands irradiance grid (monthly averages) derived from PVGIS (European Commission / JRC). Your coordinates select the matching radiation data.",
      "how.prod.p2":
        "Production is then calculated from your panel setup (Wp, tilt, orientation, efficiency). Results use monthly averages, not today’s weather.",
      "how.prod.p3": "Address lookup uses PDOK (Dutch government).",
      "how.prod.whyTitle": "Why monthly averages?",
      "how.prod.whyBody":
        "Decisions about panels or a battery depend on the yearly picture, not one sunny or cloudy day. Monthly climate averages are more stable for that than short-term weather forecasts.",
      "how.usage.title": "How usage and battery are modelled",
      "how.usage.p1":
        "Usage follows a monthly and hourly profile (base load plus appliances).",
      "how.usage.p2":
        "Surplus solar can charge a battery (if configured) and be used later. Remaining surplus is exported; shortfalls are imported from the grid.",
      "how.costs.title": "How costs are estimated",
      "how.costs.p1":
        "From import, export and fixed charges, PowerPlant builds an indicative annual cost picture, plus metrics such as self-sufficiency and solar self-consumption.",
      "how.costs.p2":
        "The model uses separate import and export tariffs (no net metering / saldering). Grid operator fees and energy-tax reductions are not included in the standard calculation.",
      "how.costs.whyTitle": "Why no net metering in the model?",
      "how.costs.whyBody":
        "In the Netherlands, net metering (saldering) ends in 2027. By calculating import and export separately, you see more clearly what solar and a battery do to your costs — also after saldering ends, and with dynamic tariffs.",
      "how.not.title": "What PowerPlant is not",
      "how.not.li1": "No link to your smart meter or inverter.",
      "how.not.li2": "No real-time production or usage monitoring.",
      "how.not.li3": "No guarantee of actual savings or payback.",
      "how.sources.title": "Sources",
      "how.sources.li1":
        "Irradiance: PVGIS © European Commission, JRC (via local NL grid).",
      "how.sources.li2": "Addresses: PDOK Locatieserver.",
      "how.faq.title": "FAQ",
      "how.faq.q1": "Is this live data?",
      "how.faq.a1":
        "No — estimates from climate normals and your inputs.",
      "how.faq.q2": "How accurate is the calculation?",
      "how.faq.a2":
        "Indicative. Real yield depends on shading, the exact install, behaviour and tariffs. The app gives a solid starting point, not a guarantee.",
      "how.faq.q3": "Does PowerPlant use net metering (saldering)?",
      "how.faq.a3":
        "No. Net metering (saldering) ends in the Netherlands in 2027. Import and export are calculated separately so the effect of panels and battery stays clearer.",
      "how.faq.q4": "Can I enter multiple roof faces?",
      "how.faq.a4":
        "Yes. Multiple orientations (roof faces) can be included.",
      "how.faq.q5": "Does it work with dynamic energy prices?",
      "how.faq.a5":
        "Yes. You can calculate with dynamic tariffs as well as fixed import and export rates.",
      "how.faq.q6": "What do I need to get started?",
      "how.faq.a6":
        "Only an idea of your location, panels (or plans), usage and optional battery. No account, no meter link.",
      "how.faq.q7": "Do I need an account?",
      "how.faq.a7": "No.",
      "how.faq.q8": "Does it work outside the Netherlands?",
      "how.faq.a8":
        "Location and irradiance are focused on the Netherlands.",
      "how.cta": "Download PowerPlant",
      "privacy.meta.title": "Privacy Policy — PowerPlant",
      "privacy.meta.description":
        "Privacy policy for PowerPlant / GenCode Utrecht.",
      "privacy.back": "← Back to PowerPlant",
      "privacy.title": "Privacy Policy",
      "privacy.updated": "Last updated: October 26, 2026",
      "privacy.intro":
        "This privacy policy describes how GenCode Utrecht processes personal data when you use the PowerPlant app and the associated website (powerplantapp.nl).",
      "privacy.s1.title": "1. Data Controller",
      "privacy.s1.body":
        "The data controller responsible for processing your data is:\nGenCode Utrecht\nGroenedijk 78\n3544 AB Utrecht\nThe Netherlands\nContact: support@powerplantapp.nl",
      "privacy.s2.title": "2. What Data We Process",
      "privacy.s2.body":
        "PowerPlant is designed based on the principle of data minimization. We only process data that is technically necessary to provide energy estimates and ensure the app functions properly:",
      "privacy.s2.li1":
        "Location data: GPS coordinates or a manually entered Dutch address, used only to estimate local solar irradiance and energy production. GPS coordinates stay on your device and are matched locally against a bundled Netherlands irradiance grid. Only when you search by address is the search text sent to PDOK to resolve coordinates.",
      "privacy.s2.li2":
        "Installation and household data: Information you enter yourself (such as solar panel capacity in Wp, tilt angle, electricity consumption profile, battery capacity, and energy tariffs). This stays on the device.",
      "privacy.s2.li3":
        "Technical local storage: Settings, session data and your Pro purchase status are stored exclusively in the local storage of your own device.",
      "privacy.s2.li4":
        "Transaction data (Pro version): If you purchase the Pro version, the payment is fully handled by the app store of your device (Apple App Store or Google Play Store). GenCode Utrecht does not have access to your banking or credit card details.",
      "privacy.s2.note":
        "We do not require you to create an account. We do not sell personal data to third parties. GenCode Utrecht does not operate a backend that stores your location or configuration.",
      "privacy.s3.title": "3. Purposes and Legal Basis",
      "privacy.s3.body":
        "We process your data for the following purposes and based on the following GDPR legal bases:",
      "privacy.s3.li1":
        "Performance of a Contract (Art. 6(1)(b) GDPR): To deliver the app features and calculations that you actively request.",
      "privacy.s3.li2":
        "Legitimate Interests (Art. 6(1)(f) GDPR): For the technical optimization and security of the website and the app, and to provide customer support when you contact us.",
      "privacy.s3.li3":
        "Consent (Art. 6(1)(a) GDPR): Where applicable for specific features you explicitly approve (such as retrieving your live GPS location). You can withdraw your consent at any time through your device settings.",
      "privacy.s4.title": "4. Third-Party Sharing and International Data Transfers",
      "privacy.s4.body":
        "The app does not send GPS coordinates or installation data to GenCode Utrecht. Irradiance calculations run on the device using a bundled local grid. Only the following strictly necessary transfers take place:",
      "privacy.s4.li1":
        "PDOK Locatieserver (Kadaster / Dutch Government): Only when you search for a Dutch address. The search text/address reference is then sent to resolve coordinates (geocoding).",
      "privacy.s4.li2":
        "PVGIS (Joint Research Centre of the European Commission): Source of the irradiance climate normals. That data is pre-derived and bundled locally in the app. During normal use your coordinates are not sent to PVGIS.",
      "privacy.s4.li3":
        "GitHub Inc. (GitHub Pages): For hosting and displaying the website powerplantapp.nl. GitHub processes technical server logs (such as IP addresses) for this purpose. Because GitHub is a US-based company, this data is transferred to the United States. GitHub ensures an adequate level of data protection through its EU-U.S. Data Privacy Framework certification.",
      "privacy.s4.li4":
        "Google Play / Apple App Store: When you buy or restore PowerPlant Pro, they process the payment and purchase status under their own terms.",
      "privacy.s4.note":
        "In the current version of the app and website, we do not use commercial advertising networks or analytical trackers (such as Google Analytics).",
      "privacy.s5.title": "5. Data Retention",
      "privacy.s5.body":
        "Location and configuration data remain on your own device until you delete them yourself or uninstall the app. Emails sent to our support service are retained for as long as necessary to fully answer your question and provide any follow-up assistance. Afterward, these messages are deleted or anonymized within a reasonable timeframe.",
      "privacy.s6.title": "6. Data Security",
      "privacy.s6.body":
        "We implement appropriate technical and organizational measures to protect your data. All data exchange with external APIs and servers is conducted over securely encrypted HTTPS connections. We minimize the data transmitted to the absolute minimum required to operate the service.",
      "privacy.s7.title": "7. Your Rights",
      "privacy.s7.body":
        "Under the GDPR, you have several rights regarding your personal data:",
      "privacy.s7.li1":
        "The right to access, rectify, or erase your data.",
      "privacy.s7.li2":
        "The right to restrict processing or to object to processing (for instance, when processing is based on legitimate interests).",
      "privacy.s7.li3": "The right to data portability.",
      "privacy.s7.body2":
        "Since most data is stored exclusively local to your phone, you can exercise your right to erasure and access directly by clearing the app data or uninstalling the app. For any other questions or requests, you can contact us at support@powerplantapp.nl.",
      "privacy.s7.body3":
        "You also have the right to lodge a complaint with the competent supervisory authority, the Dutch Data Protection Authority (Autoriteit Persoonsgegevens).",
      "privacy.s8.title": "8. Children",
      "privacy.s8.body":
        "PowerPlant is not specifically directed at children under the age of 16. We do not knowingly collect data from minors.",
      "privacy.s9.title": "9. Website-Specific Information",
      "privacy.s9.body":
        "Our website powerplantapp.nl stores your language preference locally in your browser using localStorage so that the website opens in the correct language during your next visit. We do not place tracking cookies or third-party marketing cookies.",
      "privacy.s10.title": "10. Changes to this Policy",
      "privacy.s10.body":
        "We may update this privacy policy from time to time, for example, when the app receives updates or when legislation changes. The date at the top of this page indicates when the last update occurred. In the event of material changes, we will clearly state this on the website or via a notification within the app.",
      "privacy.s11.title": "11. Contact",
      "privacy.s11.body":
        "For questions, comments, or requests regarding your privacy, please contact:\nGenCode Utrecht\nGroenedijk 78\n3544 AB Utrecht\nThe Netherlands\nEmail: support@powerplantapp.nl",
    },
  };

  function resolveLang(requested) {
    if (requested === "en" || requested === "nl") return requested;
    return "nl";
  }

  function getStoredLang() {
    try {
      return resolveLang(localStorage.getItem(STORAGE_KEY));
    } catch {
      return "nl";
    }
  }

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get("lang");
    if (fromQuery === "en" || fromQuery === "nl") return fromQuery;
    return getStoredLang();
  }

  function apply(lang) {
    const code = resolveLang(lang);
    const table = dict[code];
    document.documentElement.lang = code;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (table[key] != null) el.textContent = table[key];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (table[key] != null) el.setAttribute("aria-label", table[key]);
    });

    const titleEl = document.querySelector('meta[name="i18n-title"]');
    const descKeyEl = document.querySelector('meta[name="i18n-description"]');
    const descEl = document.querySelector('meta[name="description"]');
    const titleKey = titleEl?.getAttribute("content") || "meta.title";
    const descKey =
      descKeyEl?.getAttribute("content") || "meta.description";
    if (table[titleKey]) document.title = table[titleKey];
    if (descEl && table[descKey]) {
      descEl.setAttribute("content", table[descKey]);
    }

    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch {
      /* ignore */
    }

    document.dispatchEvent(
      new CustomEvent("pp:lang", { detail: { lang: code } }),
    );
    return code;
  }

  function toggle() {
    const next = document.documentElement.lang === "en" ? "nl" : "en";
    return apply(next);
  }

  return { dict, apply, toggle, detectInitialLang, resolveLang };
})();
