(function () {
  var d = document, h = d.documentElement;
  h.classList.add("js");
  var io = "IntersectionObserver" in window;

  var qs = new URLSearchParams(location.search);
  var activeLang = (qs.get("lang") || "").toLowerCase() === "nb" ? "nb" : "en";

  var NB_META = {
    title: "CoreFit \u2013 norsk senterkonsoll og medlemsapp for uavhengige treningssentre",
    desc: "CoreFit er programvare for uavhengige treningssentre: senterkonsoll, ubemannet d\u00f8rtilgang 05:00\u201323:00 og gratis medlemsapp. Fra 4 900 kr/mnd, d\u00f8rtilgang fra 5 900 kr/mnd. Overf\u00f8ring av betalinger gjennomg\u00e5s i en pilot.",
    ogLocale: "nb_NO",
    ogTitle: "CoreFit \u2013 appen medlemmene faktisk trener i",
    ogDesc: "Norsk senterkonsoll, ubemannet d\u00f8rtilgang 05:00\u201323:00 og gratis medlemsapp for uavhengige treningssentre. Fra 4 900 kr/mnd, d\u00f8rtilgang fra 5 900 kr/mnd."
  };

  var NB_TEXT = {
    tag_assume: "Antakelse",
    qr_note: "Kun illustrasjon. Koden kan ikke skannes.",
    deck_note: "Illustrasjon med eksempeldata",
    year_l1: "\u00d8kter og total vekt",
    year_l2: "Lengste rekke uker",
    year_l3: "Personlige rekorder",
    year_k: "\u00c5rsoppsummering",
    year_h: "Medlemmets \u00e5r p\u00e5 \u00e9n skjerm.",
    year_p: "\u00d8kter, l\u00f8ftet vekt, lengste rekke uker og rekorder, med senterets navn.",
    shot_checkin: "Innsjekkingskode, demomedlem. Med d\u00f8rtilgang sl\u00e5tt p\u00e5 viser appen ogs\u00e5 en \u00e5pneknapp.",
    shot_workout: "Aktiv \u00f8kt: hviletimer og ny rekord. Demomedlem.",
    shot_progress: "Fremgangsgrafer. Demomedlem.",
    shot_import: "Import av treningshistorikk.",
    shot_year: "\u00c5rsoppsummering. Demomedlem.",
    proof_2_dd: "Fra 5 900 kr/mnd \u00b7 Unloc, Salto, Shelly",
    shot_receipt: "\u00d8ktkvittering med nye rekorder. Demomedlem.",
    skip_link: "Hopp til innholdet",
    staging_strong: "Forh\u00e5ndsvisning f\u00f8r navnebytte",
    staging_rest: "CoreFit (arbeidstittel)",
    hero_tab_door: "Senterkonsoll",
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
    hero_eyebrow: "Programvare for uavhengige treningssentre",
    hero_h1: "Appen medlemmene faktisk trener\u00a0i.",
    hero_lead: "Ubemannet d\u00f8rtilgang, senterkonsoll og gratis medlemsapp \u2014 i ditt eget navn.",
    hero_cta_1: "Se konsoll & app",
    hero_cta_2: "Be om pilot",
    hero_brand_chip: "Forh\u00e5ndsvis",
    hero_brand_label: "Test med ditt senternavn",
    hero_door_open: "D\u00f8r 05:00\u201323:00 \u00b7 \u00c5pen",
    hero_unlock_btn: "Prøv døråpning (demo)",
    kpi_members: "Aktive medlemmer",
    kpi_members_sub: "+14 siste 30 d",
    deck_today: "I dag",
    kpi_checkins: "Innsjekk i dag",
    kpi_churn: "Kan slutte (14 d)",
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
    dev_kicker_member: "Aktiv økt · eksempeldata",
    dev_pr: "Rekord · +2 kg",
    dev_rest: "Hviletid",
    dev_set_1: "Sett 1",
    dev_set_2: "Sett 2",
    dev_door_row: "D\u00f8r 05:00\u201323:00",
    dev_open: "\u00c5pen",
    dev_kicker_door: "Ubemannet dør · eksempeldata",
    dev_pass_sub: "Rullerende 30s kode",
    proof_1_dt: "Pris",
    proof_1_dd: "Fra 4 900 kr/mnd",
    proof_2_dt: "D\u00f8rtilgang 05:00\u201323:00",
    proof_3_dt: "Spr\u00e5k",
    proof_3_dd: "Medlemsappen mest p\u00e5 norsk; konsollen ogs\u00e5 p\u00e5 engelsk",
    proof_4_dt: "Plattform",
    proof_4_dd: "Nettapp; ikke i app-butikkene enn\u00e5",
    studio_eyebrow: "Ekte skjermbilder \u00b7 demomedlem \u00b7 ingen innlogging",
    studio_h2: "Se medlemsappen f\u00f8r dere booker en\u00a0samtale.",
    studio_lead: "Bytt mellom skjermene under slik b\u00e5de senteret og medlemmene bruker dem hver dag.",
    tab_1_b: "Innsjekk",
    tab_1_s: "30 sek kode",
    tab_2_b: "\u00d8kt",
    tab_2_s: "Hviletimer og rekorder",
    tab_3_b: "Fremgang",
    tab_3_s: "Volum og maksl\u00f8ft",
    tab_4_b: "Import",
    tab_4_s: "Strong, Hevy, FitNotes",
    tab_5_b: "\u00c5ret",
    tab_5_s: "\u00c5rsoppsummering",
    cap_1_k: "Innsjekk",
    cap_1_h: "En kode som byttes hvert 30. sekund.",
    cap_1_p: "Innsjekkingskoden byttes hvert 30. sekund, så et skjermbilde slutter å virke innen ett minutt. Medlemmer uten aktivt medlemskap avvises, med 3 dagers frist ved forsinket betaling.",
    cap_1_l1: "D\u00f8rtilgang: fra planen til 5 900 kr/mnd",
    cap_1_l2: "Ingen ny åpning innen 15 sekunder",
    cap_1_l3: "Dørhendelser logges i konsollen",
    cap_2_k: "P\u00e5 gulvet med kritt",
    cap_2_h: "Neste vekt st\u00e5r der allerede.",
    cap_2_p: "Hvert sett \u00e5pner med et konkret forslag beregnet fra forrige \u00f8kt, med skivefordeling per side. Ett trykk logger settet, hviletimeren starter av seg selv, og ny rekord markeres tydelig i gull.",
    cap_2_l1: "Store trykkflater laget for \u00e9n h\u00e5nd mellom sett",
    cap_2_l2: "Lagres uten nett, synkroniseres senere",
    cap_2_l3: "254 norske \u00f8velser med muskel- og bevegelsestegning",
    cap_3_k: "Over tid",
    cap_3_h: "Fremgang medlemmene kan se.",
    cap_3_p: "Treningsvolum per uke og beregnet maksl\u00f8ft per \u00f8velse.",
    cap_3_l1: "Volum per uke",
    cap_3_l2: "Beregnet maksl\u00f8ft",
    cap_3_l3: "Personlige rekorder",
    cap_4_k: "Null friksjon ved bytte",
    cap_4_h: "Medlemmene kan ta med seg treningsloggen.",
    cap_4_p: "Importer fra Strong, Hevy eller FitNotes: forhåndsvis først, angre med ett klikk. I vår test ble 258 av 323 øvelsesnavn gjenkjent automatisk.",
    cap_4_l1: "Forhåndsvisning før lagring",
    cap_4_l2: "Gratis for alle medlemmer \u2014 ingen betalingsmur i appen",
    cap_4_l3: "Medlemmene kan eksportere egne data",
    ops_eyebrow: "Bygget for ubemannede sentre",
    ops_h2: "Ubemannet kl.\u00a005:30: vi tester på din dør i\u00a0piloten.",
    ops_lead: "I piloten sjekker vi overføringen av betalinger og døra deres før dere skrur av gammelt system.",
    rule_1_h: "Overføring av AvtaleGiro og Vipps",
    rule_1_p: "Piloten starter med en gjennomgang av betalingsavtalene deres. Vi har ikke testet en flytting fra deres nåværende leverandør, så vi lover verken dato eller bytte uten opphold før det er gjort.",
    rule_2_h: "Ubemannet tilgang 05:00\u201323:00",
    rule_2_p: "Sett åpningstider. Systemet sender et signert åpnesignal til Unloc-, Salto KS- eller Shelly-lås. Avtal en reserveplan for nettbrudd.",
    rule_3_h: "Senteret ditt. Ikke en amerikansk kjede.",
    rule_3_p: "Medlemmene m\u00f8ter ditt senternavn, din profilfarge og kun \u00f8velser som kan gj\u00f8res p\u00e5 utstyret dere faktisk eier \u2014 enten dere har bemanning p\u00e5 kvelden eller driver helubemannet i distriktet.",
    rule_4_h: "Dataene er deres",
    rule_4_p: "Senterkonsollen finnes på norsk og engelsk. Medlemsappen er i hovedsak på norsk i dag. Data kan eksporteres.",
    rack_eyebrow: "Bygget rundt stativet ditt",
    rack_sr_instead: "I stedet for ",
    rack_lead: "En blind 2,5 kg-regel gjør 24 kg om til 26,5 kg, en manual som ikke finnes. CoreFit kjenner stativet: 24 blir 26.",
    craft_1_h: "Dagens \u00f8kt p\u00e5 ett trykk",
    craft_1_p: "Programmet vet hvilken uke det er, viser \u00f8velser og estimert tid, og har 254 \u00f8velser med bevegelses- og muskeltegning.",
    craft_2_h: "Skiver, hviletimer & gull-PR",
    craft_2_p: "Skivefordeling per side st\u00e5r under vekten. Ett trykk logger settet, hvilen teller ned, og ny rekord feires i gull.",
    craft_3_h: "Settene venter p\u00e5 nettet",
    craft_3_p: "Virker uten dekning i kjelleren. Synkroniserer når nettet er tilbake.",
    shelf_eyebrow: "Valgfritt tillegg · avslått i dag",
    shelf_h2: "Valgfritt: salg av kosttilskudd i\u00a0resepsjonen.",
    shelf_lead: "Slår dere det på, kan medlemmene forhåndsbestille forseglet kreatin, elektrolytter og protein i appen og hente i skranken.",
    shelf_f1_dt: "Senterets andel av fortjenesten",
    shelf_f1_dd: "70 % (ca. 126 kr per boks, antatt)",
    shelf_f2_dt: "Bokser i måneden som dekker Vekst",
    shelf_f2_dd: "47 (med samme antakelse)",
    shelf_f3_dt: "Norsk matmoms",
    shelf_f3_dd: "15 % på kosttilskudd",
    shelf_cta: "Se pilotoppsett",
    shelf_note: "Leverandør og lagervilkår avtales før dette slås på.",
    roi_eyebrow: "Pris og regneeksempel",
    roi_h2: "Fast pris og et regnestykke du kan\u00a0sjekke.",
    roi_lead: "Norsk prisliste. 0 % MVA — BLACKFORGE AS (org.nr 937 768 532) er ikke MVA-registrert. Medlemmene trener gratis.",
    t1_h: "Start",
    t1_cap: "Inntil 300 medlemmer",
    t2_h: "Vekst",
    t2_cap: "300\u2013900 medlemmer",
    t3_h: "Flere sentre",
    t3_cap: "900+ medlemmer",
    tier_unit: "kr/mnd (0 % MVA)",
    t1_l1: "Gratis medlemsapp p\u00e5 norsk (ubegrenset bruk)",
    t1_l2: "Senterkonsoll, medlemsregister & utstyrsprofil",
    t1_l3: "30 sek innsjekkingskode + import av historikk",
    t2_l1: "Alt i Start + ubemannet d\u00f8rtilgang (05:00\u201323:00)",
    t2_l2: "Eget senternavn, logo og profilfarge i hele appen",
    t2_l3: "Valgfri 70/30-deling p\u00e5 kosttilskudd i resepsjon/app",
    t3_l1: "Alt i Vekst p\u00e5 tvers av flere lokasjoner",
    t3_l2: "Kobling til dørlås, e-faktura og regnskapseksport (Norge)",
    t3_l3: "Prioritert hjelp med overføring av AvtaleGiro og Vipps",
    roi_reset: "Tilbakestill",
    roi_slider_lbl: "Aktive medlemmer i ditt senter",
    roi_mva_lbl: "Vis kostnaden hvis 25 % MVA kommer senere (i dag 0 %)",
    roi_brand_title: "Delbar forh\u00e5ndsvisning i senterets profilfarge",
    lbl_gym_name: "Senternavn",
    roi_apply: "Oppdater forh\u00e5ndsvisning",
    roi_copy: "Kopier delbar lenke",
    book_ret_dt: "Medlemsinntekt du beholder",
    book_supp_dt: "Valgfritt tillegg, ikke med over: salg av kosttilskudd",
    book_net_dt: "Beregnet gevinst etter lisens, uten kosttilskudd",
    book_be_dt: "Det som dekker lisensen",
    roi_fx_note: "Norske priser (NOK) · andre valutaer er omtrentlig omregning",
    roi_foot: "Dette er antakelser, ikke resultater. Gjennomsnittlig medlemspris 653 kr/mnd: SATS Norge, rapport for 1. kvartal 2026 (en stor kjede; din pris kan være en annen). Du beholder 4 flere av 100 medlemmer i året: vår antakelse, ikke målt. Kosttilskudd: 15 av 100 medlemmer kjøper én boks i måneden, 180 kr i dekningsbidrag, 70 % til senteret: antakelse. 0 % MVA — BLACKFORGE AS er ikke MVA-registrert. Treningsmedlemskap er unntatt MVA, så bryteren viser kostnaden din hvis 25 % MVA kommer senere. Kun et regneeksempel — ikke en garanti.",
    ready_eyebrow: "\u00c6rlig leveransestatus",
    ready_h2: "Det som kj\u00f8rer i dag \u2014 og det som settes opp med ditt\u00a0senter.",
    ready_live_h: "Bygget og klargjort for pilotsentre",
    ready_l1: "Medlemsapp: 254 øvelser, vekter etter stativet, virker uten nett",
    ready_l2: "Konsoll: utstyr, medlemmer i fare for å slutte, profil",
    ready_l3: "Dørtilgang 05:00–23:00 og 30-sekunderskoder (testes på din lås i piloten)",
    ready_l4: "Duplikatsikret import fra Strong, Hevy og FitNotes med 1-klikks angring",
    ready_l5: "Faktura- og regnskapsfiler for Norge (kontrolleres med dere ved oppstart)",
    ready_pilot_h: "Skreddersys i pilotoppstart",
    pilot_l1: "Gjennomgang av AvtaleGiro- og Vipps-betalingene",
    pilot_l2: "Fysisk d\u00f8rtest mot deres eksisterende Unloc, Salto KS eller Shelly-rel\u00e9",
    pilot_l3: "Versjoner i App Store / Google Play (nettapp i dag)",
    pilot_l4: "Valgfritt 70/30-salg i resepsjonen",
    pilot_aria: "Pilot-oppsett for ditt senter",
    pilot_eyebrow: "Privat pilotforh\u00e5ndsvisning",
    pilot_h2: "Klargj\u00f8r en pilot for ditt\u00a0senter.",
    pilot_lead: "Egen nettadresse og konsolltilgang settes opp når piloten starter. Kopier et kort sammendrag eller forhåndsvis under.",
    lbl_org: "Kommune eller org.nr (valgfritt)",
    pilot_copy_btn: "Kopier ferdig pilot-oppsett",
    pilot_demo_btn: "\u00c5pne skreddersydd demo",
    foot_disclosure: "Forh\u00e5ndsvisning f\u00f8r navnebytte \u00b7 CoreFit Gym OS (arbeidstittel; BLACKFORGE AS driver ikke corefit.no) \u00b7 0 % MVA \u2014 BLACKFORGE AS er ikke MVA-registrert (org.nr 937 768 532). Privat pilotforh\u00e5ndsvisning \u2014 eget domene og konsolltilgang klargj\u00f8res ved pilotoppstart.",
    foot_disclosure_prod: "Drevet av BLACKFORGE AS (org.nr 937 768 532 \u00b7 0 % MVA \u2014 ikke MVA-registrert inntil lovp\u00e5lagt grense).",
    foot_note: "Laget av BLACKFORGE AS for uavhengige treningssentre. Appskjermene er ekte bilder med et demomedlem; konsollvisningen og andre simuleringer er illustrasjoner; bildene av treningssentre er laget med KI. Ingen informasjonskapsler, ingen sporing.",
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
    stage_aria: "Illustrasjon av senterkonsoll og medlemsapp",
    feed_aria: "Siste hendelser fra d\u00f8rsystemet",
    proof_aria: "N\u00f8kkelfakta for norske sentre",
    tabs_aria: "Velg skjermbilde",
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
  var EN_FX_NOTE = "Norwegian prices (NOK) · other currencies are rough conversions";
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
          ? "Veiledende omregning i " + cur.code + " · faktureres i NOK"
          : "Indicative " + cur.code + " equivalent · billed in NOK";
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
    var netAnnual = retainedAnnual - saasCashAnnual; // supplements are optional: never in the headline figure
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
        ? retainedMembers + " flere medlemmer beholdt i \u00e5ret \u00b7 " + moneyStr(arpm, cur) + " " + moUnit + " hver"
        : retainedMembers + " more members kept a year \u00b7 " + moneyStr(arpm, cur) + " " + moUnit + " each";
    }
    setAmount(elRetKr, moneyStr(retainedAnnual, cur), yrUnit);
    if (elTubsNote) {
      elTubsNote.textContent = isNb
        ? monthlyTubs + " bokser/mnd \u00b7 " + moneyStr(gymGpPerTub, cur) + " " + shortUnit + "/boks til senteret"
        : monthlyTubs + " tubs/mo \u00b7 " + moneyStr(gymGpPerTub, cur) + " " + shortUnit + "/tub to gym";
    }
    setAmount(elSuppKr, "+" + moneyStr(suppAnnual, cur), yrUnit);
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
        ? membersForFree + " beholdte medlemmer i \u00e5ret"
        : membersForFree + " retained members a year";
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
    { hex: "#D4AF37", r: 212, g: 175, b: 55 },
    { hex: "#10B981", r: 16, g: 185, b: 129 },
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
      pilotSummary.textContent = "Valgt st\u00f8rrelse: " + fmtNum(m) + " medlemmer \u00b7 veiledende lisens " + licNb + (netText ? " \u00b7 beregnet gevinst uten kosttilskudd (antakelser) " + netText : "") + affNb + ".";
    } else {
      var licEn = mvaOn
        ? fmtNum(baseNok) + " NOK/mo (" + fmtNum(Math.round(baseNok * 1.25)) + " NOK incl. 25% modeled VAT)"
        : fmtNum(baseNok) + " NOK/mo (0% VAT/MVA \u2014 not VAT-registered)";
      var affEn = activeAff ? " \u00b7 partner code " + activeAff : "";
      pilotSummary.textContent = "Selected size: " + fmtNum(m) + " members \u00b7 guide license " + licEn + (netText ? " \u00b7 estimated gain without supplements (assumptions) " + netText : "") + affEn + ".";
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
        "Mva-grunnlag: " + (includeUnrecoverableMva() ? "Fremtidig 25 % ikke-fradragsberettiget mva simulert" : "0 % MVA \u2014 BLACKFORGE AS er ikke MVA-registrert"),
        "Beregnet gevinst uten kosttilskudd (antakelser): " + (elNetKr ? elNetKr.textContent.trim() : "se regnestykke"),
        "Skreddersydd forh\u00e5ndsvisning: " + demoUrl
      ] : [
        "CoreFit pilot request",
        "Gym: " + gymName + (orgVal ? " (" + orgVal + ")" : ""),
        "Members: " + m,
        "VAT/MVA basis: " + (includeUnrecoverableMva() ? "Future 25% non-deductible VAT modeled" : "0% VAT/MVA \u2014 BLACKFORGE AS is not VAT-registered"),
        "Estimated gain without supplements (assumptions): " + (elNetKr ? elNetKr.textContent.trim() : "see ROI calculator"),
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
    // Default to the gym console: it is what the gym owner gets
    setHeroPane("door");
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
    syncPilotSummary();
  }
})();
