(function () {
  var d = document, h = d.documentElement;
  h.classList.add("js");
  var io = "IntersectionObserver" in window;

  var top = d.getElementById("top");
  if (top) {
    var solid = function () { top.classList.toggle("is-solid", scrollY > 40); };
    addEventListener("scroll", solid, { passive: true });
    solid();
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
  var presets = d.querySelectorAll(".chip[data-members]");
  var tierCards = d.querySelectorAll(".tier[data-tier]");
  var liveGymEls = d.querySelectorAll("[data-live-gym]");
  var liveGymShortEls = d.querySelectorAll("[data-live-gym-short]");
  var liveMemberEls = d.querySelectorAll("[data-live-members]");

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
    var saasBaseNok = tierKey === "start" ? 4900 : (tierKey === "vekst" ? 5900 : 9900);
    var mvaOn = includeUnrecoverableMva();
    var saasCashMonthly = mvaOn ? Math.round(saasBaseNok * 1.25) : saasBaseNok;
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
    liveMemberEls.forEach(function (el) { el.textContent = fmtNok(members); });
    if (elRetNote) elRetNote.textContent = retainedMembers + " medlemmer/\u00e5r \u00b7 " + arpm + " kr/mnd snitt";
    setAmount(elRetKr, fmtNok(retainedAnnual), "kr/\u00e5r");
    if (elTubsNote) elTubsNote.textContent = monthlyTubs + " bokser/mnd \u00b7 " + gymGpPerTub + " kr/boks til senteret";
    setAmount(elSuppKr, fmtNok(suppAnnual), "kr/\u00e5r");
    if (elLicNote) {
      elLicNote.textContent = mvaOn
        ? "Etter " + tierLabel + " " + fmtNok(saasBaseNok) + " kr/mnd (" + fmtNok(saasCashMonthly) + " kr/mnd \u00b7 " + fmtNok(saasCashAnnual) + " kr/\u00e5r inkl. 25 % simulert MVA)"
        : "Etter " + tierLabel + " " + fmtNok(saasBaseNok) + " kr/mnd (0 % MVA \u00b7 " + fmtNok(saasCashAnnual) + " kr/\u00e5r)";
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
    slider.addEventListener("input", function () { computeRoi(slider.value); syncPilotSummary(); });
    presets.forEach(function (btn) {
      btn.addEventListener("click", function () { computeRoi(btn.getAttribute("data-members")); syncPilotSummary(); });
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

    var displayFull = cleanGym || "Nordisk Styrke \u00b7 Stavanger";
    var displayShort = cleanGym || "Nordisk Styrke";
    liveGymEls.forEach(function (el) { el.textContent = displayFull; });
    liveGymShortEls.forEach(function (el) { el.textContent = displayShort; });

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
    var license = mvaOn
      ? fmtNok(baseNok) + " kr/mnd (" + fmtNok(Math.round(baseNok * 1.25)) + " kr inkl. 25 % simulert MVA)"
      : fmtNok(baseNok) + " kr/mnd (0 % MVA \u2014 ikke MVA-registrert)";
    var netText = elNetKr ? elNetKr.textContent.trim() : "";
    var affNote = activeAff ? " \u00b7 selgerkode " + activeAff : "";
    pilotSummary.textContent = "Valgt st\u00f8rrelse: " + fmtNok(m) + " medlemmer \u00b7 veiledende lisens " + license + (netText ? " \u00b7 estimert nettoeffekt " + netText : "") + affNote + ".";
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
        "Mva-grunnlag: " + (includeUnrecoverableMva() ? "Fremtidig 25 % ikke-fradragsberettiget mva simulert (mval. \u00a7 3-8)" : "0 % MVA (BLACKFORGE AS ikke MVA-registrert enn\u00e5, mval. \u00a7 2-1)"),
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
      var topEl = d.getElementById("top");
      if (topEl && topEl.scrollIntoView) topEl.scrollIntoView({ behavior: "smooth" });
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
  // Round 2 interactive hero simulators (live Salto/Unloc door unlock + 26 kg set log & rest timer + equipment filter)
  var unlockBtn = d.getElementById("hero-unlock-btn");
  var doorFeed = d.getElementById("hero-door-feed");
  var doorPill = d.getElementById("hero-door-status");
  var checkinsEl = d.getElementById("hero-checkins-count");
  var checkins = 186;
  if (unlockBtn && doorFeed) {
    unlockBtn.addEventListener("click", function () {
      checkins += 1;
      if (checkinsEl) checkinsEl.textContent = String(checkins);
      var now = new Date();
      var hh = String(now.getHours()).padStart(2, "0");
      var mm = String(now.getMinutes()).padStart(2, "0");
      var li = d.createElement("li");
      var gymLabel = activeGym || "Eiertest";
      var sp = d.createElement("span"); sp.className = "num"; sp.textContent = hh + ":" + mm;
      var b = d.createElement("b"); b.textContent = gymLabel + " (test)";
      var em = d.createElement("em"); em.textContent = "30s engangskode \u00b7 Salto KS";
      var i = d.createElement("i"); i.className = "ok"; i.textContent = "\u00c5pnet";
      li.appendChild(sp); li.appendChild(b); li.appendChild(em); li.appendChild(i);
      doorFeed.insertBefore(li, doorFeed.firstChild);
      while (doorFeed.children.length > 3) doorFeed.removeChild(doorFeed.lastChild);
      if (doorPill) {
        doorPill.classList.add("is-pulse");
        setTimeout(function () { doorPill.classList.remove("is-pulse"); }, 900);
      }
      unlockBtn.textContent = "D\u00f8r \u00e5pnet \u2713";
      setTimeout(function () { unlockBtn.textContent = "Test d\u00f8r\u00e5pning"; }, 1800);
    });
  }

  var logSetBtn = d.getElementById("hero-logset-btn");
  var setBadge = d.getElementById("hero-set-badge");
  var restTimerEl = d.getElementById("hero-rest-timer");
  var restHandle = null;
  if (logSetBtn) {
    logSetBtn.addEventListener("click", function () {
      if (restHandle) clearInterval(restHandle);
      logSetBtn.classList.add("is-done");
      logSetBtn.textContent = "Logget \u00b7 26 kg \u2713";
      if (setBadge) {
        setBadge.textContent = "Ny rekord \u00b7 +2 kg fra 24 kg";
        setBadge.classList.add("is-good");
      }
      var secs = 165;
      var renderRest = function () {
        if (!restTimerEl) return;
        var m = String(Math.floor(secs / 60)).padStart(2, "0");
        var s = String(secs % 60).padStart(2, "0");
        restTimerEl.textContent = "Hvile " + m + ":" + s + " \u00b7 Offline sikret";
      };
      renderRest();
      restHandle = setInterval(function () {
        secs -= 1;
        if (secs <= 0) {
          clearInterval(restHandle);
          restHandle = null;
          if (restTimerEl) restTimerEl.textContent = "Klar for neste sett \u00b7 26 kg";
          logSetBtn.classList.remove("is-done");
          logSetBtn.textContent = "Logg sett 26 kg";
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
  if (equipPills.length && equipCountEl) {
    var recalcEquip = function () {
      var total = 0;
      var hasRack = false;
      equipPills.forEach(function (btn) {
        if (btn.classList.contains("is-on")) {
          total += Number(btn.getAttribute("data-equip-ex") || 0);
          if (btn.getAttribute("data-equip-rack") === "1") hasRack = true;
        }
      });
      equipCountEl.textContent = String(total);
      if (equipRackEl) equipRackEl.textContent = hasRack ? "Stativtrinn: 24 \u2192 26 kg" : "Kun stang / kroppsvekt";
      if (equipSyncEl) equipSyncEl.textContent = "Oppdatert \u00b7 " + total + " \u00f8velser";
    };
    equipPills.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = !btn.classList.contains("is-on");
        btn.classList.toggle("is-on", next);
        btn.setAttribute("aria-pressed", next ? "true" : "false");
        recalcEquip();
      });
    });
  }

  // Round 3 interactive Band 2 mini-screens (live 30s OTP door check-in, barbell plate math, 26 kg rack step, CSV import)
  var otpEl = d.getElementById("tour-otp-code");
  var otpTtlEl = d.getElementById("tour-otp-ttl");
  var tourOpenBtn = d.getElementById("tour-door-open");
  var tourRotBtn = d.getElementById("tour-otp-rotate");
  var tourDoorMsg = d.getElementById("tour-door-msg");
  var otpPool = ["992M-HXXW", "418K-NTRV", "735P-QFJM", "209B-WLCX"];
  var otpIdx = 0;
  var otpSec = 28;
  function rotateOtp() {
    otpIdx = (otpIdx + 1) % otpPool.length;
    otpSec = 30;
    if (otpEl) otpEl.textContent = otpPool[otpIdx];
    if (otpTtlEl) otpTtlEl.textContent = "Ny kode om 30 sek \u00b7 Anti-passback aktiv";
  }
  if (otpEl && otpTtlEl) {
    setInterval(function () {
      otpSec -= 1;
      if (otpSec <= 0) { rotateOtp(); return; }
      otpTtlEl.textContent = "Ny kode om " + otpSec + " sek \u00b7 Anti-passback aktiv";
    }, 1000);
  }
  if (tourRotBtn) tourRotBtn.addEventListener("click", rotateOtp);
  if (tourOpenBtn) {
    tourOpenBtn.addEventListener("click", function () {
      tourOpenBtn.classList.add("is-done");
      tourOpenBtn.textContent = "D\u00f8r \u00e5pnet (Salto KS) \u2713";
      if (tourDoorMsg) tourDoorMsg.textContent = "Signert hendelse logget i konsollen for " + (activeGym || "Nordisk Styrke") + ".";
      setTimeout(function () {
        tourOpenBtn.classList.remove("is-done");
        tourOpenBtn.textContent = "\u00c5pne ytterd\u00f8r n\u00e5";
      }, 2200);
    });
  }

  var barBtns = d.querySelectorAll(".mini-chip[data-bar-kg]");
  var barTotal = d.getElementById("tour-bar-total");
  var barPlates = d.getElementById("tour-bar-plates");
  var tourLogBtn = d.getElementById("tour-log-btn");
  var tourLogMsg = d.getElementById("tour-log-msg");
  var plateMap = { "60": "Per side: 20 kg", "80": "Per side: 20 kg + 10 kg", "100": "Per side: 20 kg + 20 kg", "120": "Per side: 25 kg + 25 kg" };
  barBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var kg = btn.getAttribute("data-bar-kg");
      barBtns.forEach(function (b) { b.classList.toggle("is-on", b === btn); });
      if (barTotal) barTotal.textContent = kg + " kg \u00d7 5";
      if (barPlates) barPlates.textContent = plateMap[kg] || "Per side: 20 kg";
    });
  });
  if (tourLogBtn) {
    tourLogBtn.addEventListener("click", function () {
      tourLogBtn.classList.add("is-done");
      tourLogBtn.textContent = "Sett logget \u00b7 Ny gull-PR \u2713";
      if (tourLogMsg) tourLogMsg.textContent = "Hviletimer 02:30 startet \u00b7 Lagret lokalt (offline-sikret).";
      setTimeout(function () {
        tourLogBtn.classList.remove("is-done");
        tourLogBtn.textContent = "Logg sett \u00b7 start hvile";
      }, 2200);
    });
  }

  var rackBtns = d.querySelectorAll(".mini-chip[data-rack-cur]");
  var rackBad = d.getElementById("tour-rack-bad");
  var rackGood = d.getElementById("tour-rack-good");
  var rackNote = d.getElementById("tour-rack-note");
  var rackMap = {
    "20": ["22,5 kg", "22 kg", "20 \u2192 22 kg (2 kg steg i manualstativet)"],
    "22.5": ["25,0 kg", "25 kg", "22,5 \u2192 25 kg (2,5 kg steg i stativet)"],
    "24": ["26,5 kg", "26 kg", "L\u00e6rt fra senterets 2 kg manualstativ"],
    "28": ["30,5 kg", "30 kg", "28 \u2192 30 kg (unng\u00e5r fiktive 30,5 kg)"]
  };
  rackBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var k = btn.getAttribute("data-rack-cur");
      rackBtns.forEach(function (b) { b.classList.toggle("is-on", b === btn); });
      var entry = rackMap[k];
      if (entry) {
        if (rackBad) rackBad.textContent = entry[0];
        if (rackGood) rackGood.textContent = entry[1];
        if (rackNote) rackNote.textContent = entry[2];
      }
    });
  });

  var impBtns = d.querySelectorAll(".mini-chip[data-imp-src]");
  var impSub = d.getElementById("tour-imp-sub");
  var impMatch = d.getElementById("tour-imp-match");
  var impMap = {
    "strong": ["Strong eksport \u00b7 412 \u00f8kter funnet", "258 / 323 \u00f8velser"],
    "hevy": ["Hevy CSV \u00b7 318 \u00f8kter funnet", "264 / 310 \u00f8velser"],
    "fitnotes": ["FitNotes CSV \u00b7 520 \u00f8kter funnet", "241 / 285 \u00f8velser"]
  };
  impBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var k = btn.getAttribute("data-imp-src");
      impBtns.forEach(function (b) { b.classList.toggle("is-on", b === btn); });
      var entry = impMap[k];
      if (entry) {
        if (impSub) impSub.textContent = entry[0];
        if (impMatch) impMatch.textContent = entry[1];
      }
    });
  });

  syncPilotSummary();
})();
