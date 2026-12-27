(function () {
  var d = document, h = d.documentElement;
  h.classList.add("js");
  var io = "IntersectionObserver" in window;

  var qs = new URLSearchParams(location.search);
  var activeLang = (qs.get("lang") || "").toLowerCase() === "nb" ? "nb" : "en";

  var NB_META = {
    title: "CoreFit \u2013 norsk senterkonsoll og medlemsapp for uavhengige treningssentre",
    desc: "CoreFit samler norsk senterkonsoll, ubemannet 05:00\u201323:00 d\u00f8rtilgang, gratis medlemsapp og trygg AvtaleGiro/Vipps-overgang for uavhengige treningssentre. Fast lisens fra 4 900 kr/mnd.",
    ogLocale: "nb_NO",
    ogTitle: "CoreFit \u2013 appen medlemmene faktisk trener i",
    ogDesc: "Norsk senterkonsoll, ubemannet d\u00f8rtilgang 05:00\u201323:00 og gratis medlemsapp for uavhengige treningssentre. Fra 4 900 kr/mnd."
  };

  var NB_TEXT = {
    skip_link: "Hopp til innholdet",
    staging_strong: "Forh\u00e5ndsvisning f\u00f8r navnebytte",
    staging_rest: "CoreFit (arbeidstittel)",
    hero_tab_door: "D\u00f8rkonsoll",
    hero_tab_member: "Medlemsapp",
    nav_product: "Produktet",
    nav_unmanned: "Ubemannet",
    nav_pricing: "Pris",
    nav_pilot: "Pilot",
    top_pilot_link: "Pilot-tilgang",
    top_login: "Logg inn",
    top_cta_long: "Kom i gang",
    top_cta_short: "Start",
    contact_btn: "Ta kontakt",
    hero_eyebrow: "Uavhengig senterplattform",
    hero_h1: "Appen medlemmene faktisk trener\u00a0i.",
    hero_lead: "Ubemannet d\u00f8rtilgang, senterkonsoll og gratis medlemsapp \u2014 i ditt eget navn.",
    hero_cta_1: "Se konsoll & app",
    hero_cta_2: "Be om pilot",
    hero_brand_chip: "Forh\u00e5ndsvis",
    hero_brand_label: "Test med ditt senternavn",
    hero_door_open: "D\u00f8r 05:00\u201323:00 \u00b7 \u00c5pen",
    hero_unlock_btn: "Test d\u00f8r\u00e5pning",
    kpi_members: "Aktive medlemmer",
    kpi_members_sub: "+14 siste 30 d",
    deck_today: "I dag",
    kpi_checkins: "Innsjekk i dag",
    kpi_churn: "14d frafallsvarsel",
    kpi_churn_sub: "Klar for oppf\u00f8lging",
    feed_1: "30s engangskode \u00b7 Salto KS",
    feed_2: "QR-innsjekk \u00b7 Unloc",
    feed_3_b: "Utl\u00f8pt medlemskap",
    feed_3_em: "Avvist automatisk",
    feed_ok: "\u00c5pnet",
    feed_warn: "Sperret",
    member_free: "Medlemsapp \u00b7 Gratis",
    member_tag: "Skr\u00e5benk manualer",
    member_badge: "Neste reelle vekt i stativet",
    member_log_btn: "Logg sett 26 kg",
    member_rest_init: "Hvile 02:45 \u00b7 Offline sikret",
    dev_kicker_member: "Aktiv \u00f8kt \u00b7 Offline",
    dev_pr: "Rekord \u00b7 +2 kg",
    dev_rest: "Hviletid",
    dev_set_1: "Sett 1",
    dev_set_2: "Sett 2",
    dev_door_row: "D\u00f8r 05:00\u201323:00",
    dev_open: "\u00c5pen",
    dev_kicker_door: "Ubemannet d\u00f8r \u00b7 05:00\u201323:00",
    dev_pass_sub: "Rullerende 30s kode",
    proof_1_dt: "Fast lisens \u00b7 gratis app",
    proof_1_dd: "Fra 4 900 kr/mnd",
    proof_2_dt: "Ubemannet drift",
    proof_3_dt: "Trygt systembytte",
    proof_3_dd: "AvtaleGiro & Vipps uten inntektsstopp",
    proof_4_dt: "Norsk p\u00e5 gulvet",
    proof_4_dd: "254 \u00f8velser \u00b7 import fra Strong & Hevy",
    studio_eyebrow: "Ekte norsk programvare \u00b7 ingen innloggingsvegg",
    studio_h2: "Forh\u00e5ndsvis konsollen og medlemsflyten \u2014 f\u00f8r dere booker \u00e9n\u00a0samtale.",
    studio_lead: "Bytt mellom skjermene under slik b\u00e5de senteret og medlemmene bruker dem hver dag.",
    tab_1_b: "01 \u00b7 Innsjekk & d\u00f8r 05\u201323",
    tab_1_s: "30 sek engangskode mot Unloc, Salto KS & Shelly",
    tab_2_b: "02 \u00b7 Aktiv styrke\u00f8kt",
    tab_2_s: "Skivekalkulator, hviletimer og ny rekord i gull",
    tab_3_b: "03 \u00b7 \u00d8ktkvittering & 26 kg",
    tab_3_s: "Neste reelle vekt som finnes i stativet",
    tab_4_b: "04 \u00b7 Historikk-import",
    tab_4_s: "Strong, Hevy & FitNotes uten \u00e5 miste loggen",
    tab_5_b: "05 \u00b7 Utstyrsprofil i konsollen",
    tab_5_s: "Medlemmene ser kun \u00f8velser for deres utstyr",
    tour_door_open: "\u00c5pne ytterd\u00f8r n\u00e5",
    tour_otp_rotate: "Ny kode",
    tour_door_msg: "Klar \u00b7 Signert webhook mot Unloc / Salto KS",
    cap_1_k: "Ubemannet kl. 05:30",
    cap_1_h: "Rask innsjekk uten krangel med l\u00e5sen.",
    cap_1_p: "Engangskode og QR roterer hvert 30. sekund, slik at gamle skjermbilder aldri slipper noen inn. Utl\u00f8pte medlemskap sperres automatisk, og godkjente d\u00f8rhendelser sendes signert til Unloc, Salto KS eller Shelly-rel\u00e9.",
    cap_1_l1: "Oslo-tidssone med egne \u00e5pningstider per d\u00f8r",
    cap_1_l2: "15 sek anti-passback og offline n\u00f8dkode-plan",
    cap_1_l3: "Full hendelseslogg synlig i senterkonsollen",
    tour_wo_pill: "Markl\u00f8ft \u00b7 Sett 3/4",
    tour_wo_sub: "Foresl\u00e5tt arbeidsvekt (20 kg olympisk stang)",
    tour_log_btn: "Logg sett \u00b7 start hvile",
    tour_log_msg: "Offline-sikret \u00b7 lagres lokalt ved kjellerdekning",
    cap_2_k: "P\u00e5 gulvet med kritt",
    cap_2_h: "Neste vekt st\u00e5r der allerede.",
    cap_2_p: "Hvert sett \u00e5pner med et konkret forslag beregnet fra forrige \u00f8kt, med skivefordeling per side. Ett trykk logger settet, hviletimeren starter av seg selv, og ny rekord markeres tydelig i gull.",
    cap_2_l1: "Store trykkflater laget for \u00e9n h\u00e5nd mellom sett",
    cap_2_l2: "Lagrer lokalt hvis dekningen forsvinner i kjelleren",
    cap_2_l3: "254 norske \u00f8velser med muskel- og bevegelsestegning",
    tour_rec_pill: "\u00d8kt fullf\u00f8rt",
    tour_rec_sub: "Neste reelle manual i stativet",
    tour_rack_summary: "Totalvolum +6 % \u00b7 1 ny gull-PR lagret i profilen",
    cap_3_k: "Etter siste sett",
    cap_3_h: "Kvitteringen som vet hva som ligger i stativet.",
    cap_3_p: "Medlemmet f\u00e5r en ren oppsummering med nye rekorder f\u00f8rst, totalvolum mot sist og neste vekt som faktisk finnes i manualstativet \u2014 26 kg, ikke teoretiske 26,5 kg.",
    cap_3_l1: "Beregnet 1RM og progresjonskurve per \u00f8velse",
    cap_3_l2: "\u00c5rsoppsummering i senterets egen profilfarge",
    cap_3_l3: "Synlig fremgang som reduserer medlemsfrafall",
    tour_imp_pill: "CSV \u00b7 30 sek",
    tour_imp_dedup: "Duplikatsikret \u00b7 0 tapte rekorder \u00b7 1-klikks angring",
    tour_imp_status: "Gratis for alle medlemmer \u2014 full GDPR Art. 20-eksport",
    cap_4_k: "Null friksjon ved bytte",
    cap_4_h: "Medlemmene tar med fem \u00e5rs logg p\u00e5 30 sekunder.",
    cap_4_p: "Duplikatsikret import fra Strong, Hevy og FitNotes gjenkjenner 258 av 323 vanlige \u00f8velsesnavn automatisk \u2014 med forh\u00e5ndsvisning og 1-klikks angring, slik at lojale l\u00f8ftere slipper \u00e5 starte p\u00e5 null.",
    cap_4_l1: "Forh\u00e5ndsvisning f\u00f8r import lagres",
    cap_4_l2: "Gratis for alle medlemmer \u2014 ingen betalingsmur i appen",
    cap_4_l3: "Full eksportrett for b\u00e5de senter og medlem",
    equip_eyebrow: "Utstyrsprofil \u00b7",
    equip_unit: "aktive \u00f8velser i appen",
    equip_hint: "Trykk for \u00e5 sl\u00e5 utstyr av eller p\u00e5 \u2014 medlemsappen filtrerer seg umiddelbart:",
    eq_1: "Manualstativ 2\u201350 kg (2 kg steg)",
    eq_2: "Kneb\u00f8ystativ & olympisk stang",
    eq_3: "Kabelt\u00e5rn & nedtrekk",
    eq_4: "Beinpress & plate-loaded",
    eq_5: "Kardio \u00b7 m\u00f8lle & SkiErg",
    equip_sync_lbl: "Synkronisert til medlemsapp",
    cap_5_k: "Senterkonsoll \u00b7 Utstyr & profil",
    cap_5_h: "Tilpasset akkurat det som st\u00e5r i ditt lokale.",
    cap_5_p: "Sl\u00e5 av og p\u00e5 stenger, stativer, kabelmaskiner og kondisjon \u00e9n gang. Alle programmer og \u00f8velser i medlemsappen tilpasses automatisk til utstyret p\u00e5 deres gulv.",
    cap_5_l1: "Eget senternavn, logo og profilfarge i hele appen",
    cap_5_l2: "14-dagers frafallsoversikt og \u00e9n-klikk invitasjonslenke",
    cap_5_l3: "Norsk regnskapsgrunnlag (KID, EHF 3.0 & SAF-T)",
    ops_eyebrow: "Bygget for norsk virkelighet",
    ops_h2: "Bygget for ubemannet drift kl.\u00a005:30 \u2014 testet p\u00e5 din d\u00f8r f\u00f8r\u00a0oppstart.",
    ops_lead: "To ting stopper norske sentereiere fra \u00e5 bytte leverand\u00f8r: frykt for hull i AvtaleGiro-innbetalingene og frykt for at ytterd\u00f8ra svikter om morgenen. Vi l\u00f8ser begge f\u00f8r gammelt system skrus av.",
    rule_1_h: "AvtaleGiro & Vipps uten inntektsstopp",
    rule_1_p: "Parallell overgangsplan: eksisterende AvtaleGiro-fullmakter, MOD10 KID-grunnlag og Vipps Faste Betalinger kartlegges og verifiseres f\u00f8r dere skrur av gammel leverand\u00f8r. 3 dagers sk\u00e5nsom purrefrist hindrer un\u00f8dvendig d\u00f8rstengning ved forsinket trekk.",
    rule_2_h: "Ubemannet 05:00\u201323:00 med dokumentert n\u00f8dplan",
    rule_2_p: "Styr \u00e5pningstider i Oslo-tid direkte i konsollen. Signerte webhooks mot Unloc, Salto KS og Shelly kombinert med lokal offline-reserve og vakttelefon i appen hvis internett p\u00e5 senteret faller ut.",
    rule_3_h: "Senteret ditt. Ikke en amerikansk kjede.",
    rule_3_p: "Medlemmene m\u00f8ter ditt senternavn, din profilfarge og kun \u00f8velser som kan gj\u00f8res p\u00e5 utstyret dere faktisk eier \u2014 enten dere har bemanning p\u00e5 kvelden eller driver helubemannet i distriktet.",
    rule_4_h: "Ren norsk bokm\u00e5l & null innl\u00e5sing",
    rule_4_p: "Hver knapp, \u00f8velse, kvittering og faktura p\u00e5 naturlig norsk bokm\u00e5l. Direkte kontakt med teamet i Norge \u2014 og full rett til \u00e5 eksportere egne medlems- og regnskapsdata n\u00e5r som helst.",
    rack_eyebrow: "Detaljene som gj\u00f8r at medlemmene blir",
    rack_sr_instead: "I stedet for ",
    rack_lead: "En blind 2,5 kg-regel gj\u00f8r 24 kg manualer om til 26,5 kg \u2014 en vekt som ikke finnes. CoreFit l\u00e6rer manualstativet fra \u00f8ktene som logges og foresl\u00e5r neste reelle vekt: 24 blir 26, 22,5 blir 25.",
    rack_quote: "\u00abNeste gang: 26 kg \u00d7 6\u20138\u00bb",
    rack_quote_sub: "rett fra kvitteringen i appen",
    craft_1_h: "Dagens \u00f8kt p\u00e5 ett trykk",
    craft_1_p: "Programmet vet hvilken uke det er, viser \u00f8velser og estimert tid, og har 254 \u00f8velser med bevegelses- og muskeltegning.",
    craft_2_h: "Skiver, hviletimer & gull-PR",
    craft_2_p: "Skivefordeling per side st\u00e5r under vekten. Ett trykk logger settet, hvilen teller ned, og ny rekord feires i gull.",
    craft_3_h: "Settene venter p\u00e5 nettet",
    craft_3_p: "Mister telefonen dekning i kjelleren midt i \u00f8kta, lagres alt lokalt og synkroniseres automatisk n\u00e5r nettet er tilbake.",
    shelf_eyebrow: "Valgfritt tillegg \u00b7 0 kr bindende varelager",
    shelf_h2: "La resepsjonen finansiere programvaren \u2014 helt\u00a0valgfritt.",
    shelf_lead: "\u00d8nsker senteret ekstra inntekt p\u00e5 toppen av medlemskontingenten, kan medlemmene forh\u00e5ndsbestille forseglet kreatin, elektrolytter og protein i appen og hente ved skranken \u2014 med etablerte merkevarer f\u00f8rst og valgfri egen merkevare ved oppstart.",
    shelf_f1_dt: "Dekningsbidrag til senteret",
    shelf_f1_dd: "70 % (ca. 126 kr/boks)",
    shelf_f2_dt: "Nullpunkt for Vekst-lisens",
    shelf_f2_dd: "47 bokser/mnd (0 % MVA)",
    shelf_f3_dt: "Norsk MVA & sporbarhet",
    shelf_f3_dd: "15 % MVA \u00b7 batch- & utl\u00f8pssperre",
    shelf_cta: "Be om batch-COA i piloten",
    shelf_note: "Privat pilotforh\u00e5ndsvisning \u2014 eget domene, valgfrie kosttilskudd og konsolltilgang klargj\u00f8res ved pilotoppstart.",
    roi_eyebrow: "\u00c5pne norske priser \u00b7 ingen skjulte tillegg",
    roi_h2: "Fast lisens og \u00e6rlig regnestykke for ditt\u00a0senter.",
    roi_lead: "Ingen hemmelig tilbudsrunde. 0 % MVA \u2014 BLACKFORGE AS er ikke MVA-registrert (org.nr 937 768 532) f\u00f8r selskapet passerer lovp\u00e5lagt MVA-grense (mval. \u00a7 2-1). Bryteren under lar deg ogs\u00e5 simulere fremtidig 25 % ikke-fradragsberettiget mva (mval. \u00a7 3-8) etter registrering \u2014 medlemmene trener alltid gratis.",
    t1_h: "Start",
    t1_cap: "Inntil 300 medlemmer",
    t2_h: "Vekst",
    t2_cap: "300\u2013900 medlemmer",
    t3_h: "Flere sentre",
    t3_cap: "900+ medlemmer",
    tier_unit: "kr/mnd (0 % MVA)",
    t1_l1: "Gratis medlemsapp p\u00e5 norsk (ubegrenset bruk)",
    t1_l2: "Senterkonsoll, medlemsregister & utstyrsprofil",
    t1_l3: "Innsjekk med 30 sek engangskode + import fra Strong/Hevy",
    t2_l1: "Alt i Start + ubemannet d\u00f8rtilgang (05:00\u201323:00)",
    t2_l2: "Eget senternavn, logo og profilfarge i hele appen",
    t2_l3: "Valgfri 70/30-deling p\u00e5 kosttilskudd i resepsjon/app",
    t3_l1: "Alt i Vekst p\u00e5 tvers av flere lokasjoner",
    t3_l2: "Signerte webhooks til d\u00f8rsystem og EHF/SAF-T regnskap",
    t3_l3: "Prioritert norsk overf\u00f8ringshjelp for AvtaleGiro & Vipps",
    roi_reset: "Tilbakestill",
    roi_slider_lbl: "Aktive medlemmer i ditt senter",
    roi_mva_lbl: "Simuler fremtidig 25 % ikke-fradragsberettiget mva etter MVA-registrering (mval. \u00a7 3-8 \u2014 i dag 0 % MVA)",
    roi_brand_title: "Delbar forh\u00e5ndsvisning i senterets profilfarge",
    lbl_gym_name: "Senternavn",
    roi_apply: "Oppdater forh\u00e5ndsvisning",
    roi_copy: "Kopier delbar lenke",
    book_ret_dt: "Beholdt medlemsinntekt",
    book_supp_dt: "Valgfri 70 % andel av kosttilskudd",
    book_net_dt: "Beregnet netto gevinst etter lisens",
    book_be_dt: "Nullpunkt for gratis app",
    roi_fx_note: "Viser norsk pakke (NOK) · velg USD / GBP / EUR for veiledende omregning",
    roi_foot: "Tallgrunnlag: 653 kr/mnd norsk gjennomsnittspris (SATS Q1 2026), 4 % \u00e5rlig frafallsreduksjon, valgfri 15 % kj\u00f8psandel p\u00e5 1 boks/mnd med 180 kr dekningsbidrag (70/30-deling). 0 % MVA \u2014 BLACKFORGE AS er ikke MVA-registrert (org.nr 937 768 532) frem til lovp\u00e5lagt grense (mval. \u00a7 2-1). Fordi treningsmedlemskap er mva-unntatt (mval. \u00a7 3-8), kan du sl\u00e5 p\u00e5 bryteren over for \u00e5 simulere fremtidig kontantkostnad inkl. 25 % ikke-fradragsberettiget mva etter registrering. Illustrativt regneeksempel \u2014 ikke garantert utfall.",
    ready_eyebrow: "\u00c6rlig leveransestatus",
    ready_h2: "Det som kj\u00f8rer i dag \u2014 og det som settes opp med ditt\u00a0senter.",
    ready_live_h: "Bygget og klargjort for pilotsentre",
    ready_l1: "Norsk medlemsapp med 254 \u00f8velser, 26 kg-stativlogikk og offline-lagring",
    ready_l2: "Senterkonsoll med utstyrsprofil, frafallsvarsel og egen farge/logo",
    ready_l3: "Ubemannet d\u00f8rtilgang 05:00\u201323:00 (Oslo-tid), 30s kode & signerte webhooks",
    ready_l4: "Duplikatsikret import fra Strong, Hevy og FitNotes med 1-klikks angring",
    ready_l5: "Norske eksportadaptere: KID, EHF 3.0 UBL og SAF-T / Fiken (pilotverifiseres ved oppstart)",
    ready_pilot_h: "Skreddersys i pilotoppstart",
    pilot_l1: "Parallell kartlegging av deres AvtaleGiro & Vipps Faste Betalinger",
    pilot_l2: "Fysisk d\u00f8rtest mot deres eksisterende Unloc, Salto KS eller Shelly-rel\u00e9",
    pilot_l3: "App Store & Google Play-utrulling (nettapp virker i dag uten nedlasting)",
    pilot_l4: "Valgfri 70/30 kosttilskudd-utlevering i resepsjon eller skap",
    pilot_aria: "Pilot-oppsett for ditt senter",
    pilot_eyebrow: "Privat pilotforh\u00e5ndsvisning \u00b7 Faste pilotvilk\u00e5r i Norge",
    pilot_h2: "Klargj\u00f8r en uforpliktende pilot for ditt\u00a0senter.",
    pilot_lead: "Privat pilotforh\u00e5ndsvisning \u2014 eget domene og konsolltilgang klargj\u00f8res ved pilotoppstart. Personlig oppsett, utstyrsprofil og null nedetid ved overgang. Fyll inn senternavn for \u00e5 kopiere et ferdig oppsett eller \u00e5pne skreddersydd forh\u00e5ndsvisning.",
    lbl_org: "Kommune eller org.nr (valgfritt)",
    pilot_copy_btn: "Kopier ferdig pilot-oppsett",
    pilot_demo_btn: "\u00c5pne skreddersydd demo",
    foot_disclosure: "Forh\u00e5ndsvisning f\u00f8r navnebytte \u00b7 CoreFit Gym OS (arbeidstittel; BLACKFORGE AS driver ikke corefit.no) \u00b7 0 % MVA \u2014 BLACKFORGE AS er ikke MVA-registrert (org.nr 937 768 532). Privat pilotforh\u00e5ndsvisning \u2014 eget domene og konsolltilgang klargj\u00f8res ved pilotoppstart.",
    foot_disclosure_prod: "Drevet av BLACKFORGE AS (org.nr 937 768 532 \u00b7 0 % MVA \u2014 ikke MVA-registrert inntil lovp\u00e5lagt grense).",
    foot_note: "Bygget i Norge for uavhengige treningssentre. Skjermbildene i produktturen er ekte opptak fra appen og konsollen; arkitekturbildene er illustrert med KI. Ingen informasjonskapsler, ingen sporing.",
    foot_tour: "Interaktiv produkttur",
    foot_pilot: "Pilot-tilgang (konsoll & app)",
    foot_app: "Medlemsapp (logg inn)",
    foot_console: "Senterkonsoll (drift)",
    dock_cta: "Se pris & regnestykke"
  };

  var NB_PH = {
    gym_ph: "F.eks. Pulz Treningssenter",
    org_ph: "f.eks. Sandnes \u00b7 990798591"
  };

  var NB_ARIA = {
    mark_aria: "CoreFit, til toppen",
    nav_aria: "Hovedmeny",
    lang_aria: "Spr\u00e5k",
    hero_brand_aria: "Forh\u00e5ndsvis ditt eget senternavn og profilfarge",
    swatch_quick_aria: "Hurtigvalg profilfarge",
    swatch_aria: "Velg profilfarge",
    sw_orange: "Terrakotta oransje",
    sw_copper: "Brent kobber",
    sw_gold: "Gull",
    sw_amber: "Rav",
    sw_green: "Gr\u00f8nn",
    sw_emerald: "Nordisk smaragd",
    sw_ice: "Isbl\u00e5",
    sw_fjord: "Fjordbl\u00e5",
    sw_indigo: "Indigo",
    sw_coral: "Korall",
    stage_aria: "Live forh\u00e5ndsvisning av norsk senterkonsoll og medlemsapp",
    feed_aria: "Siste hendelser fra d\u00f8rsystemet",
    proof_aria: "N\u00f8kkelfakta for norske sentre",
    tabs_aria: "Velg skjermbilde",
    sim_checkin_aria: "Interaktiv forh\u00e5ndsvisning av 30 sekunders d\u00f8rinnsjekk",
    sim_workout_aria: "Interaktiv skivekalkulator og settlogging",
    sim_receipt_aria: "Interaktiv kvittering og stativtrinn-kalkulator",
    sim_import_aria: "Interaktiv forh\u00e5ndsvisning av treningsimport",
    sim_equip_aria: "Interaktiv utstyrsprofil for senterkonsollen",
    bar_aria: "Velg vekt p\u00e5 stangen",
    rack_aria: "Velg forrige manualvekt",
    imp_aria: "Velg kildeapp for import",
    equip_aria: "Velg utstyr p\u00e5 gulvet",
    craft_aria: "Tre grunner til at medlemmene bruker appen hver \u00f8kt",
    tiers_aria: "Prisplaner i norske kroner",
    currency_aria: "Visningsvaluta",
    presets_aria: "Hurtigvalg for medlemstall",
    pilot_aria: "Pilot-oppsett for ditt senter",
    foot_nav_aria: "Pilot-forh\u00e5ndsvisning og dokumentasjon"
  };

  var NB_TITLE = {
    top_pilot_title: "Privat pilotforh\u00e5ndsvisning \u2014 eget domene og konsolltilgang klargj\u00f8res ved pilotoppstart"
  };

  // Capture initial English defaults straight from the rendered DOM so EN <-> NB never drifts.
  var EN_META = {
    title: d.title,
    desc: (d.querySelector('meta[name="description"]') || {}).content || "",
    ogLocale: (d.querySelector('meta[property="og:locale"]') || {}).content || "en_US",
    ogTitle: (d.querySelector('meta[property="og:title"]') || {}).content || "",
    ogDesc: (d.querySelector('meta[property="og:description"]') || {}).content || ""
  };
  var i18nNodes = d.querySelectorAll("[data-i18n]");
  var phNodes = d.querySelectorAll("[data-i18n-ph]");
  var ariaNodes = d.querySelectorAll("[data-i18n-aria]");
  var titleNodes = d.querySelectorAll("[data-i18n-title]");
  var EN_TEXT = {}, EN_PH = {}, EN_ARIA = {}, EN_TITLE = {};
  i18nNodes.forEach(function (el) { EN_TEXT[el.getAttribute("data-i18n")] = el.textContent; });
  phNodes.forEach(function (el) { EN_PH[el.getAttribute("data-i18n-ph")] = el.getAttribute("placeholder") || ""; });
  ariaNodes.forEach(function (el) { EN_ARIA[el.getAttribute("data-i18n-aria")] = el.getAttribute("aria-label") || ""; });
  titleNodes.forEach(function (el) { EN_TITLE[el.getAttribute("data-i18n-title")] = el.getAttribute("title") || ""; });

  var langLinks = d.querySelectorAll(".lang-switch a[data-lang]");

  function fmtNum(n) {
    var sep = activeLang === "nb" ? "\u00a0" : ",";
    var s = String(Math.abs(Math.round(n))).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
    return (n < 0 ? "\u2212" : "") + s;
  }

  var top = d.getElementById("top");
  if (top) {
    var solid = function () { top.classList.toggle("is-solid", scrollY > 40); };
    addEventListener("scroll", solid, { passive: true });
    solid();
  }

  var dock = d.getElementById("dock"), cta = d.getElementById("hero-cta"), end = d.getElementById("kontakt");
  if (dock && io && cta && end) {
    var seen = { cta: true, end: false };
    var syncDock = function () {
      dock.classList.toggle("on", scrollY > 180 && !seen.cta && !seen.end);
    };
    var dx = new IntersectionObserver(function (es) {
      es.forEach(function (e) { seen[e.target === cta ? "cta" : "end"] = e.isIntersecting; });
      syncDock();
    });
    dx.observe(cta); dx.observe(end);
    addEventListener("scroll", syncDock, { passive: true });
    syncDock();
  }

  // Zero-login interactive product studio tabs
  var tourTabs = d.querySelectorAll(".studio__tab[data-tour]");
  var tourPanes = d.querySelectorAll(".tour__pane[data-pane]");
  tourTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var target = tab.getAttribute("data-tour");
      tourTabs.forEach(function (b) {
        var on = b === tab;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
      tourPanes.forEach(function (p) {
        var on = p.getAttribute("data-pane") === target;
        p.classList.toggle("is-on", on);
        p.hidden = !on;
      });
    });
  });

  // Transparent NOK tier + Gym Revenue OS ROI calculator + live Hero/Page Brand Rebrander
  var slider = d.getElementById("roi-members");
  var out = d.getElementById("roi-members-out");
  var elRetNote = d.getElementById("roi-retained-note");
  var elRetKr = d.getElementById("roi-retained-kr");
  var elTubsNote = d.getElementById("roi-tubs-note");
  var elSuppKr = d.getElementById("roi-supp-kr");
  var elLicNote = d.getElementById("roi-license-note");
  var elNetKr = d.getElementById("roi-net-kr");
  var elBreak = d.getElementById("roi-breakeven");
  var mvaToggle = d.getElementById("roi-mva-unrec");
  var currencyBtns = d.querySelectorAll(".chip[data-currency]");
  var fxNoteEl = d.getElementById("roi-fx-note");
  var EN_FX_NOTE = "Norway pack (NOK) · switch for indicative equivalents";
  var activeCurrency = "NOK";
  var CURRENCIES = {
    NOK: { code: "NOK", tiers: [4900, 5900, 9900], arpm: 653, tub: 126, pre: "" },
    USD: { code: "USD", tiers: [450, 540, 900], arpm: 60, tub: 12, pre: "$" },
    GBP: { code: "GBP", tiers: [355, 430, 720], arpm: 48, tub: 9, pre: "£" },
    EUR: { code: "EUR", tiers: [420, 505, 850], arpm: 55, tub: 11, pre: "€" }
  };
  function moneyStr(val, cur) {
    return cur.pre ? (cur.pre + fmtNum(val)) : fmtNum(val);
  }
  function unitPair(cur, isNb) {
    if (cur.code === "NOK") return isNb ? ["kr/mnd", "kr/år", "kr"] : ["NOK/mo", "NOK/yr", "NOK"];
    return isNb ? [cur.code + "/mnd", cur.code + "/år", cur.code] : [cur.code + "/mo", cur.code + "/yr", cur.code];
  }
  var presets = d.querySelectorAll(".chip[data-members]");
  var tierCards = d.querySelectorAll(".tier[data-tier]");
  var liveGymEls = d.querySelectorAll("[data-live-gym]");
  var liveGymShortEls = d.querySelectorAll("[data-live-gym-short]");
  var liveMemberEls = d.querySelectorAll("[data-live-members]");

  function setAmount(el, text, unit) {
    if (!el) return;
    el.textContent = text + " ";
    var sm = d.createElement("small");
    sm.textContent = unit;
    el.appendChild(sm);
  }

  var activeMembers = 400;

  function includeUnrecoverableMva() {
    return !mvaToggle || mvaToggle.getAttribute("aria-checked") !== "false";
  }

  function updateStaticPriceFormats() {
    var tierPrices = d.querySelectorAll(".tier__price");
    var cur = CURRENCIES[activeCurrency] || CURRENCIES.NOK;
    var isNb = activeLang === "nb";
    var unitLabel = cur.code === "NOK"
      ? (isNb ? NB_TEXT.tier_unit : EN_TEXT.tier_unit)
      : (isNb ? cur.code + "/mnd (veiledende · 0 % MVA)" : cur.code + "/mo (indicative · 0% VAT)");
    tierPrices.forEach(function (el, idx) {
      if (cur.tiers[idx] !== undefined) setAmount(el, moneyStr(cur.tiers[idx], cur), unitLabel);
    });
    currencyBtns.forEach(function (btn) {
      var on = btn.getAttribute("data-currency") === cur.code;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (fxNoteEl) {
      if (cur.code === "NOK") {
        fxNoteEl.textContent = isNb ? NB_TEXT.roi_fx_note : (EN_TEXT.roi_fx_note || EN_FX_NOTE);
      } else {
        fxNoteEl.textContent = isNb
          ? "Veiledende omregning i " + cur.code + " · norsk pakke faktureres i NOK"
          : "Indicative " + cur.code + " equivalent · Norway CountryPack bills in NOK";
      }
    }
    presets.forEach(function (btn) {
      var val = Number(btn.getAttribute("data-members"));
      if (!isNaN(val)) btn.textContent = fmtNum(val);
    });
  }

  function computeRoi(rawMembers) {
    var members = Math.max(50, Math.min(2000, Math.round(Number(rawMembers) || 400)));
    activeMembers = members;
    var tierKey = members <= 300 ? "start" : (members <= 900 ? "vekst" : "kjede");
    var isNb = activeLang === "nb";
    var tierLabel = isNb
      ? (tierKey === "start" ? "Start-lisens" : (tierKey === "vekst" ? "Vekst-lisens" : "Flere sentre-lisens"))
      : (tierKey === "start" ? "Start license" : (tierKey === "vekst" ? "Growth license" : "Multi-site license"));
    var cur = CURRENCIES[activeCurrency] || CURRENCIES.NOK;
    var saasBaseNok = tierKey === "start" ? cur.tiers[0] : (tierKey === "vekst" ? cur.tiers[1] : cur.tiers[2]);
    var mvaOn = includeUnrecoverableMva();
    var saasCashMonthly = mvaOn ? Math.round(saasBaseNok * 1.25) : saasBaseNok;
    var saasCashAnnual = saasCashMonthly * 12;
    var arpm = cur.arpm;
    var retainedMembers = Math.round(members * 0.04);
    var retainedAnnual = retainedMembers * arpm * 12;
    var monthlyTubs = Math.round(members * 0.15);
    var gymGpPerTub = cur.tub;
    var suppAnnual = monthlyTubs * gymGpPerTub * 12;
    var netAnnual = retainedAnnual + suppAnnual - saasCashAnnual;
    var tubsForFree = Math.ceil(saasCashMonthly / gymGpPerTub);
    var membersForFree = Math.ceil(saasCashAnnual / (arpm * 12));
    var units = unitPair(cur, isNb);
    var moUnit = units[0];
    var yrUnit = units[1];
    var shortUnit = units[2];

    if (slider) slider.value = String(members);
    if (out) out.textContent = fmtNum(members);
    liveMemberEls.forEach(function (el) { el.textContent = fmtNum(members); });
    if (elRetNote) {
      elRetNote.textContent = isNb
        ? retainedMembers + " medlemmer/\u00e5r \u00b7 " + moneyStr(arpm, cur) + " " + moUnit + " snitt"
        : retainedMembers + " members/yr \u00b7 " + moneyStr(arpm, cur) + " " + moUnit + " avg";
    }
    setAmount(elRetKr, moneyStr(retainedAnnual, cur), yrUnit);
    if (elTubsNote) {
      elTubsNote.textContent = isNb
        ? monthlyTubs + " bokser/mnd \u00b7 " + moneyStr(gymGpPerTub, cur) + " " + shortUnit + "/boks til senteret"
        : monthlyTubs + " tubs/mo \u00b7 " + moneyStr(gymGpPerTub, cur) + " " + shortUnit + "/tub to gym";
    }
    setAmount(elSuppKr, moneyStr(suppAnnual, cur), yrUnit);
    if (elLicNote) {
      if (isNb) {
        elLicNote.textContent = mvaOn
          ? "Etter " + tierLabel + " " + moneyStr(saasBaseNok, cur) + " " + moUnit + " (" + moneyStr(saasCashMonthly, cur) + " " + moUnit + " \u00b7 " + moneyStr(saasCashAnnual, cur) + " " + yrUnit + " inkl. 25 % simulert MVA)"
          : "Etter " + tierLabel + " " + moneyStr(saasBaseNok, cur) + " " + moUnit + " (0 % MVA \u00b7 " + moneyStr(saasCashAnnual, cur) + " " + yrUnit + ")";
      } else {
        elLicNote.textContent = mvaOn
          ? "After " + tierLabel + " " + moneyStr(saasBaseNok, cur) + " " + moUnit + " (" + moneyStr(saasCashMonthly, cur) + " " + moUnit + " \u00b7 " + moneyStr(saasCashAnnual, cur) + " " + yrUnit + " incl. 25% modeled VAT)"
          : "After " + tierLabel + " " + moneyStr(saasBaseNok, cur) + " " + moUnit + " (0% VAT/MVA \u00b7 " + moneyStr(saasCashAnnual, cur) + " " + yrUnit + ")";
      }
    }
    if (elNetKr) {
      elNetKr.classList.toggle("is-neg", netAnnual < 0);
      setAmount(elNetKr, (netAnnual >= 0 ? "+" : "-") + moneyStr(Math.abs(netAnnual), cur), yrUnit);
    }
    if (elBreak) {
      elBreak.textContent = isNb
        ? tubsForFree + " bokser/mnd eller " + membersForFree + " beholdte medlemmer/\u00e5r"
        : tubsForFree + " tubs/mo or " + membersForFree + " retained members/yr";
    }
    presets.forEach(function (btn) {
      btn.classList.toggle("is-on", Number(btn.getAttribute("data-members")) === members);
    });
    tierCards.forEach(function (card) {
      card.classList.toggle("is-active", card.getAttribute("data-tier") === tierKey);
    });
  }

  if (slider) {
    slider.addEventListener("input", function () { computeRoi(slider.value); syncPilotSummary(); });
    presets.forEach(function (btn) {
      btn.addEventListener("click", function () { computeRoi(btn.getAttribute("data-members")); syncPilotSummary(); });
    });
  }
  currencyBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var code = btn.getAttribute("data-currency");
      if (!CURRENCIES[code]) return;
      activeCurrency = code;
      updateStaticPriceFormats();
      computeRoi(activeMembers);
      syncPilotSummary();
    });
  });
  if (mvaToggle) {
    mvaToggle.addEventListener("click", function () {
      var next = mvaToggle.getAttribute("aria-checked") === "false";
      mvaToggle.setAttribute("aria-checked", next ? "true" : "false");
      computeRoi(activeMembers);
      syncPilotSummary();
    });
  }

  var activeColor = "#FF6B35";
  var activeGym = "";
  var activeAff = "";
  var ribbon = d.getElementById("preview-ribbon");
  var ribbonText = d.getElementById("preview-ribbon-text");
  var roiHeading = d.getElementById("roi-h");
  var gymInput = d.getElementById("preview-gym-input");
  var heroGymInput = d.getElementById("hero-gym-input");
  var swatches = d.querySelectorAll(".swatch[data-color]");
  var btnApply = d.getElementById("preview-apply");
  var btnReset = d.getElementById("preview-reset");
  var btnCopy = d.getElementById("preview-copy");
  var elCopied = d.getElementById("preview-copied");

  var curatedSwatches = [
    { hex: "#FF6B35", r: 255, g: 107, b: 53 },
    { hex: "#E3562D", r: 227, g: 86, b: 45 },
    { hex: "#D4AF37", r: 212, g: 175, b: 55 },
    { hex: "#F59E0B", r: 245, g: 158, b: 11 },
    { hex: "#22C55E", r: 34, g: 197, b: 94 },
    { hex: "#10B981", r: 16, g: 185, b: 129 },
    { hex: "#38BDF8", r: 56, g: 189, b: 248 },
    { hex: "#0EA5E9", r: 14, g: 165, b: 233 },
    { hex: "#6366F1", r: 99, g: 102, b: 241 },
    { hex: "#E37B92", r: 227, g: 123, b: 146 }
  ];

  function mapToCuratedSwatch(rawHex) {
    var upper = String(rawHex || "").trim().toUpperCase();
    for (var i = 0; i < curatedSwatches.length; i++) {
      if (curatedSwatches[i].hex === upper) return upper;
    }
    if (!/^#[0-9A-F]{6}$/.test(upper)) return "#FF6B35";
    var r = parseInt(upper.slice(1, 3), 16);
    var g = parseInt(upper.slice(3, 5), 16);
    var b = parseInt(upper.slice(5, 7), 16);
    var best = "#FF6B35", bestDist = Infinity;
    for (var j = 0; j < curatedSwatches.length; j++) {
      var sw = curatedSwatches[j];
      var rm = (r + sw.r) / 2;
      var dr = r - sw.r, dg = g - sw.g, db = b - sw.b;
      var dist = (2 + rm / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rm) / 256) * db * db;
      if (dist < bestDist) { bestDist = dist; best = sw.hex; }
    }
    return best;
  }

  function sanitizeAff(raw) {
    var cleaned = String(raw || "").trim();
    return /^[A-Za-z0-9_-]{2,48}$/.test(cleaned) ? cleaned : "";
  }

  function defaultGymFull() {
    return activeLang === "nb" ? "Nordisk Styrke \u00b7 Stavanger" : "Nordic Strength \u00b7 Stavanger";
  }
  function defaultGymShort() {
    return activeLang === "nb" ? "Nordisk Styrke" : "Nordic Strength";
  }

  function applyPreview(gymName, colorHex, membersVal) {
    var cleanGym = String(gymName || "").replace(/[<>]/g, "").trim().slice(0, 60);
    var cleanColor = mapToCuratedSwatch(colorHex);
    activeGym = cleanGym;
    activeColor = cleanColor;

    if (cleanColor === "#FF6B35") {
      h.removeAttribute("data-accent");
    } else {
      h.setAttribute("data-accent", cleanColor);
    }
    swatches.forEach(function (sw) {
      sw.classList.toggle("is-on", sw.getAttribute("data-color") === cleanColor);
    });
    if (gymInput && gymInput.value !== cleanGym) gymInput.value = cleanGym;
    if (heroGymInput && heroGymInput.value !== cleanGym) heroGymInput.value = cleanGym;

    var displayFull = cleanGym || defaultGymFull();
    var displayShort = cleanGym || defaultGymShort();
    liveGymEls.forEach(function (el) { el.textContent = displayFull; });
    liveGymShortEls.forEach(function (el) { el.textContent = displayShort; });

    if (cleanGym) {
      if (ribbon) ribbon.hidden = false;
      if (ribbonText) {
        ribbonText.textContent = activeLang === "nb"
          ? "Forh\u00e5ndsvisning for " + cleanGym
          : "Previewing for " + cleanGym;
      }
      if (roiHeading) {
        roiHeading.textContent = activeLang === "nb"
          ? "Pris og regnestykke for " + cleanGym + "."
          : "Pricing and ROI math for " + cleanGym + ".";
      }
    } else {
      if (ribbon) ribbon.hidden = true;
      if (roiHeading) {
        roiHeading.textContent = activeLang === "nb" ? NB_TEXT.roi_h2 : EN_TEXT.roi_h2;
      }
    }
    if (membersVal) computeRoi(membersVal);
  }

  swatches.forEach(function (sw) {
    sw.addEventListener("click", function () {
      var col = sw.getAttribute("data-color") || "#FF6B35";
      applyPreview(activeGym || (heroGymInput ? heroGymInput.value : "") || (gymInput ? gymInput.value : ""), col, activeMembers);
      syncPilotSummary();
    });
  });

  if (heroGymInput) {
    heroGymInput.addEventListener("input", function () {
      applyPreview(heroGymInput.value, activeColor, activeMembers);
      syncPilotSummary();
    });
  }
  if (gymInput) {
    gymInput.addEventListener("input", function () {
      applyPreview(gymInput.value, activeColor, activeMembers);
      syncPilotSummary();
    });
  }
  if (btnApply) {
    btnApply.addEventListener("click", function () {
      applyPreview(gymInput ? gymInput.value : "", activeColor, activeMembers);
      syncPilotSummary();
    });
  }
  if (btnReset) {
    btnReset.addEventListener("click", function () {
      applyPreview("", "#FF6B35", 400);
      syncPilotSummary();
      if (history && history.replaceState) {
        var keep = new URLSearchParams();
        if (activeLang === "nb") keep.set("lang", "nb");
        var qStr = keep.toString();
        history.replaceState(null, "", location.pathname + (qStr ? "?" + qStr : "") + location.hash);
      }
    });
  }
  if (btnCopy) {
    btnCopy.addEventListener("click", function () {
      var nameVal = (gymInput && gymInput.value.trim()) || activeGym;
      var q = new URLSearchParams();
      if (activeLang === "nb") q.set("lang", "nb");
      if (nameVal) q.set("gym", nameVal);
      if (activeColor && activeColor !== "#FF6B35") q.set("color", activeColor);
      q.set("members", String(activeMembers));
      if (activeAff) q.set("aff", activeAff);
      var url = location.origin + location.pathname + (q.toString() ? "?" + q.toString() : "") + "#regnestykke";
      var okMsg = activeLang === "nb" ? "Lenke kopiert." : "Link copied.";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          if (elCopied) elCopied.textContent = okMsg;
        }, function () {
          if (elCopied) elCopied.textContent = url;
        });
      } else if (elCopied) {
        elCopied.textContent = url;
      }
    });
  }

  var pilotGym = d.getElementById("pilot-gym");
  var pilotOrg = d.getElementById("pilot-org");
  var pilotAff = d.getElementById("pilot-aff");
  var pilotSummary = d.getElementById("pilot-summary");
  var pilotCopyBtn = d.getElementById("pilot-copy-btn");
  var pilotDemoBtn = d.getElementById("pilot-demo-btn");
  var pilotStatus = d.getElementById("pilot-status");

  function syncPilotSummary() {
    if (!pilotSummary) return;
    var m = activeMembers;
    var baseNok = m <= 300 ? 4900 : (m <= 900 ? 5900 : 9900);
    var mvaOn = includeUnrecoverableMva();
    var isNb = activeLang === "nb";
    var netText = elNetKr ? elNetKr.textContent.trim() : "";
    if (isNb) {
      var licNb = mvaOn
        ? fmtNum(baseNok) + " kr/mnd (" + fmtNum(Math.round(baseNok * 1.25)) + " kr inkl. 25 % simulert MVA)"
        : fmtNum(baseNok) + " kr/mnd (0 % MVA \u2014 ikke MVA-registrert)";
      var affNb = activeAff ? " \u00b7 selgerkode " + activeAff : "";
      pilotSummary.textContent = "Valgt st\u00f8rrelse: " + fmtNum(m) + " medlemmer \u00b7 veiledende lisens " + licNb + (netText ? " \u00b7 estimert nettoeffekt " + netText : "") + affNb + ".";
    } else {
      var licEn = mvaOn
        ? fmtNum(baseNok) + " NOK/mo (" + fmtNum(Math.round(baseNok * 1.25)) + " NOK incl. 25% modeled VAT)"
        : fmtNum(baseNok) + " NOK/mo (0% VAT/MVA \u2014 not VAT-registered)";
      var affEn = activeAff ? " \u00b7 partner code " + activeAff : "";
      pilotSummary.textContent = "Selected size: " + fmtNum(m) + " members \u00b7 guide license " + licEn + (netText ? " \u00b7 estimated net gain " + netText : "") + affEn + ".";
    }
  }

  if (pilotCopyBtn) {
    pilotCopyBtn.addEventListener("click", function () {
      var isNb = activeLang === "nb";
      var fallbackName = isNb ? "Uavhengig treningssenter" : "Independent gym";
      var gymName = (pilotGym && pilotGym.value.trim()) || (gymInput && gymInput.value.trim()) || activeGym || fallbackName;
      var orgVal = pilotOrg ? pilotOrg.value.trim() : "";
      var m = String(activeMembers);
      var q = new URLSearchParams();
      if (isNb) q.set("lang", "nb");
      if (gymName && gymName !== fallbackName) q.set("gym", gymName);
      if (activeColor && activeColor !== "#FF6B35") q.set("color", activeColor);
      q.set("members", m);
      if (activeAff) q.set("aff", activeAff);
      var demoUrl = location.origin + location.pathname + "?" + q.toString() + "#produkt";
      var briefLines = isNb ? [
        "CoreFit pilotforesp\u00f8rsel",
        "Senter: " + gymName + (orgVal ? " (" + orgVal + ")" : ""),
        "Medlemmer: " + m,
        "Mva-grunnlag: " + (includeUnrecoverableMva() ? "Fremtidig 25 % ikke-fradragsberettiget mva simulert (mval. \u00a7 3-8)" : "0 % MVA \u2014 BLACKFORGE AS er ikke MVA-registrert (mval. \u00a7 2-1)"),
        "Estimert nettoeffekt: " + (elNetKr ? elNetKr.textContent.trim() : "se regnestykke"),
        "Skreddersydd forh\u00e5ndsvisning: " + demoUrl
      ] : [
        "CoreFit pilot request",
        "Gym: " + gymName + (orgVal ? " (" + orgVal + ")" : ""),
        "Members: " + m,
        "VAT/MVA basis: " + (includeUnrecoverableMva() ? "Future 25% non-deductible VAT modeled (mval. \u00a7 3-8)" : "0% VAT/MVA \u2014 BLACKFORGE AS is not VAT-registered (mval. \u00a7 2-1)"),
        "Estimated net gain: " + (elNetKr ? elNetKr.textContent.trim() : "see ROI calculator"),
        "Branded preview: " + demoUrl
      ];
      if (activeAff) briefLines.push((isNb ? "Selgerkode: " : "Partner code: ") + activeAff);
      var brief = briefLines.join("\n");
      if (pilotStatus) {
        pilotStatus.textContent = isNb
          ? "Pilot-oppsett klargjort for " + gymName + "."
          : "Pilot brief prepared for " + gymName + ".";
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(brief).then(function () {
          if (pilotStatus) {
            pilotStatus.textContent = isNb
              ? "Pilot-oppsett kopiert til utklippstavlen \u2014 klart til \u00e5 sende."
              : "Pilot brief copied to clipboard \u2014 ready to send.";
          }
        }, function () {
          if (pilotStatus) pilotStatus.textContent = brief;
        });
      } else if (pilotStatus) {
        pilotStatus.textContent = brief;
      }
    });
  }
  if (pilotDemoBtn) {
    pilotDemoBtn.addEventListener("click", function () {
      var isNb = activeLang === "nb";
      var gymName = (pilotGym && pilotGym.value.trim()) || (gymInput && gymInput.value.trim()) || (isNb ? "Ditt senter" : "Your gym");
      applyPreview(gymName, activeColor, activeMembers);
      syncPilotSummary();
      var topEl = d.getElementById("top");
      if (topEl && topEl.scrollIntoView) topEl.scrollIntoView({ behavior: "smooth" });
      if (pilotStatus) {
        pilotStatus.textContent = isNb
          ? "Forh\u00e5ndsvisning aktivert for " + gymName + "."
          : "Branded preview activated for " + gymName + ".";
      }
    });
  }

  // Hero dual-mode preview switch (Door Console / Member App)
  var heroTabDoor = d.getElementById("hero-tab-door");
  var heroTabMember = d.getElementById("hero-tab-member");
  var heroPaneDoor = d.getElementById("hero-pane-door");
  var heroPaneMember = d.getElementById("hero-pane-member");
  var heroScreenDoor = d.getElementById("hero-screen-door");
  var heroScreenMember = d.getElementById("hero-screen-member");
  var setHeroPane = function (mode) {
    var isDoor = mode === "door";
    if (heroTabDoor && heroTabMember && heroPaneDoor && heroPaneMember) {
      heroTabDoor.classList.toggle("is-on", isDoor);
      heroTabDoor.setAttribute("aria-selected", isDoor ? "true" : "false");
      heroTabMember.classList.toggle("is-on", !isDoor);
      heroTabMember.setAttribute("aria-selected", isDoor ? "false" : "true");
      heroPaneDoor.hidden = !isDoor;
      heroPaneDoor.classList.toggle("is-on", isDoor);
      heroPaneMember.hidden = isDoor;
      heroPaneMember.classList.toggle("is-on", !isDoor);
    }
    if (heroScreenDoor && heroScreenMember) {
      heroScreenDoor.hidden = !isDoor;
      heroScreenMember.hidden = isDoor;
    }
  };
  if (heroTabDoor && heroTabMember) {
    heroTabDoor.addEventListener("click", function () { setHeroPane("door"); });
    heroTabMember.addEventListener("click", function () { setHeroPane("member"); });
    // Default device preview to Member App to match the training-app headline
    setHeroPane("member");
  }

  // Round 2 interactive hero simulators
  var unlockBtn = d.getElementById("hero-unlock-btn");
  var doorFeed = d.getElementById("hero-door-feed");
  var doorPill = d.getElementById("hero-door-status");
  var checkinsEl = d.getElementById("hero-checkins-count");
  var devCheckinsEl = d.getElementById("dev-checkins-count");
  var checkins = 186;
  if (unlockBtn && doorFeed) {
    unlockBtn.addEventListener("click", function () {
      var isNb = activeLang === "nb";
      checkins += 1;
      if (checkinsEl) checkinsEl.textContent = String(checkins);
      if (devCheckinsEl) devCheckinsEl.textContent = String(checkins);
      var now = new Date();
      var hh = String(now.getHours()).padStart(2, "0");
      var mm = String(now.getMinutes()).padStart(2, "0");
      var li = d.createElement("li");
      var gymLabel = activeGym || (isNb ? "Eiertest" : "Owner test");
      var sp = d.createElement("span"); sp.className = "num"; sp.textContent = hh + ":" + mm;
      var b = d.createElement("b"); b.textContent = gymLabel + " (test)";
      var i = d.createElement("i"); i.className = "ok"; i.textContent = isNb ? "\u00c5pnet" : "Granted";
      li.appendChild(sp); li.appendChild(b); li.appendChild(i);
      doorFeed.insertBefore(li, doorFeed.firstChild);
      while (doorFeed.children.length > 3) doorFeed.removeChild(doorFeed.lastChild);
      if (doorPill) {
        doorPill.classList.add("is-pulse");
        setTimeout(function () { doorPill.classList.remove("is-pulse"); }, 900);
      }
      unlockBtn.textContent = isNb ? "D\u00f8r \u00e5pnet \u2713" : "Door unlocked \u2713";
      setTimeout(function () {
        unlockBtn.textContent = activeLang === "nb" ? NB_TEXT.hero_unlock_btn : EN_TEXT.hero_unlock_btn;
      }, 1800);
    });
  }

  var logSetBtn = d.getElementById("hero-logset-btn");
  var setBadge = d.getElementById("hero-set-badge");
  var restTimerEl = d.getElementById("hero-rest-timer");
  var devRestClock = d.getElementById("dev-rest-clock");
  var devSetBadge = d.getElementById("dev-set-badge");
  var restHandle = null;
  if (logSetBtn) {
    logSetBtn.addEventListener("click", function () {
      var isNb = activeLang === "nb";
      if (restHandle) clearInterval(restHandle);
      logSetBtn.classList.add("is-done");
      logSetBtn.textContent = isNb ? "Logget \u00b7 26 kg \u2713" : "Logged \u00b7 26 kg \u2713";
      if (setBadge) {
        setBadge.textContent = isNb ? "Ny rekord \u00b7 +2 kg fra 24 kg" : "New PR \u00b7 +2 kg from 24 kg";
        setBadge.classList.add("is-good");
      }
      if (devSetBadge) {
        devSetBadge.textContent = isNb ? "Logget \u2713" : "Logged \u2713";
        devSetBadge.classList.add("is-good");
      }
      var secs = 165;
      var renderRest = function () {
        var m = String(Math.floor(secs / 60)).padStart(2, "0");
        var s = String(secs % 60).padStart(2, "0");
        if (devRestClock) devRestClock.textContent = m + ":" + s;
        if (!restTimerEl) return;
        restTimerEl.textContent = activeLang === "nb"
          ? "Hvile " + m + ":" + s + " \u00b7 Offline sikret"
          : "Rest " + m + ":" + s + " \u00b7 Offline ready";
      };
      renderRest();
      restHandle = setInterval(function () {
        secs -= 1;
        if (secs <= 0) {
          clearInterval(restHandle);
          restHandle = null;
          if (restTimerEl) {
            restTimerEl.textContent = activeLang === "nb"
              ? "Klar for neste sett \u00b7 26 kg"
              : "Ready for next set \u00b7 26 kg";
          }
          logSetBtn.classList.remove("is-done");
          logSetBtn.textContent = activeLang === "nb" ? NB_TEXT.member_log_btn : EN_TEXT.member_log_btn;
          return;
        }
        renderRest();
      }, 1000);
    });
  }

  var equipPills = d.querySelectorAll(".equip-pill[data-equip-ex]");
  var equipCountEl = d.getElementById("equip-ex-count");
  var equipRackEl = d.getElementById("equip-rack-note");
  var equipSyncEl = d.getElementById("equip-sync-state");
  var equipChanged = false;
  function recalcEquip() {
    if (!equipCountEl) return;
    var total = 0;
    var hasRack = false;
    equipPills.forEach(function (btn) {
      if (btn.classList.contains("is-on")) {
        total += Number(btn.getAttribute("data-equip-ex") || 0);
        if (btn.getAttribute("data-equip-rack") === "1") hasRack = true;
      }
    });
    equipCountEl.textContent = String(total);
    if (equipRackEl) {
      equipRackEl.textContent = activeLang === "nb"
        ? (hasRack ? "Stativtrinn: 24 \u2192 26 kg" : "Kun stang / kroppsvekt")
        : (hasRack ? "Rack step: 24 \u2192 26 kg" : "Barbell / bodyweight only");
    }
    if (equipSyncEl) {
      if (equipChanged) {
        equipSyncEl.textContent = activeLang === "nb"
          ? "Oppdatert \u00b7 " + total + " \u00f8velser"
          : "Updated \u00b7 " + total + " lifts";
      } else {
        equipSyncEl.textContent = "Live \u00b7 0 ms";
      }
    }
  }
  if (equipPills.length && equipCountEl) {
    equipPills.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = !btn.classList.contains("is-on");
        btn.classList.toggle("is-on", next);
        btn.setAttribute("aria-pressed", next ? "true" : "false");
        equipChanged = true;
        recalcEquip();
      });
    });
  }

  // Round 3 interactive Band 2 mini-screens
  var otpEl = d.getElementById("tour-otp-code");
  var otpTtlEl = d.getElementById("tour-otp-ttl");
  var tourOpenBtn = d.getElementById("tour-door-open");
  var tourRotBtn = d.getElementById("tour-otp-rotate");
  var tourDoorMsg = d.getElementById("tour-door-msg");
  var otpPool = ["992M-HXXW", "418K-NTRV", "735P-QFJM", "209B-WLCX"];
  var otpIdx = 0;
  var otpSec = 28;
  function renderOtpTtl() {
    if (!otpTtlEl) return;
    otpTtlEl.textContent = activeLang === "nb"
      ? "Ny kode om " + otpSec + " sek \u00b7 Anti-passback aktiv"
      : "New code in " + otpSec + "s \u00b7 Anti-passback on";
  }
  function rotateOtp() {
    otpIdx = (otpIdx + 1) % otpPool.length;
    otpSec = 30;
    if (otpEl) otpEl.textContent = otpPool[otpIdx];
    renderOtpTtl();
  }
  if (otpEl && otpTtlEl) {
    setInterval(function () {
      otpSec -= 1;
      if (otpSec <= 0) { rotateOtp(); return; }
      renderOtpTtl();
    }, 1000);
  }
  if (tourRotBtn) tourRotBtn.addEventListener("click", rotateOtp);
  if (tourOpenBtn) {
    tourOpenBtn.addEventListener("click", function () {
      var isNb = activeLang === "nb";
      tourOpenBtn.classList.add("is-done");
      tourOpenBtn.textContent = isNb ? "D\u00f8r \u00e5pnet (Salto KS) \u2713" : "Door unlocked (Salto KS) \u2713";
      if (tourDoorMsg) {
        tourDoorMsg.textContent = isNb
          ? "Signert hendelse logget i konsollen for " + (activeGym || defaultGymShort()) + "."
          : "Signed event logged in console for " + (activeGym || defaultGymShort()) + ".";
      }
      setTimeout(function () {
        tourOpenBtn.classList.remove("is-done");
        tourOpenBtn.textContent = activeLang === "nb" ? NB_TEXT.tour_door_open : EN_TEXT.tour_door_open;
      }, 2200);
    });
  }

  var barBtns = d.querySelectorAll(".mini-chip[data-bar-kg]");
  var barTotal = d.getElementById("tour-bar-total");
  var barPlates = d.getElementById("tour-bar-plates");
  var tourLogBtn = d.getElementById("tour-log-btn");
  var tourLogMsg = d.getElementById("tour-log-msg");
  var activeBarKg = "100";
  var plateMap = { "60": "20 kg", "80": "20 kg + 10 kg", "100": "20 kg + 20 kg", "120": "25 kg + 25 kg" };
  function renderBar() {
    if (barTotal) barTotal.textContent = activeBarKg + " kg \u00d7 5";
    if (barPlates) {
      barPlates.textContent = (activeLang === "nb" ? "Per side: " : "Per side: ") + (plateMap[activeBarKg] || "20 kg");
    }
  }
  barBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeBarKg = btn.getAttribute("data-bar-kg") || "100";
      barBtns.forEach(function (b) { b.classList.toggle("is-on", b === btn); });
      renderBar();
    });
  });
  if (tourLogBtn) {
    tourLogBtn.addEventListener("click", function () {
      var isNb = activeLang === "nb";
      tourLogBtn.classList.add("is-done");
      tourLogBtn.textContent = isNb ? "Sett logget \u00b7 Ny gull-PR \u2713" : "Set logged \u00b7 New gold PR \u2713";
      if (tourLogMsg) {
        tourLogMsg.textContent = isNb
          ? "Hviletimer 02:30 startet \u00b7 Lagret lokalt (offline-sikret)."
          : "Rest timer 02:30 started \u00b7 Saved locally (offline safe).";
      }
      setTimeout(function () {
        tourLogBtn.classList.remove("is-done");
        tourLogBtn.textContent = activeLang === "nb" ? NB_TEXT.tour_log_btn : EN_TEXT.tour_log_btn;
      }, 2200);
    });
  }

  var rackBtns = d.querySelectorAll(".mini-chip[data-rack-cur]");
  var rackBad = d.getElementById("tour-rack-bad");
  var rackGood = d.getElementById("tour-rack-good");
  var rackNote = d.getElementById("tour-rack-note");
  var activeRackCur = "24";
  var rackMap = {
    en: {
      "20": ["22.5 kg", "22 kg", "20 \u2192 22 kg (2 kg steps on the rack)"],
      "22.5": ["25.0 kg", "25 kg", "22.5 \u2192 25 kg (2.5 kg steps on the rack)"],
      "24": ["26.5 kg", "26 kg", "Learned from your gym's 2 kg dumbbell rack"],
      "28": ["30.5 kg", "30 kg", "28 \u2192 30 kg (avoids imaginary 30.5 kg)"]
    },
    nb: {
      "20": ["22,5 kg", "22 kg", "20 \u2192 22 kg (2 kg steg i manualstativet)"],
      "22.5": ["25,0 kg", "25 kg", "22,5 \u2192 25 kg (2,5 kg steg i stativet)"],
      "24": ["26,5 kg", "26 kg", "L\u00e6rt fra senterets 2 kg manualstativ"],
      "28": ["30,5 kg", "30 kg", "28 \u2192 30 kg (unng\u00e5r fiktive 30,5 kg)"]
    }
  };
  function renderRack() {
    var entry = rackMap[activeLang][activeRackCur];
    if (entry) {
      if (rackBad) rackBad.textContent = entry[0];
      if (rackGood) rackGood.textContent = entry[1];
      if (rackNote) rackNote.textContent = entry[2];
    }
  }
  rackBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeRackCur = btn.getAttribute("data-rack-cur") || "24";
      rackBtns.forEach(function (b) { b.classList.toggle("is-on", b === btn); });
      renderRack();
    });
  });

  var impBtns = d.querySelectorAll(".mini-chip[data-imp-src]");
  var impSub = d.getElementById("tour-imp-sub");
  var impMatch = d.getElementById("tour-imp-match");
  var activeImpSrc = "strong";
  var impMap = {
    en: {
      "strong": ["Strong export \u00b7 412 workouts found", "258 / 323 lifts"],
      "hevy": ["Hevy CSV \u00b7 318 workouts found", "264 / 310 lifts"],
      "fitnotes": ["FitNotes CSV \u00b7 520 workouts found", "241 / 285 lifts"]
    },
    nb: {
      "strong": ["Strong eksport \u00b7 412 \u00f8kter funnet", "258 / 323 \u00f8velser"],
      "hevy": ["Hevy CSV \u00b7 318 \u00f8kter funnet", "264 / 310 \u00f8velser"],
      "fitnotes": ["FitNotes CSV \u00b7 520 \u00f8kter funnet", "241 / 285 \u00f8velser"]
    }
  };
  function renderImp() {
    var entry = impMap[activeLang][activeImpSrc];
    if (entry) {
      if (impSub) impSub.textContent = entry[0];
      if (impMatch) impMatch.textContent = entry[1];
    }
  }
  impBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeImpSrc = btn.getAttribute("data-imp-src") || "strong";
      impBtns.forEach(function (b) { b.classList.toggle("is-on", b === btn); });
      renderImp();
    });
  });

  function applyLang(lang, updateUrl) {
    activeLang = lang === "nb" ? "nb" : "en";
    var isNb = activeLang === "nb";
    h.lang = activeLang;

    var meta = isNb ? NB_META : EN_META;
    d.title = meta.title;
    var md = d.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", meta.desc);
    var mol = d.querySelector('meta[property="og:locale"]');
    if (mol) mol.setAttribute("content", meta.ogLocale);
    var mot = d.querySelector('meta[property="og:title"]');
    if (mot) mot.setAttribute("content", meta.ogTitle);
    var mod = d.querySelector('meta[property="og:description"]');
    if (mod) mod.setAttribute("content", meta.ogDesc);

    var tMap = isNb ? NB_TEXT : EN_TEXT;
    i18nNodes.forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(tMap, k)) el.textContent = tMap[k];
    });
    var pMap = isNb ? NB_PH : EN_PH;
    phNodes.forEach(function (el) {
      var k = el.getAttribute("data-i18n-ph");
      if (Object.prototype.hasOwnProperty.call(pMap, k)) el.setAttribute("placeholder", pMap[k]);
    });
    var aMap = isNb ? NB_ARIA : EN_ARIA;
    ariaNodes.forEach(function (el) {
      var k = el.getAttribute("data-i18n-aria");
      if (Object.prototype.hasOwnProperty.call(aMap, k)) el.setAttribute("aria-label", aMap[k]);
    });
    var tiMap = isNb ? NB_TITLE : EN_TITLE;
    titleNodes.forEach(function (el) {
      var k = el.getAttribute("data-i18n-title");
      if (Object.prototype.hasOwnProperty.call(tiMap, k)) el.setAttribute("title", tiMap[k]);
    });

    langLinks.forEach(function (lnk) {
      var on = lnk.getAttribute("data-lang") === activeLang;
      lnk.classList.toggle("is-on", on);
      if (on) lnk.setAttribute("aria-current", "true");
      else lnk.removeAttribute("aria-current");
    });

    updateStaticPriceFormats();
    applyPreview(activeGym, activeColor, activeMembers);
    recalcEquip();
    renderOtpTtl();
    renderBar();
    renderRack();
    renderImp();
    syncPilotSummary();

    if (updateUrl && history && history.replaceState) {
      var uq = new URLSearchParams(location.search);
      if (isNb) uq.set("lang", "nb");
      else uq.delete("lang");
      var qStr = uq.toString();
      history.replaceState(null, "", location.pathname + (qStr ? "?" + qStr : "") + location.hash);
    }
  }

  langLinks.forEach(function (lnk) {
    lnk.addEventListener("click", function (ev) {
      ev.preventDefault();
      var targetLang = lnk.getAttribute("data-lang") || "en";
      applyLang(targetLang, true);
    });
  });

  var qGym = qs.get("gym");
  var qColor = qs.get("color");
  var qMembers = qs.get("members");
  var qAff = sanitizeAff(qs.get("pp_seller_code") || qs.get("aff") || qs.get("ref"));
  try {
    if (qAff) {
      sessionStorage.setItem("cf_partner_aff", qAff);
      activeAff = qAff;
    } else {
      activeAff = sanitizeAff(sessionStorage.getItem("cf_partner_aff"));
    }
  } catch (e) {
    activeAff = qAff;
  }
  if (pilotAff) pilotAff.value = activeAff;
  if (qGym && pilotGym) pilotGym.value = qGym;
  if (qGym || qColor || qMembers) {
    activeGym = String(qGym || "").replace(/[<>]/g, "").trim().slice(0, 60);
    activeColor = mapToCuratedSwatch(qColor || "#FF6B35");
    activeMembers = Math.max(50, Math.min(2000, Math.round(Number(qMembers) || 400)));
  }

  if (activeLang === "nb") {
    applyLang("nb", false);
  } else {
    updateStaticPriceFormats();
    applyPreview(activeGym, activeColor, activeMembers);
    recalcEquip();
    renderOtpTtl();
    renderBar();
    renderRack();
    renderImp();
    syncPilotSummary();
  }
})();
