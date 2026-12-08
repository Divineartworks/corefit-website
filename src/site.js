(function () {
  var d = document, h = d.documentElement;
  h.classList.add("js");
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var sda = window.CSS && CSS.supports && CSS.supports("animation-timeline: view()");
  var io = "IntersectionObserver" in window;

  var top = d.getElementById("top");
  if (top) {
    var solid = function () { top.classList.toggle("is-solid", scrollY > 60); };
    addEventListener("scroll", solid, { passive: true });
    solid();
  }

  if (!sda || reduce) {
    h.classList.add("no-sda");
    var screens = d.querySelectorAll(".screen");
    if (io && screens.length) {
      var steps = d.querySelectorAll(".step");
      var so = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          var n = Array.prototype.indexOf.call(steps, e.target);
          screens.forEach(function (s, i) { s.classList.toggle("on", i <= n); });
        });
      }, { rootMargin: "-45% 0px -45% 0px" });
      steps.forEach(function (s) { so.observe(s); });
    }
  }

  var dock = d.getElementById("dock"), cta = d.getElementById("hero-cta"), end = d.getElementById("kontakt");
  if (dock && io && cta && end) {
    var seen = { cta: true, end: false };
    var dx = new IntersectionObserver(function (es) {
      es.forEach(function (e) { seen[e.target === cta ? "cta" : "end"] = e.isIntersecting; });
      dock.classList.toggle("on", !seen.cta && !seen.end);
    });
    dx.observe(cta); dx.observe(end);
  }

  // Zero-login interactive product tour switcher
  var tourTabs = d.querySelectorAll(".tour__tab[data-tour]");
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

  // Transparent NOK tier + Gym Revenue OS ROI calculator + ?gym=&color=&members= branded preview mode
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
  var presets = d.querySelectorAll(".chip[data-members]");
  var tierCards = d.querySelectorAll(".tier[data-tier]");

  function fmtNok(n) {
    var s = String(Math.abs(Math.round(n))).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
    return (n < 0 ? "\u2212" : "") + s;
  }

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

  function computeRoi(rawMembers) {
    var members = Math.max(50, Math.min(2000, Math.round(Number(rawMembers) || 400)));
    activeMembers = members;
    var tierKey = members <= 300 ? "start" : (members <= 900 ? "vekst" : "kjede");
    var tierLabel = tierKey === "start" ? "Start-lisens" : (tierKey === "vekst" ? "Vekst-lisens" : "Flere sentre-lisens");
    var saasExMva = tierKey === "start" ? 4900 : (tierKey === "vekst" ? 5900 : 9900);
    var mvaOn = includeUnrecoverableMva();
    var saasCashMonthly = mvaOn ? Math.round(saasExMva * 1.25) : saasExMva;
    var saasCashAnnual = saasCashMonthly * 12;
    var arpm = 653;
    var retainedMembers = Math.round(members * 0.04);
    var retainedAnnual = retainedMembers * arpm * 12;
    var monthlyTubs = Math.round(members * 0.15);
    var gymGpPerTub = 126;
    var suppAnnual = monthlyTubs * gymGpPerTub * 12;
    var netAnnual = retainedAnnual + suppAnnual - saasCashAnnual;
    var tubsForFree = Math.ceil(saasCashMonthly / gymGpPerTub);
    var membersForFree = Math.ceil(saasCashAnnual / (arpm * 12));

    if (slider) slider.value = String(members);
    if (out) out.textContent = fmtNok(members);
    if (elRetNote) elRetNote.textContent = retainedMembers + " medlemmer/\u00e5r \u00b7 " + arpm + " kr/mnd snitt";
    setAmount(elRetKr, fmtNok(retainedAnnual), "kr/\u00e5r");
    if (elTubsNote) elTubsNote.textContent = monthlyTubs + " bokser/mnd \u00b7 " + gymGpPerTub + " kr/boks til senteret";
    setAmount(elSuppKr, fmtNok(suppAnnual), "kr/\u00e5r");
    if (elLicNote) {
      elLicNote.textContent = mvaOn
        ? "Etter " + tierLabel + " " + fmtNok(saasExMva) + " kr/mnd eks. mva (" + fmtNok(saasCashMonthly) + " kr/mnd \u00b7 " + fmtNok(saasCashAnnual) + " kr/\u00e5r inkl. mva)"
        : "Etter " + tierLabel + " " + fmtNok(saasExMva) + " kr/mnd eks. mva (" + fmtNok(saasCashAnnual) + " kr/\u00e5r)";
    }
    if (elNetKr) {
      elNetKr.classList.toggle("is-neg", netAnnual < 0);
      setAmount(elNetKr, (netAnnual >= 0 ? "+" : "") + fmtNok(netAnnual), "kr/\u00e5r");
    }
    if (elBreak) {
      elBreak.textContent = tubsForFree + " bokser/mnd eller " + membersForFree + " beholdte medlemmer/\u00e5r";
    }
    presets.forEach(function (btn) {
      btn.classList.toggle("is-on", Number(btn.getAttribute("data-members")) === members);
    });
    tierCards.forEach(function (card) {
      card.classList.toggle("is-active", card.getAttribute("data-tier") === tierKey);
    });
  }

  if (slider) {
    slider.addEventListener("input", function () { computeRoi(slider.value); });
    presets.forEach(function (btn) {
      btn.addEventListener("click", function () { computeRoi(btn.getAttribute("data-members")); });
    });
  }
  if (mvaToggle) {
    mvaToggle.addEventListener("click", function () {
      var next = mvaToggle.getAttribute("aria-checked") === "false";
      mvaToggle.setAttribute("aria-checked", next ? "true" : "false");
      computeRoi(activeMembers);
      syncPilotSummary();
    });
  }

  // Strict SHA-256 CSP-safe branded preview mode (?gym=<Name>&color=<#RRGGBB>&members=<N>&aff=<Code>)
  var activeColor = "#FF6B35";
  var activeGym = "";
  var activeAff = "";
  var ribbon = d.getElementById("preview-ribbon");
  var ribbonText = d.getElementById("preview-ribbon-text");
  var roiHeading = d.getElementById("roi-h");
  var gymInput = d.getElementById("preview-gym-input");
  var swatches = d.querySelectorAll(".swatch[data-color]");
  var btnApply = d.getElementById("preview-apply");
  var btnReset = d.getElementById("preview-reset");
  var btnCopy = d.getElementById("preview-copy");
  var elCopied = d.getElementById("preview-copied");

  // Curated WCAG-checked tokens matching src/site.css html[data-accent="..."] (zero inline CSS).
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
    var best = "#FF6B35";
    var bestDist = Infinity;
    for (var j = 0; j < curatedSwatches.length; j++) {
      var sw = curatedSwatches[j];
      var rm = (r + sw.r) / 2;
      var dr = r - sw.r, dg = g - sw.g, db = b - sw.b;
      var dist = (2 + rm / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rm) / 256) * db * db;
      if (dist < bestDist) {
        bestDist = dist;
        best = sw.hex;
      }
    }
    return best;
  }

  function sanitizeAff(raw) {
    var cleaned = String(raw || "").trim();
    return /^[A-Za-z0-9_-]{2,48}$/.test(cleaned) ? cleaned : "";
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

    if (cleanGym) {
      if (ribbon) ribbon.hidden = false;
      if (ribbonText) ribbonText.textContent = "Forh\u00e5ndsvisning for " + cleanGym;
      if (roiHeading) roiHeading.textContent = "Pris og regnestykke for " + cleanGym + ".";
    } else {
      if (ribbon) ribbon.hidden = true;
      if (roiHeading) roiHeading.textContent = "Fast lisens og \u00e6rlig regnestykke for ditt senter.";
    }
    if (membersVal) computeRoi(membersVal);
  }

  swatches.forEach(function (sw) {
    sw.addEventListener("click", function () {
      activeColor = sw.getAttribute("data-color") || "#FF6B35";
      swatches.forEach(function (s) { s.classList.toggle("is-on", s === sw); });
    });
  });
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
        history.replaceState(null, "", location.pathname + location.hash);
      }
    });
  }
  if (btnCopy) {
    btnCopy.addEventListener("click", function () {
      var nameVal = (gymInput && gymInput.value.trim()) || activeGym;
      var q = new URLSearchParams();
      if (nameVal) q.set("gym", nameVal);
      if (activeColor && activeColor !== "#FF6B35") q.set("color", activeColor);
      q.set("members", String(activeMembers));
      if (activeAff) q.set("aff", activeAff);
      var url = location.origin + location.pathname + (q.toString() ? "?" + q.toString() : "") + "#regnestykke";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          if (elCopied) elCopied.textContent = "Lenke kopiert.";
        }, function () {
          if (elCopied) elCopied.textContent = url;
        });
      } else if (elCopied) {
        elCopied.textContent = url;
      }
    });
  }

  var pilotGym = document.getElementById("pilot-gym");
  var pilotOrg = document.getElementById("pilot-org");
  var pilotAff = document.getElementById("pilot-aff");
  var pilotSummary = document.getElementById("pilot-summary");
  var pilotCopyBtn = document.getElementById("pilot-copy-btn");
  var pilotDemoBtn = document.getElementById("pilot-demo-btn");
  var pilotStatus = document.getElementById("pilot-status");

  function syncPilotSummary() {
    if (!pilotSummary) return;
    var m = activeMembers;
    var exMva = m <= 300 ? 4900 : (m <= 900 ? 5900 : 9900);
    var mvaOn = includeUnrecoverableMva();
    var license = mvaOn
      ? fmtNok(exMva) + " kr/mnd eks. mva (" + fmtNok(Math.round(exMva * 1.25)) + " kr inkl. mva)"
      : fmtNok(exMva) + " kr/mnd eks. mva";
    var netText = elNetKr ? elNetKr.textContent.trim() : "";
    var affNote = activeAff ? " \u00b7 selgerkode " + activeAff : "";
    pilotSummary.textContent = "Valgt st\u00f8rrelse: " + fmtNok(m) + " medlemmer \u00b7 veiledende lisens " + license + (netText ? " \u00b7 estimert nettoeffekt " + netText : "") + affNote + ".";
  }

  if (slider) {
    slider.addEventListener("input", syncPilotSummary);
    presets.forEach(function (btn) {
      btn.addEventListener("click", syncPilotSummary);
    });
  }
  if (pilotCopyBtn) {
    pilotCopyBtn.addEventListener("click", function () {
      var gymName = (pilotGym && pilotGym.value.trim()) || (gymInput && gymInput.value.trim()) || activeGym || "Uavhengig treningssenter";
      var orgVal = pilotOrg ? pilotOrg.value.trim() : "";
      var m = String(activeMembers);
      var q = new URLSearchParams();
      if (gymName && gymName !== "Uavhengig treningssenter") q.set("gym", gymName);
      if (activeColor && activeColor !== "#FF6B35") q.set("color", activeColor);
      q.set("members", m);
      if (activeAff) q.set("aff", activeAff);
      var demoUrl = location.origin + location.pathname + "?" + q.toString() + "#produkt";
      var briefLines = [
        "CoreFit pilotforesp\u00f8rsel",
        "Senter: " + gymName + (orgVal ? " (" + orgVal + ")" : ""),
        "Medlemmer: " + m,
        "Mva-grunnlag: " + (includeUnrecoverableMva() ? "Mva-unntatt senter (inkl. 25 % mva, mval. \u00a7 3-8)" : "Eks. mva (fullt mva-fradrag)"),
        "Estimert nettoeffekt: " + (elNetKr ? elNetKr.textContent.trim() : "se regnestykke"),
        "Skreddersydd forh\u00e5ndsvisning: " + demoUrl
      ];
      if (activeAff) briefLines.push("Selgerkode: " + activeAff);
      var brief = briefLines.join("\n");
      if (pilotStatus) pilotStatus.textContent = "Pilot-oppsett klargjort for " + gymName + ".";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(brief).then(function () {
          if (pilotStatus) pilotStatus.textContent = "Pilot-oppsett kopiert til utklippstavlen \u2014 klart til \u00e5 sende.";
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
      var gymName = (pilotGym && pilotGym.value.trim()) || (gymInput && gymInput.value.trim()) || "Ditt senter";
      applyPreview(gymName, activeColor, activeMembers);
      syncPilotSummary();
      var tour = document.getElementById("produkt");
      if (tour && tour.scrollIntoView) tour.scrollIntoView({ behavior: "smooth" });
      if (pilotStatus) pilotStatus.textContent = "Forh\u00e5ndsvisning aktivert for " + gymName + ".";
    });
  }

  var qs = new URLSearchParams(location.search);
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
    applyPreview(qGym || "", qColor || "#FF6B35", qMembers || 400);
  } else {
    computeRoi(400);
  }
  syncPilotSummary();
})();
