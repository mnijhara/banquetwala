// Banquetwala v20 — static site, no backend, no external requests.
// Sample listings illustrate format only; real listings are confidential.
// ============================================================
// CONTACT CONFIG — EDIT ONLY THIS BLOCK when contact details are ready.
// Paste the public WhatsApp number (country code + number, digits only,
// e.g. "919999999999") and/or public email between the quotes below.
// While both are empty, every form stays copy-only and no send buttons
// or broken links appear. Once filled, all enquiry / booking / intake /
// shortlist forms automatically gain "Send on WhatsApp" and
// "Send by email" buttons with the message prefilled. Nothing else
// in this file needs to change.
// ============================================================
var CONFIG = {
  whatsappNumber: "",
  email: ""
};

(function () {
  "use strict";

  // Mobile nav
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("siteNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
  }


  // ---- Contact send buttons (driven by CONFIG at top of file) ----
  function contactConfigured() {
    var wa = String(CONFIG.whatsappNumber || "").replace(/[^0-9]/g, "");
    var em = String(CONFIG.email || "").trim();
    return { wa: /^[0-9]{10,15}$/.test(wa) ? wa : "",
             email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em) ? em : "" };
  }
  function contactButtons(text, subject) {
    var c = contactConfigured(), out = "";
    if (c.wa) out += ' <a class="btn btn-gold small" target="_blank" rel="noopener noreferrer" href="https://wa.me/' + c.wa + "?text=" + encodeURIComponent(text) + '">Send on WhatsApp</a>';
    if (c.email) out += ' <a class="btn btn-ghost small" href="mailto:' + c.email + "?subject=" + encodeURIComponent(subject || "Banquetwala enquiry") + "&body=" + encodeURIComponent(text) + '">Send by email</a>';
    return out;
  }
  function readyIntro(copyText, sendText) {
    var c = contactConfigured();
    return (c.wa || c.email) ? sendText : copyText;
  }

  // ---- Sample listings (home page only) ----
  var LISTINGS = [
    { id: "sample-1", type: "sale", tag: "For sale", title: "Banquet hall + lawn, owned property", city: "Delhi NCR", price: "₹6.5 Cr", capacity: 800, budgetLakh: 650, points: ["Capacity 800 guests", "12 years running, own catering", "Property + business together"], detail: ["Owned property with hall and lawn (sample)", "Licences shown as in order in this sample format", "Revenue range shared only with verified buyers"] },
    { id: "sample-2", type: "sale", tag: "For sale", title: "Marriage hall business, lease transfer", city: "Lucknow", price: "₹1.8 Cr", capacity: 500, budgetLakh: 180, points: ["Capacity 500 guests", "9 years lease remaining", "Bookings pipeline included"], detail: ["Business sale with lease transfer (sample)", "Landlord consent process explained before introduction", "Equipment inventory listed in the confidential pack"] },
    { id: "sample-3", type: "lease", tag: "For lease", title: "Wedding lawn with hall, ready to operate", city: "Jaipur", price: "₹3.5 lakh/month", capacity: 1200, budgetLakh: 42, points: ["Capacity 1,200 guests", "Kitchen, rooms and parking", "5-year lease, revenue-share possible"], detail: ["Annual rent equivalent ₹42 lakh in this sample", "Operator wanted before wedding season (sample)", "Deposit and escalation agreed in writing"] },
    { id: "sample-4", type: "lease", tag: "For lease", title: "City banquet hall, two floors", city: "Indore", price: "₹2.2 lakh/month", capacity: 600, budgetLakh: 26.4, points: ["Capacity 350 + 250 guests", "In-house decor team available", "Operator wanted before wedding season"], detail: ["Annual rent equivalent ₹26.4 lakh in this sample", "Two independent floors for parallel functions", "Existing staff transfer discussed with owner"] },
    { id: "sample-5", type: "partner", tag: "Partner / invest", title: "Resort-cum-banquet seeking working partner", city: "Hyderabad", price: "₹2 Cr for 40%", capacity: 1000, budgetLakh: 200, points: ["Capacity 1,000 guests, 20 rooms", "Owner keeps majority", "Partner to run bookings & operations"], detail: ["Working partner role, not passive investment (sample)", "Equity and exit terms in a written agreement", "Books shared after budget verification"] },
    { id: "sample-6", type: "equipment", tag: "Equipment", title: "Full banquet kitchen + furniture lot", city: "Delhi NCR", price: "₹28 lakh", capacity: 800, budgetLakh: 28, points: ["500 chairs, 60 tables, crockery for 800", "Commercial kitchen, 2 generators", "Sold as one lot, hall closing"], detail: ["Lot suits an ~800-guest hall (sample)", "Inspection and quantity count before payment", "Seller identity confidential until serious enquiry"] },
    { id: "sample-7", type: "sale", tag: "For sale", title: "Compact city hall, business sale", city: "Mumbai", price: "₹3.2 Cr", capacity: 350, budgetLakh: 320, points: ["Capacity 350 guests", "Corporate + birthday demand", "Lease transfer with renewal option"], detail: ["Business value separated from property in this sample", "Licence file checked before buyer introduction", "Handover support through one season discussed"] },
    { id: "sample-8", type: "lease", tag: "For lease", title: "Convention-style hall with parking", city: "Bengaluru", price: "₹4 lakh/month", capacity: 900, budgetLakh: 48, points: ["Capacity 900 guests", "Large parking, generator backup", "Long lease preferred"], detail: ["Annual rent equivalent ₹48 lakh in this sample", "Suits weddings and corporate events", "Renovation scope agreed before signing"] },
    { id: "sample-9", type: "equipment", tag: "Equipment", title: "Crockery, linen and decor inventory", city: "Jaipur", price: "₹9 lakh", capacity: 500, budgetLakh: 9, points: ["Crockery for 500 guests", "Chair covers, linen, stage decor", "Renovation clearance lot"], detail: ["Lot suits a ~500-guest hall (sample)", "Mixed condition stated honestly in the pack", "Part-lots considered by seller"] }
  ];

  var grid = document.getElementById("listingGrid");
  if (grid) {
    var noListings = document.getElementById("noListings");
    var cityFilter = document.getElementById("cityFilter");
    var activeType = "all";
    var renderListings = function () {
      var city = cityFilter ? cityFilter.value : "all";
      var items = LISTINGS.filter(function (l) {
        return (activeType === "all" || l.type === activeType) &&
               (city === "all" || l.city === city);
      });
      grid.innerHTML = items.map(function (l) {
        return '<article class="card listing">' +
          '<span class="tag">' + l.tag + "</span>" +
          "<h3>" + l.title + "</h3>" +
          '<p class="price-line">' + l.price + "</p>" +
          "<p>" + l.city + "</p><ul>" +
          l.points.map(function (p) { return "<li>" + p + "</li>"; }).join("") +
          '</ul><p class="sample">Sample listing — not a real offer. Real listings are confidential.</p>' +
          '<a class="btn btn-ghost small" href="listings.html">See sample listing details</a></article>';
      }).join("");
      if (noListings) noListings.hidden = items.length > 0;
    };
    document.querySelectorAll(".chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        document.querySelectorAll(".chip").forEach(function (c) {
          c.classList.remove("active");
          c.setAttribute("aria-pressed", "false");
        });
        chip.classList.add("active");
        chip.setAttribute("aria-pressed", "true");
        activeType = chip.dataset.filter;
        renderListings();
      });
    });
    if (cityFilter) cityFilter.addEventListener("change", renderListings);
    renderListings();
  }


  // ---- Sample listings page: filters + detail modal ----
  var pageGrid = document.getElementById("listingPageGrid");
  if (pageGrid) {
    var pageType = "all";
    var citySel = document.getElementById("listingCity");
    var capSel = document.getElementById("listingCapacity");
    var budgetSel = document.getElementById("listingBudget");
    var noPage = document.getElementById("noPageListings");
    var modal = document.getElementById("listingModal");
    var modalBody = document.getElementById("modalBody");
    var lastFocus = null;

    function capacityMatch(l, v) {
      if (v === "upto500") return l.capacity <= 500;
      if (v === "501to800") return l.capacity >= 501 && l.capacity <= 800;
      if (v === "801plus") return l.capacity >= 801;
      return true;
    }
    function budgetMatch(l, v) {
      if (v === "upto50") return l.budgetLakh <= 50;
      if (v === "50to200") return l.budgetLakh > 50 && l.budgetLakh <= 200;
      if (v === "200to500") return l.budgetLakh > 200 && l.budgetLakh <= 500;
      if (v === "500plus") return l.budgetLakh > 500;
      return true;
    }
    function filteredListings() {
      return LISTINGS.filter(function (l) {
        return (pageType === "all" || l.type === pageType) &&
          (citySel.value === "all" || l.city === citySel.value) &&
          capacityMatch(l, capSel.value) && budgetMatch(l, budgetSel.value);
      });
    }
    function renderPageListings() {
      var items = filteredListings();
      pageGrid.innerHTML = items.map(function (l) {
        return '<article class="card listing">' +
          '<span class="tag">' + l.tag + '</span> <span class="tag sample-tag">Sample</span>' +
          "<h3>" + l.title + "</h3>" +
          '<p class="price-line">' + l.price + "</p>" +
          "<p>" + l.city + " · Capacity " + l.capacity + " guests</p><ul>" +
          l.points.map(function (pt) { return "<li>" + pt + "</li>"; }).join("") +
          '</ul><p class="sample">Sample listing — not a real offer. Real listings are confidential.</p>' +
          '<button type="button" class="btn btn-ghost small" data-detail="' + l.id + '">View sample details</button></article>';
      }).join("");
      if (noPage) noPage.hidden = items.length > 0;
      pageGrid.querySelectorAll("[data-detail]").forEach(function (btn) {
        btn.addEventListener("click", function () { openDetail(btn.dataset.detail, btn); });
      });
    }
    function openDetail(id, trigger) {
      var l = LISTINGS.filter(function (x) { return x.id === id; })[0];
      if (!l || !modal) return;
      lastFocus = trigger || document.activeElement;
      modalBody.innerHTML =
        '<span class="tag">' + l.tag + '</span> <span class="tag sample-tag">Sample listing</span>' +
        '<h2 id="modalTitle">' + l.title + "</h2>" +
        '<p class="price-line">' + l.price + "</p>" +
        "<p><strong>" + l.city + "</strong> · Capacity " + l.capacity + " guests</p><ul>" +
        l.points.concat(l.detail).map(function (pt) { return "<li>" + pt + "</li>"; }).join("") +
        '</ul><p class="sample"><strong>Sample only:</strong> this is not a real hall, price or offer, and no name or address exists for it. Real listings are confidential and shared only with verified buyers after seller approval.</p>' +
        '<p><a class="btn btn-gold" href="buyer-requirement.html">I want halls like this</a> ' +
        '<a class="btn btn-ghost" href="list-your-hall.html">List my hall</a></p>';
      modal.hidden = false;
      document.getElementById("modalClose").focus();
    }
    function closeDetail() {
      if (modal) modal.hidden = true;
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    document.querySelectorAll("#sampleListings .chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        document.querySelectorAll("#sampleListings .chip").forEach(function (c) {
          c.classList.remove("active"); c.setAttribute("aria-pressed", "false");
        });
        chip.classList.add("active"); chip.setAttribute("aria-pressed", "true");
        pageType = chip.dataset.filter;
        renderPageListings();
      });
    });
    [citySel, capSel, budgetSel].forEach(function (sel) {
      if (sel) sel.addEventListener("change", renderPageListings);
    });
    var closeBtn = document.getElementById("modalClose");
    if (closeBtn) closeBtn.addEventListener("click", closeDetail);
    if (modal) {
      modal.querySelector("[data-close]").addEventListener("click", closeDetail);
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !modal.hidden) closeDetail();
      });
    }
    renderPageListings();
  }


  // ---- Market listings filters (third-party summary cards) ----
  var marketGrid = document.getElementById("marketGrid");
  if (marketGrid) {
    var mType = "all";
    var mCity = document.getElementById("marketCity");
    var mBudget = document.getElementById("marketBudget");
    var noMarket = document.getElementById("noMarket");
    var marketCount = document.getElementById("marketCount");
    var marketShowMore = document.getElementById("marketShowMore");
    var MARKET_PAGE = 36;
    var marketLimit = MARKET_PAGE;
    function renderMarket(reset) {
      if (reset !== false) marketLimit = MARKET_PAGE;
      var matched = [];
      marketGrid.querySelectorAll(".market-card").forEach(function (card) {
        var budget = card.dataset.budget === "" ? null : parseFloat(card.dataset.budget);
        var show = (mType === "all" || card.dataset.type === mType) &&
          (!mCity || mCity.value === "all" || card.dataset.city === mCity.value) &&
          (!mBudget || mBudget.value === "all" || (budget !== null && budget <= parseFloat(mBudget.value)));
        if (show) matched.push(card);
        card.hidden = true;
      });
      matched.forEach(function (card, i) { card.hidden = i >= marketLimit; });
      var shown = Math.min(marketLimit, matched.length);
      if (noMarket) noMarket.hidden = matched.length > 0;
      if (marketCount) marketCount.textContent = "Showing " + shown + " of " + matched.length + (matched.length === 1 ? " listing" : " listings") + " — third-party summaries, verify on the source.";
      if (marketShowMore) {
        var remaining = matched.length - shown;
        marketShowMore.hidden = remaining <= 0;
        if (remaining > 0) marketShowMore.textContent = "Show more listings (" + remaining + " remaining)";
      }
    }
    if (marketShowMore) marketShowMore.addEventListener("click", function () {
      marketLimit += MARKET_PAGE; renderMarket(false);
    });
    document.querySelectorAll("[data-mfilter]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        document.querySelectorAll("[data-mfilter]").forEach(function (c) {
          c.classList.remove("active"); c.setAttribute("aria-pressed", "false");
        });
        chip.classList.add("active"); chip.setAttribute("aria-pressed", "true");
        mType = chip.dataset.mfilter;
        renderMarket();
      });
    });
    [mCity, mBudget].forEach(function (sel) { if (sel) sel.addEventListener("change", renderMarket); });
    renderMarket();
  }


  // ---- Explore venues: filter / search / sort / batch render ----
  // All cards stay in the HTML (SEO + no-JS); JS shows them 36 at a time.
  var venueGrid = document.getElementById("venueGrid");
  if (venueGrid) {
    var vSearch = document.getElementById("venueSearch");
    var vCity = document.getElementById("venueCity");
    var vGuests = document.getElementById("venueGuests");
    var vBudget = document.getElementById("venueBudget");
    var vType = document.getElementById("venueType");
    var vSort = document.getElementById("venueSort");
    var noVenues = document.getElementById("noVenues");
    var venueCount = document.getElementById("venueCount");
    var showMoreBtn = document.getElementById("venueShowMore");
    var venueCards = Array.prototype.slice.call(venueGrid.querySelectorAll(".venue-card"));
    var VENUE_PAGE = 36;
    var venueLimit = VENUE_PAGE;
    var multiCities = null;
    function applyVenueBatch(sorted, label) {
      sorted.forEach(function (card, i) { card.hidden = i >= venueLimit; });
      venueCards.forEach(function (card) { if (sorted.indexOf(card) === -1) card.hidden = true; });
      sorted.forEach(function (card) { venueGrid.appendChild(card); });
      var shown = Math.min(venueLimit, sorted.length);
      if (noVenues) noVenues.hidden = sorted.length > 0;
      if (venueCount) venueCount.textContent = "Showing " + shown + " of " + sorted.length +
        (sorted.length === 1 ? " venue" : " venues") + label +
        " — prices indicative, confirm with the venue.";
      if (showMoreBtn) {
        var remaining = sorted.length - shown;
        showMoreBtn.hidden = remaining <= 0;
        if (remaining > 0) showMoreBtn.textContent = "Show more venues (" + remaining + " remaining)";
      }
      return shown;
    }
    function renderVenues(reset) {
      if (reset !== false) { venueLimit = VENUE_PAGE; multiCities = null; }
      var q = vSearch ? vSearch.value.trim().toLowerCase() : "";
      var visible = venueCards.filter(function (card) {
        var price = card.dataset.price === "" ? null : parseFloat(card.dataset.price);
        var guests = (!vGuests || vGuests.value === "all") ? null : parseFloat(vGuests.value);
        return (!q || (card.dataset.search || "").indexOf(q) !== -1) &&
          (!vCity || vCity.value === "all" || card.dataset.city === vCity.value) &&
          (!vType || vType.value === "all" || card.dataset.type === vType.value) &&
          (guests === null || (parseFloat(card.dataset.mincap) <= guests && guests <= parseFloat(card.dataset.maxcap))) &&
          (!vBudget || vBudget.value === "all" || (price !== null && price <= parseFloat(vBudget.value)));
      });
      var sorted = visible.slice();
      if (vSort && vSort.value === "priceAsc" || vSort.value === "priceDesc") {
        sorted.sort(function (a, b) {
          var pa = a.dataset.price === "" ? Infinity : parseFloat(a.dataset.price);
          var pb = b.dataset.price === "" ? Infinity : parseFloat(b.dataset.price);
          return vSort.value === "priceAsc" ? pa - pb : (pb === Infinity ? -1 : pa === Infinity ? 1 : pb - pa);
        });
      } else if (vSort && vSort.value === "capacityDesc") {
        sorted.sort(function (a, b) { return parseFloat(b.dataset.maxcap) - parseFloat(a.dataset.maxcap); });
      }
      applyVenueBatch(sorted, "");
    }
    function renderMultiCity() {
      var visible = venueCards.filter(function (card) { return multiCities.indexOf(card.dataset.city) !== -1; });
      applyVenueBatch(visible, " for " + multiCities.join(", ") + ". Change the city filter to see all");
    }
    [vSearch, vCity, vGuests, vBudget, vType, vSort].forEach(function (el) {
      if (el) { el.addEventListener("input", renderVenues); el.addEventListener("change", renderVenues); }
    });
    if (showMoreBtn) showMoreBtn.addEventListener("click", function () {
      venueLimit += VENUE_PAGE;
      if (multiCities) renderMultiCity(); else renderVenues(false);
    });
    // Deep link: explore.html?city=Mumbai or ?city=Delhi,Noida,Gurugram,Greater%20Noida
    var cityParam = null;
    try { cityParam = new URLSearchParams(window.location.search).get("city"); } catch (e) { cityParam = null; }
    if (cityParam) {
      var wanted = cityParam.split(",").map(function (c) { return c.trim(); }).filter(Boolean);
      if (wanted.length === 1) {
        var opt = Array.prototype.slice.call(vCity.options).some(function (o) { return o.value === wanted[0]; });
        if (opt) vCity.value = wanted[0];
        renderVenues();
      } else if (wanted.length > 1) {
        multiCities = wanted;
        renderMultiCity();
      } else { renderVenues(); }
    } else { renderVenues(); }
  }

  // ---- Explore services: category / city / budget / search ----
  var serviceGrid = document.getElementById("serviceGrid");
  if (serviceGrid) {
    var sType = "all";
    var sSearch = document.getElementById("serviceSearch");
    var sCity = document.getElementById("serviceCity");
    var sBudget = document.getElementById("serviceBudget");
    var noServices = document.getElementById("noServices");
    var serviceCount = document.getElementById("serviceCount");
    var serviceShowMore = document.getElementById("serviceShowMore");
    var SERVICE_PAGE = 36;
    var serviceLimit = SERVICE_PAGE;
    function renderServices(reset) {
      if (reset !== false) serviceLimit = SERVICE_PAGE;
      var q = sSearch ? sSearch.value.trim().toLowerCase() : "";
      var matched = [];
      serviceGrid.querySelectorAll(".service-card").forEach(function (card) {
        var price = card.dataset.price === "" ? null : parseFloat(card.dataset.price);
        var cats = (card.dataset.cat || "").split(" ");
        var show = (sType === "all" || cats.indexOf(sType) !== -1) &&
          (!q || (card.dataset.search || "").indexOf(q) !== -1) &&
          (!sCity || sCity.value === "all" || card.dataset.city === sCity.value) &&
          (!sBudget || sBudget.value === "all" || (price !== null && price <= parseFloat(sBudget.value)));
        if (show) matched.push(card);
        card.hidden = true;
      });
      matched.forEach(function (card, i) { card.hidden = i >= serviceLimit; });
      var shown = Math.min(serviceLimit, matched.length);
      if (noServices) noServices.hidden = matched.length > 0;
      if (serviceCount) serviceCount.textContent = "Showing " + shown + " of " + matched.length + (matched.length === 1 ? " service" : " services") + " — prices indicative, confirm with the provider.";
      if (serviceShowMore) {
        var remaining = matched.length - shown;
        serviceShowMore.hidden = remaining <= 0;
        if (remaining > 0) serviceShowMore.textContent = "Show more services (" + remaining + " remaining)";
      }
    }
    if (serviceShowMore) serviceShowMore.addEventListener("click", function () {
      serviceLimit += SERVICE_PAGE; renderServices(false);
    });
    function setServiceFilter(type) {
      sType = type;
      document.querySelectorAll("[data-sfilter]").forEach(function (c) {
        var on = c.dataset.sfilter === type;
        c.classList[on ? "add" : "remove"]("active");
        c.setAttribute("aria-pressed", String(on));
      });
      renderServices();
    }
    document.querySelectorAll("[data-sfilter]").forEach(function (chip) {
      chip.addEventListener("click", function () { setServiceFilter(chip.dataset.sfilter); });
    });
    [sSearch, sCity, sBudget].forEach(function (el) {
      if (el) { el.addEventListener("input", renderServices); el.addEventListener("change", renderServices); }
    });
    var catParam = null;
    try { catParam = new URLSearchParams(window.location.search).get("cat"); } catch (e) { catParam = null; }
    if (catParam && ["caterers", "decor", "photography", "dj", "staff", "equipment", "makeup", "mehendi", "rental", "valet", "security"].indexOf(catParam) !== -1) {
      setServiceFilter(catParam);
    } else {
      renderServices();
    }
  }

  // ---- Enquiry prefill from Explore / Services (?venue= / ?service=) ----
  (function () {
    var params;
    try { params = new URLSearchParams(window.location.search); } catch (e) { return; }
    var venue = params.get("venue");
    var service = params.get("service");
    if (!venue && !service) return;
    var name = venue || service;
    var noteIds = ["bkNotes", "stNotes", "eqNotes", "vdNotes"];
    for (var i = 0; i < noteIds.length; i++) {
      var notes = document.getElementById(noteIds[i]);
      if (notes && !notes.value) {
        notes.value = (venue ? "Venue I am interested in: " : "Service I am interested in: ") + name +
          " (seen on Banquetwala Explore — please confirm availability and final quote).";
        break;
      }
    }
    var notice = document.getElementById(venue ? "venuePrefill" : "servicePrefill") ||
                 document.getElementById("venuePrefill") || document.getElementById("servicePrefill");
    if (notice) {
      notice.innerHTML = "<strong>Enquiring about " + name.replace(/</g, "&lt;") + ".</strong> " +
        "Complete the form below — your message will name this " + (venue ? "venue" : "service") +
        ". Availability and final quote are confirmed by the " + (venue ? "venue" : "provider") + ", not instantly here.";
      notice.hidden = false;
    }
  })();

  // ---- Indicative valuation ----
  // Business value = EBITDA x multiple. Multiple depends on lease length,
  // adjusted for city type. Owned property value is separate, on top.
  function fmtCr(lakh) {
    var sign = lakh < 0 ? "−" : "";
    var abs = Math.abs(lakh);
    if (abs >= 100) return sign + "₹" + (abs / 100).toFixed(2).replace(/\.00$/, "") + " Cr";
    return sign + "₹" + Math.round(abs) + " lakh";
  }
  function multiples(owned, leaseYears, tier) {
    var low, high;
    if (owned) { low = 4; high = 6; }
    else if (leaseYears < 5) { low = 2.5; high = 4; }
    else if (leaseYears >= 10) { low = 4.5; high = 6.5; }
    else { low = 4; high = 6; }
    if (tier === "metro") { low += 0.5; high += 0.5; }
    if (tier === "tier2") { low -= 0.5; high -= 0.5; }
    return [Math.max(low, 2), Math.max(high, low + 0.5)];
  }

  var valuationForm = document.getElementById("valuationForm");
  if (valuationForm) {
    valuationForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var num = function (id) {
        var el = document.getElementById(id);
        return el ? parseFloat(el.value) || 0 : 0;
      };
      var rev = num("rev");            // ₹ lakh / year
      var margin = num("margin");      // %
      var ownEl = document.getElementById("ownership"); var owned = !!ownEl && ownEl.value === "owned";
      var leaseYears = num("leaseYears");
      var capacity = num("valCapacity");
      var tierEl = document.getElementById("cityTier");
      var tier = tierEl ? tierEl.value : "tier1";
      var ebitda = rev * margin / 100; // ₹ lakh / year
      var box = document.getElementById("valuationResult"); if (!box) return;

      if (ebitda <= 0) {
        box.innerHTML = "<strong>Enter annual revenue and profit margin</strong> to see an indicative business value.";
        box.classList.add("show");
        return;
      }
      var m = multiples(owned, leaseYears, tier);
      var lowVal = ebitda * m[0], highVal = ebitda * m[1];
      var html = '<span class="big">Indicative business value: ' + fmtCr(lowVal) + " – " + fmtCr(highVal) + "</span>" +
        "<br>Based on EBITDA of " + fmtCr(ebitda) + " a year at " + m[0] + "–" + m[1] + "x" +
        (tier === "metro" ? ", including a metro-location premium" : tier === "tier2" ? ", adjusted for a smaller-city market" : "") + ".";
      if (capacity > 0) {
        var perGuest = function (lakh) {
          return "₹" + Math.round(lakh * 100000 / capacity).toLocaleString("en-IN");
        };
        html += "<br>That is roughly " + perGuest(lowVal) + "–" + perGuest(highVal) +
          " of business value per guest of capacity (" + capacity + " guests).";
      }
      if (owned) {
        html += "<br>Your <strong>owned property value comes on top of this</strong> — land/building and the running business are priced separately, and together make the headline deal size.";
      } else {
        html += "<br>With " + leaseYears + " years of lease left, buyers price in lease risk and landlord consent." +
          (leaseYears < 5 ? " <strong>Extending the lease before selling can add serious value.</strong>" : "");
      }
      html += "<br>At a 1–2% success fee, our fee on a deal in this range would be roughly " +
        fmtCr(lowVal * 0.01) + " – " + fmtCr(highVal * 0.02) + ", agreed in writing upfront and paid only on closing." +
        "<br><span class=\"muted\">Indicative only. Provable books, licences in order, parking and a bookings pipeline move you to the top of the range; missing licences and short leases pull you below it.</span>";
      box.innerHTML = html;
      box.classList.add("show");
    });
  }

  // ---- Enquiry: build a ready-to-send message (nothing leaves the browser) ----
  var enquiryForm = document.getElementById("enquiryForm");
  if (enquiryForm) {
    enquiryForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = function (id) {
        var el = document.getElementById(id);
        return el ? el.value.trim() : "";
      };
      var lines = [
        "Banquetwala enquiry",
        "I am: " + v("role"),
        "City/area: " + v("city"),
        v("capacity") ? "Capacity: " + v("capacity") + " guests" : "",
        v("budget") ? "Budget/expected price: " + v("budget") : "",
        "Name: " + v("name"),
        "Mobile: " + v("phone"),
        v("notes") ? "Details: " + v("notes") : ""
      ].filter(Boolean);
      var text = lines.join("\n");
      var box = document.getElementById("enquiryResult"); if (!box) return;
      box.innerHTML = "<strong>Your enquiry is ready.</strong> " +
        readyIntro("Copy it and send it to us on WhatsApp/email once our contact details are published here — founding enquiries are handled personally and kept confidential.",
                   "Send it to us using a button below, or copy it — founding enquiries are handled personally and kept confidential.") +
        "<pre></pre>" +
        '<button type="button" class="btn btn-gold small" id="copyEnquiry">Copy enquiry</button>' +
        contactButtons(text, "Banquetwala enquiry");
      box.querySelector("pre").textContent = text;
      box.classList.add("show");
      document.getElementById("copyEnquiry").addEventListener("click", function (ev) {
        var done = function (msg) { ev.target.textContent = msg; };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(
            function () { done("Copied ✓"); },
            function () { done("Select the text above to copy"); });
        } else {
          done("Select the text above to copy");
        }
      });
    });
  }

  // ---- Copy-ready intake forms (seller listing / buyer requirement) ----
  // Validates required fields, then builds a message. Nothing leaves the browser.
  function intakeForm(formId, resultId, heading, fields) {
    var form = document.getElementById(formId);
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var box = document.getElementById(resultId);
      if (!box) return;
      var missing = [];
      var lines = [heading];
      fields.forEach(function (f) {
        var el = document.getElementById(f[0]);
        var val = el ? el.value.trim() : "";
        if (f[2] && !val) missing.push(f[1]);
        if (val) lines.push(f[1] + ": " + val + (f[3] || ""));
      });
      // Mobile sanity: 10-15 chars of digits/+/-/space when a phone field exists.
      var phoneEl = form.querySelector('input[type="tel"]');
      if (phoneEl && phoneEl.value.trim() && !/^[0-9+ -]{10,15}$/.test(phoneEl.value.trim())) {
        missing.push("valid mobile number");
      }
      fields.forEach(function (f) {
        var el2 = document.getElementById(f[0]);
        if (el2) {
          if (f[2] && !el2.value.trim()) el2.setAttribute("aria-invalid", "true");
          else el2.removeAttribute("aria-invalid");
        }
      });
      if (phoneEl && phoneEl.value.trim() && !/^[0-9+ -]{10,15}$/.test(phoneEl.value.trim())) {
        phoneEl.setAttribute("aria-invalid", "true");
      }
      if (missing.length) {
        box.innerHTML = "<strong>Please complete:</strong> " + missing.join(", ") + ".";
        box.classList.add("show");
        var first = form.querySelector("[required]:invalid") || phoneEl;
        if (first) first.focus();
        return;
      }
      var text = lines.join("\n");
      var copyId = resultId + "Copy";
      box.innerHTML = "<strong>Your message is ready.</strong> " +
        readyIntro("Copy it and send it to us on WhatsApp/email once our contact details are published here — it stays confidential and nothing was uploaded.",
                   "Send it to us using a button below, or copy it — it stays confidential and nothing was uploaded.") +
        "<pre></pre>" +
        '<button type="button" class="btn btn-gold small" id="' + copyId + '">Copy message</button>' +
        contactButtons(text, heading);
      box.querySelector("pre").textContent = text;
      box.classList.add("show");
      document.getElementById(copyId).addEventListener("click", function (ev) {
        var done = function (msg) { ev.target.textContent = msg; };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(
            function () { done("Copied ✓"); },
            function () { done("Select the text above to copy"); });
        } else {
          done("Select the text above to copy");
        }
      });
    });
  }

  intakeForm("listHallForm", "listHallResult", "Banquetwala — confidential hall listing", [
    ["lhDeal", "Deal type", true],
    ["lhCity", "City/area", true],
    ["lhCapacity", "Capacity", true, " guests"],
    ["lhOwnership", "Property", true],
    ["lhLeaseYears", "Lease years remaining", false, " years"],
    ["lhLicences", "Licences", false],
    ["lhRevenue", "Annual revenue range", false],
    ["lhPrice", "Expected price/rent", true],
    ["lhTimeline", "Timeline", false],
    ["lhConfidentiality", "Confidentiality", true],
    ["lhName", "Name", true],
    ["lhPhone", "Mobile", true],
    ["lhNotes", "Details", false]
  ]);

  intakeForm("buyerForm", "buyerResult", "Banquetwala — buyer requirement", [
    ["brType", "I want to", true],
    ["brCity", "Preferred city/areas", true],
    ["brCapacity", "Capacity needed", true, " guests"],
    ["brBudget", "Budget", true],
    ["brTimeline", "Timeline", false],
    ["brFunds", "Funds readiness", true],
    ["brExperience", "Operating experience", false],
    ["brName", "Name", true],
    ["brPhone", "Mobile", true],
    ["brNotes", "Must-haves/details", false]
  ]);


  intakeForm("staffForm", "staffResult", "Banquetwala — staff marketplace registration", [
    ["stRole", "I am", true],
    ["stCategory", "Staff category", true],
    ["stCity", "City/area", true],
    ["stType", "Need/availability", true],
    ["stCount", "Headcount", false],
    ["stExperience", "Experience", false],
    ["stName", "Name", true],
    ["stPhone", "Mobile", true],
    ["stNotes", "Details", false]
  ]);

  intakeForm("vendorForm", "vendorResult", "Banquetwala — vendor marketplace registration", [
    ["vdType", "Business type", true],
    ["vdBusiness", "Business name", true],
    ["vdCity", "City/service area", true],
    ["vdYears", "Years in business", false],
    ["vdPlan", "Plan interest", true],
    ["vdSize", "Typical function size", false],
    ["vdName", "Name", true],
    ["vdPhone", "Mobile", true],
    ["vdNotes", "Services/rate range", false]
  ]);

  intakeForm("equipmentForm", "equipmentResult", "Banquetwala — equipment enquiry", [
    ["eqIntent", "I want to", true],
    ["eqCategory", "Category", true],
    ["eqCity", "City/area", true],
    ["eqQuantity", "Quantity/lot size", false],
    ["eqCondition", "Condition", false],
    ["eqPrice", "Expected price/budget", true],
    ["eqTimeline", "Timeline", false],
    ["eqConfidentiality", "Confidentiality", false],
    ["eqName", "Name", true],
    ["eqPhone", "Mobile", true],
    ["eqNotes", "Item details", false]
  ]);

  intakeForm("partnerForm", "partnerResult", "Banquetwala — partner/investor interest", [
    ["ptModel", "Looking to", true],
    ["ptCity", "Preferred city/areas", true],
    ["ptCapital", "Capital available/needed", true],
    ["ptCapacity", "Capacity preference", false, " guests"],
    ["ptExperience", "Experience", true],
    ["ptFunds", "Funds readiness", true],
    ["ptTimeline", "Timeline", false],
    ["ptName", "Name", true],
    ["ptPhone", "Mobile", true],
    ["ptNotes", "Details", false]
  ]);

  intakeForm("foundingForm", "foundingResult", "Banquetwala — founding hall application", [
    ["fmHall", "Hall name", true],
    ["fmCity", "City/area", true],
    ["fmCapacity", "Capacity", true, " guests"],
    ["fmOwnership", "Property", true],
    ["fmYears", "Years running", false],
    ["fmLicences", "Licences status", false],
    ["fmGoal", "Wants most", true],
    ["fmName", "Name", true],
    ["fmPhone", "Mobile", true],
    ["fmNotes", "Details", false]
  ]);


  intakeForm("bookingForm", "bookingResult", "Banquetwala — hall booking enquiry", [
    ["bkWho", "Booking for", true],
    ["bkEvent", "Event type", true],
    ["bkCity", "City/areas", true],
    ["bkDate", "Function date", true],
    ["bkAltDates", "Alternative dates", false],
    ["bkGuests", "Expected guests", true],
    ["bkBudget", "Budget", true],
    ["bkFood", "Food preference", false],
    ["bkHallType", "Hall type", false],
    ["bkName", "Name", true],
    ["bkPhone", "Mobile", true],
    ["bkNotes", "Details", false]
  ]);

  // ---- ROI / lease-vs-buy ----
  // Payback = price / annual profit. Simple ROI = profit / price.
  // Total rent sums yearly rent with escalation. Buy-vs-lease difference =
  // total rent saved - purchase price + resale value (same operating profit
  // both routes, so profit cancels). Excludes interest/tax/renovation.
  function roiCalc(price, profit, rentMonthly, years, escalationPct, resale) {
    var totalRent = 0;
    for (var y = 0; y < years; y++) {
      totalRent += rentMonthly * 12 * Math.pow(1 + escalationPct / 100, y);
    }
    return {
      paybackYears: profit > 0 ? price / profit : Infinity,
      simpleRoiPct: price > 0 ? profit / price * 100 : 0,
      totalProfit: profit * years,
      totalRent: totalRent,
      profitAfterRentTotal: profit * years - totalRent,
      buyVsLeaseDiff: totalRent - price + resale
    };
  }

  var roiForm = document.getElementById("roiForm");
  if (roiForm) {
    roiForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var num = function (id) {
        var el = document.getElementById(id);
        return el ? parseFloat(el.value) : NaN;
      };
      var price = num("roiPrice"), profit = num("roiProfit"), rent = num("roiRent");
      var years = Math.round(num("roiYears"));
      var escalation = num("roiEscalation") || 0;
      var resale = num("roiResale") || 0;
      var box = document.getElementById("roiResult"); if (!box) return;
      if (!(price > 0) || !(profit >= 0) || !(rent >= 0) || !(years >= 1)) {
        box.innerHTML = "<strong>Please enter</strong> a purchase price above zero, expected profit, rent alternative and years (1 or more).";
        box.classList.add("show");
        return;
      }
      var r = roiCalc(price, profit, rent, years, escalation, resale);
      var diff = r.buyVsLeaseDiff;
      var html = '<span class="big">Payback: ' +
        (isFinite(r.paybackYears) ? r.paybackYears.toFixed(1) + " years" : "no payback at zero profit") +
        " · Simple ROI: " + r.simpleRoiPct.toFixed(1) + "% a year</span>" +
        "<br>Over " + years + " years: operating profit " + fmtCr(r.totalProfit) +
        "; total rent if you lease instead " + fmtCr(r.totalRent) +
        (escalation > 0 ? " (including " + escalation + "% yearly rent increase)" : "") +
        "; profit after rent on the lease route " + fmtCr(r.profitAfterRentTotal) + "." +
        "<br><strong>Buy-vs-lease difference: " + (diff >= 0 ? fmtCr(diff) + " in favour of buying" : fmtCr(-diff) + " in favour of leasing") + "</strong>" +
        " on these inputs (rent saved " + fmtCr(r.totalRent) + " − purchase " + fmtCr(price) +
        " + resale " + fmtCr(resale) + ")." +
        "<br><span class=\"muted\">Indicative only — excludes loan interest, taxes, renovation, deposits and working capital. Resale value is your assumption, not a forecast.</span>";
      box.innerHTML = html;
      box.classList.add("show");
    });
  }

  // ---- Shortlist, compare, recently viewed (localStorage, no backend) ----
  (function () {
    var KEY = "banquetwalaShortlist", RKEY = "banquetwalaRecent";
    function load(k) { try { return JSON.parse(localStorage.getItem(k)) || []; } catch (e) { return []; } }
    function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
    function esc(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
    function cardData(card, kind) {
      var h = card.querySelector("h3"), pr = card.querySelector(".price-line");
      var rooms = card.dataset.rooms || "";
      if (!rooms) { card.querySelectorAll("li").forEach(function (li) { if (/rooms/i.test(li.textContent)) rooms = li.textContent.trim(); }); }
      return { kind: kind, name: h ? h.textContent.trim() : "", city: card.dataset.city || "",
        price: pr ? pr.textContent.trim() : "", priceNum: card.dataset.price || "",
        capacity: kind === "venue" ? ((card.dataset.mincap || "") + "–" + (card.dataset.maxcap || "") + " guests") : "",
        rooms: rooms, cat: card.dataset.cat || card.dataset.type || "" };
    }
    function inList(list, item) { return list.some(function (x) { return x.kind === item.kind && x.name === item.name && x.city === item.city; }); }
    var box = document.getElementById("shortlistBox");
    function render() {
      var list = load(KEY);
      document.querySelectorAll(".shortlist-btn").forEach(function (b) {
        var item; try { item = JSON.parse(b.dataset.item); } catch (e) { return; }
        var on = inList(list, item);
        b.textContent = on ? "★ Shortlisted" : "☆ Shortlist";
        b.setAttribute("aria-pressed", String(on));
      });
      if (!box) return;
      if (!list.length) {
        box.innerHTML = "<p class=\"muted\">Nothing shortlisted yet. Tap <strong>☆ Shortlist</strong> on any venue or service — your list is saved on this device only. Shortlist up to 3 venues to compare them side by side, then send one enquiry covering all of them.</p>" + recentHtml();
        bindRecent(); return;
      }
      var venues = list.filter(function (x) { return x.kind === "venue"; }).slice(0, 3);
      var html = "<ul class=\"shortlist-list\">" + list.map(function (x, i) {
        return "<li><strong>" + esc(x.name) + "</strong> (" + esc(x.kind) + ", " + esc(x.city) + ") — " + esc(x.price) +
          " <button type=\"button\" class=\"chip\" data-remove=\"" + i + "\" aria-label=\"Remove " + esc(x.name) + " from shortlist\">Remove</button></li>";
      }).join("") + "</ul>";
      if (venues.length > 1) {
        html += "<h3>Compare venues (first " + venues.length + " shortlisted)</h3><div class=\"table-wrap\"><table class=\"compare-table\"><thead><tr><th scope=\"col\">Venue</th>" +
          venues.map(function (v) { return "<th scope=\"col\">" + esc(v.name) + "</th>"; }).join("") + "</tr></thead><tbody>" +
          [["City", "city"], ["Capacity", "capacity"], ["Price", "price"], ["Rooms", "rooms"]].map(function (row) {
            return "<tr><th scope=\"row\">" + row[0] + "</th>" + venues.map(function (v) { return "<td>" + esc(v[row[1]] || "On request") + "</td>"; }).join("") + "</tr>";
          }).join("") + "</tbody></table></div><p class=\"muted small\">Prices indicative/starting as publicly stated — confirm with each venue.</p>";
      }
      var shortlistText = "Banquetwala — my shortlist enquiry\nPlease confirm availability and final quote for each:\n" +
        list.map(function (x, i) { return (i + 1) + ". " + x.name + " (" + x.kind + ", " + x.city + ") — " + x.price + " [indicative]"; }).join("\n");
      html += "<div class=\"cta-row\"><a class=\"btn btn-gold\" href=\"book-a-hall.html?shortlist=1\">Send one enquiry for my shortlist</a>" +
        contactButtons(shortlistText, "Banquetwala — shortlist enquiry") +
        "<button type=\"button\" class=\"btn btn-ghost\" id=\"clearShortlist\">Clear shortlist</button></div>" + recentHtml();
      box.innerHTML = html;
      box.querySelectorAll("[data-remove]").forEach(function (b) {
        b.addEventListener("click", function () { var l = load(KEY); l.splice(parseInt(b.dataset.remove, 10), 1); save(KEY, l); render(); });
      });
      var clear = document.getElementById("clearShortlist");
      if (clear) clear.addEventListener("click", function () { save(KEY, []); render(); });
      bindRecent();
    }
    function recentHtml() {
      var r = load(RKEY);
      if (!r.length) return "";
      return "<h3>Recently viewed</h3><p class=\"muted small\">" + r.slice(0, 6).map(function (x) { return esc(x.name) + " (" + esc(x.city) + ")"; }).join(" · ") +
        " <button type=\"button\" class=\"chip\" id=\"clearRecent\">Clear</button></p>";
    }
    function bindRecent() {
      var c = document.getElementById("clearRecent");
      if (c) c.addEventListener("click", function () { save(RKEY, []); render(); });
    }
    [["venue", ".venue-card"], ["service", ".service-card"]].forEach(function (pair) {
      document.querySelectorAll(pair[1]).forEach(function (card) {
        var item = cardData(card, pair[0]);
        var btn = document.createElement("button");
        btn.type = "button"; btn.className = "btn btn-ghost small shortlist-btn";
        btn.dataset.item = JSON.stringify(item);
        btn.setAttribute("aria-label", "Shortlist " + item.name);
        btn.addEventListener("click", function () {
          var list = load(KEY);
          if (inList(list, item)) list = list.filter(function (x) { return !(x.kind === item.kind && x.name === item.name && x.city === item.city); });
          else list.push(item);
          save(KEY, list); render();
          if (box) box.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
        var lastP = card.querySelector("p:last-of-type");
        if (lastP) lastP.appendChild(document.createTextNode(" ")), lastP.appendChild(btn);
        card.querySelectorAll("a").forEach(function (a) {
          a.addEventListener("click", function () {
            var r = load(RKEY).filter(function (x) { return !(x.name === item.name && x.city === item.city); });
            r.unshift({ name: item.name, city: item.city }); save(RKEY, r.slice(0, 10));
          });
        });
      });
    });
    // One enquiry covering the shortlist on book-a-hall (?shortlist=1)
    try {
      if (new URLSearchParams(window.location.search).get("shortlist")) {
        var list = load(KEY), notes = document.getElementById("bkNotes");
        if (notes && list.length && !notes.value) {
          notes.value = "My Banquetwala shortlist — please confirm availability and final quote for each:\n" +
            list.map(function (x, i) { return (i + 1) + ". " + x.name + " (" + x.kind + ", " + x.city + ") — " + x.price + " [indicative]"; }).join("\n");
        }
        var notice = document.getElementById("venuePrefill");
        if (notice && list.length) {
          notice.innerHTML = "<strong>Enquiring for your shortlist (" + list.length + " item" + (list.length === 1 ? "" : "s") + ").</strong> Complete the form — one message will cover all of them. Availability and final quotes are confirmed by each venue/provider.";
          notice.hidden = false;
        }
      }
    } catch (e) {}
    window.__bwRenderShortlist = render;
    render();
  })();

  // ---- Wedding / function cost calculator ----
  function costCalc(guests, plate, decor, photo, dj, makeup, mehendi, misc, gstPct) {
    var items = [
      ["Hall + food (" + guests + " guests × ₹" + plate.toLocaleString("en-IN") + ")", guests * plate],
      ["Decor", decor], ["Photography / film", photo], ["DJ & sound", dj],
      ["Makeup", makeup], ["Mehendi", mehendi], ["Other / misc", misc]
    ];
    var subtotal = items.reduce(function (a, i) { return a + i[1]; }, 0);
    var gst = Math.round(subtotal * gstPct / 100);
    var total = subtotal + gst;
    var band = total <= 500000 ? "Budget" : total <= 1500000 ? "Mid" : total <= 4000000 ? "Premium" : "Luxury";
    return { items: items, subtotal: subtotal, gst: gst, total: total,
             perGuest: guests > 0 ? Math.round(total / guests) : 0, band: band };
  }
  var costForm = document.getElementById("costForm");
  if (costForm) {
    var PRESETS = {
      budget:  { ccPlate: 900,  ccDecor: 50000,  ccPhoto: 30000,  ccDj: 15000, ccMakeup: 10000, ccMehendi: 5000,  ccMisc: 25000 },
      mid:     { ccPlate: 1500, ccDecor: 150000, ccPhoto: 75000,  ccDj: 25000, ccMakeup: 25000, ccMehendi: 11000, ccMisc: 50000 },
      premium: { ccPlate: 3500, ccDecor: 400000, ccPhoto: 200000, ccDj: 60000, ccMakeup: 60000, ccMehendi: 21000, ccMisc: 150000 }
    };
    document.querySelectorAll("[data-preset]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        document.querySelectorAll("[data-preset]").forEach(function (c) {
          c.classList.remove("active"); c.setAttribute("aria-pressed", "false");
        });
        chip.classList.add("active"); chip.setAttribute("aria-pressed", "true");
        var preset = PRESETS[chip.dataset.preset];
        Object.keys(preset).forEach(function (id) {
          var el = document.getElementById(id);
          if (el) el.value = preset[id];
        });
      });
    });
    costForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var num = function (id) {
        var el = document.getElementById(id);
        return el ? parseFloat(el.value) : NaN;
      };
      var guests = Math.round(num("ccGuests"));
      var plate = num("ccPlate");
      var box = document.getElementById("costResult"); if (!box) return;
      if (!(guests >= 1) || !(plate >= 0)) {
        box.innerHTML = "<strong>Please enter</strong> guests (1 or more) and price per plate.";
        box.classList.add("show");
        return;
      }
      var gstEl = document.getElementById("ccGst"); var gstPct = gstEl ? (parseFloat(gstEl.value) || 0) : 0;
      var r = costCalc(guests, plate, num("ccDecor") || 0, num("ccPhoto") || 0, num("ccDj") || 0,
                       num("ccMakeup") || 0, num("ccMehendi") || 0, num("ccMisc") || 0, gstPct);
      var inr = function (x) { return "₹" + Math.round(x).toLocaleString("en-IN"); };
      var lines = ["Banquetwala — function cost estimate (illustrative)"];
      var html = '<span class="big">Estimated total: ' + inr(r.total) + " · " + r.band + " band · " + inr(r.perGuest) + " per guest</span><ul>";
      r.items.forEach(function (i) {
        if (i[1] > 0) { html += "<li>" + i[0] + ": <strong>" + inr(i[1]) + "</strong></li>"; lines.push(i[0] + ": " + inr(i[1])); }
      });
      html += "<li>Subtotal: <strong>" + inr(r.subtotal) + "</strong></li>";
      lines.push("Subtotal: " + inr(r.subtotal));
      if (gstPct > 0) { html += "<li>GST (" + gstPct + "%): <strong>" + inr(r.gst) + "</strong></li>"; lines.push("GST (" + gstPct + "%): " + inr(r.gst)); }
      html += "</ul>";
      lines.push("Estimated total: " + inr(r.total) + " (" + r.band + " band, " + inr(r.perGuest) + " per guest, " + guests + " guests)");
      var text = lines.join("\n");
      html += '<button type="button" class="btn btn-gold small" id="copyCost">Copy estimate</button>' +
        contactButtons(text, "Banquetwala — function cost estimate") +
        '<br><span class="muted">Illustrative only — confirm inclusions, taxes and minimum-guarantee guests with the venue in writing.</span>';
      box.innerHTML = html;
      box.classList.add("show");
      document.getElementById("copyCost").addEventListener("click", function (ev) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(
            function () { ev.target.textContent = "Copied ✓"; },
            function () { ev.target.textContent = "Copy failed — note the figures above"; });
        }
      });
    });
  }

  // ---- Empty-date offer intake ----
  intakeForm("emptyDateForm", "emptyDateResult", "Banquetwala — empty-date offer", [
    ["edHall", "Hall name", true],
    ["edCity", "City/area", true],
    ["edDates", "Empty date(s)", true],
    ["edCapacity", "Capacity", true, " guests"],
    ["edOffer", "Offer price", true],
    ["edMinGuests", "Minimum guests", false],
    ["edValid", "Offer valid till", false],
    ["edConfidentiality", "Hall name visibility", true],
    ["edName", "Name", true],
    ["edPhone", "Mobile", true],
    ["edNotes", "Included/terms", false]
  ]);

  // ---- Venue detail modal (Explore) ----
  (function () {
    var grid = document.getElementById("venueGrid");
    if (!grid) return;
    var cards = Array.prototype.slice.call(grid.querySelectorAll(".venue-card"));
    var modal = document.createElement("div");
    modal.className = "modal"; modal.id = "venueModal"; modal.hidden = true;
    modal.innerHTML = '<div class="modal-backdrop" data-vclose></div>' +
      '<div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="venueModalTitle">' +
      '<button type="button" class="modal-close" id="venueModalClose" aria-label="Close venue details">×</button>' +
      '<div id="venueModalBody"></div></div>';
    document.body.appendChild(modal);
    var body = modal.querySelector("#venueModalBody");
    var lastFocus = null;
    function esc(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
    function facts(card) {
      var h = card.querySelector("h3"), pr = card.querySelector(".price-line");
      var areaP = pr ? pr.nextElementSibling : null;
      var lis = Array.prototype.slice.call(card.querySelectorAll("li")).map(function (li) { return li.textContent.trim(); });
      var src = card.querySelector(".source a");
      var srcP = card.querySelector(".source");
      var enquire = card.querySelector('a[href^="book-a-hall.html"]');
      return { name: h ? h.textContent.trim() : "", price: pr ? pr.textContent.trim() : "Price on request",
        priceNum: card.dataset.price === "" ? null : parseFloat(card.dataset.price),
        area: areaP ? areaP.textContent.trim() : "", city: card.dataset.city, type: card.dataset.type,
        mincap: card.dataset.mincap, maxcap: card.dataset.maxcap, lis: lis,
        sourceName: srcP ? srcP.textContent.replace(/\s*—.*$/, "").replace(/^Source:\s*/, "").trim() : "",
        sourceUrl: src ? src.href : "", enquireHref: enquire ? enquire.getAttribute("href") : "book-a-hall.html",
        card: card };
    }
    function shortlistItem(f) {
      var rooms = "";
      f.lis.forEach(function (li) { if (/rooms/i.test(li)) rooms = li; });
      return { kind: "venue", name: f.name, city: f.city, price: f.price,
               priceNum: f.card.dataset.price || "", capacity: f.mincap + "–" + f.maxcap + " guests",
               rooms: rooms, cat: f.type };
    }
    function isShortlisted(f) {
      try {
        var list = JSON.parse(localStorage.getItem("banquetwalaShortlist")) || [];
        return list.some(function (x) { return x.kind === "venue" && x.name === f.name && x.city === f.city; });
      } catch (e) { return false; }
    }
    function openVenue(card, trigger) {
      var f = facts(card);
      lastFocus = trigger || document.activeElement;
      var roomsKnown = f.lis.some(function (li) { return /rooms/i.test(li); });
      var similar = cards.filter(function (c) { return c !== card; }).map(facts).filter(function (o) {
        return o.city === f.city || (f.priceNum !== null && o.priceNum !== null && Math.abs(o.priceNum - f.priceNum) <= 500);
      }).slice(0, 3);
      body.innerHTML =
        '<span class="tag">Discovery listing</span>' +
        '<h2 id="venueModalTitle">' + esc(f.name) + "</h2>" +
        '<p class="price-line">' + esc(f.price) + "</p>" +
        "<p><strong>" + esc(f.area) + "</strong> · " + esc(f.city) + " · " + esc(f.type) + "</p><ul>" +
        "<li>Capacity: " + esc(f.mincap) + "–" + esc(f.maxcap) + " guests</li>" +
        f.lis.map(function (li) { return "<li>" + esc(li) + "</li>"; }).join("") +
        (roomsKnown ? "" : "<li>Rooms: confirm with venue</li>") +
        "<li>Food, decor, parking, generator and other amenities: confirm with venue</li>" +
        "<li>Availability for your date: confirm with venue</li></ul>" +
        '<p class="checked">Checked 2 Jan 2027. Factual summary from a public source' +
        (f.sourceName ? " (" + esc(f.sourceName) + ")" : "") +
        (f.sourceUrl ? ' — <a href="' + esc(f.sourceUrl) + '" target="_blank" rel="noopener noreferrer">view at source</a>' : "") +
        ". Prices indicative/starting; booking is confirmed only after the venue confirms your date and final quote. Not a Banquetwala mandate.</p>" +
        '<p><a class="btn btn-gold" href="' + esc(f.enquireHref) + '">Enquire to book</a> ' +
        '<button type="button" class="btn btn-ghost" id="venueModalShortlist" aria-pressed="' + String(isShortlisted(f)) + '">' +
        (isShortlisted(f) ? "★ Shortlisted" : "☆ Shortlist") + "</button> " +
        '<a class="btn btn-ghost" href="cost-calculator.html">Estimate full cost</a></p>' +
        (similar.length ? "<h3>Similar venues</h3><ul>" + similar.map(function (o) {
          return "<li><strong>" + esc(o.name) + "</strong> (" + esc(o.city) + ") — " + esc(o.price) +
            ' <button type="button" class="chip" data-similar="' + esc(o.name) + '">View</button></li>';
        }).join("") + "</ul>" : "");
      modal.hidden = false;
      modal.querySelector("#venueModalClose").focus();
      body.querySelector("#venueModalShortlist").addEventListener("click", function (ev) {
        var item = shortlistItem(f), list = [];
        try { list = JSON.parse(localStorage.getItem("banquetwalaShortlist")) || []; } catch (e) {}
        if (isShortlisted(f)) {
          list = list.filter(function (x) { return !(x.kind === "venue" && x.name === f.name && x.city === f.city); });
        } else { list.push(item); }
        try { localStorage.setItem("banquetwalaShortlist", JSON.stringify(list)); } catch (e) {}
        var on = isShortlisted(f);
        ev.target.textContent = on ? "★ Shortlisted" : "☆ Shortlist";
        ev.target.setAttribute("aria-pressed", String(on));
        if (window.__bwRenderShortlist) window.__bwRenderShortlist();
      });
      body.querySelectorAll("[data-similar]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var target = cards.filter(function (c) { return facts(c).name === btn.dataset.similar; })[0];
          if (target) openVenue(target, btn);
        });
      });
    }
    function closeVenue() {
      modal.hidden = true;
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    cards.forEach(function (card) {
      var btn = document.createElement("button");
      btn.type = "button"; btn.className = "btn btn-ghost small venue-detail-btn";
      btn.textContent = "View details";
      var h = card.querySelector("h3");
      btn.setAttribute("aria-label", "View details for " + (h ? h.textContent.trim() : "venue"));
      btn.addEventListener("click", function () { openVenue(card, btn); });
      var lastP = card.querySelector("p:last-of-type");
      if (lastP) { lastP.appendChild(document.createTextNode(" ")); lastP.appendChild(btn); }
    });
    modal.querySelector("#venueModalClose").addEventListener("click", closeVenue);
    modal.querySelector("[data-vclose]").addEventListener("click", closeVenue);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !modal.hidden) closeVenue();
    });
  })();


  // ---- v12 lead magnets ----
  intakeForm("valuationReportForm", "valuationReportResult", "Banquetwala — free valuation report request", [
    ["vrCity", "City/area", true], ["vrCapacity", "Capacity", true, " guests"],
    ["vrOwnership", "Property", true], ["vrLeaseYears", "Lease years remaining", false, " years"],
    ["vrRevenue", "Annual revenue range", false], ["vrLicences", "Licences status", false],
    ["vrIntent", "Considering", true], ["vrName", "Name", true], ["vrPhone", "Mobile", true],
    ["vrNotes", "Details", false]
  ]);
  intakeForm("buyerAlertForm", "buyerAlertResult", "Banquetwala — buyer alert", [
    ["baType", "I want to", true], ["baCity", "Preferred city/areas", true],
    ["baCapacity", "Capacity needed", true, " guests"], ["baBudget", "Budget", true],
    ["baTimeline", "Timeline", false], ["baFunds", "Funds readiness", true],
    ["baFrequency", "Alert frequency", false], ["baName", "Name", true],
    ["baPhone", "Mobile", true], ["baNotes", "Must-haves", false]
  ]);

  // ---- Guest-count estimator ----
  var guestForm = document.getElementById("guestForm");
  if (guestForm) {
    guestForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var num = function (id) { var el = document.getElementById(id); return el ? parseFloat(el.value) : NaN; };
      var invites = num("geInvites"), per = num("gePerInvite");
      var turnEl = document.getElementById("geTurnout"); var turnout = (turnEl && parseFloat(turnEl.value)) || 0.75;
      var buffer = num("geBuffer"); if (!(buffer >= 0)) buffer = 0;
      var box = document.getElementById("guestResult"); if (!box) return;
      if (!(invites > 0) || !(per > 0)) {
        box.innerHTML = "<strong>Please enter</strong> invitations sent and average people per invitation.";
        box.classList.add("show"); return;
      }
      var invited = invites * per;
      var expected = Math.round(invited * turnout);
      var withBuffer = Math.round(expected * (1 + buffer / 100));
      var low = Math.round(invited * Math.max(turnout - 0.1, 0.1));
      var high = Math.round(invited * Math.min(turnout + 0.1, 1) * (1 + buffer / 100));
      box.innerHTML = '<span class="big">Expected attendance: about ' + expected.toLocaleString("en-IN") +
        ' guests</span><br>Invited people: ' + Math.round(invited).toLocaleString("en-IN") +
        ' · with ' + buffer + '% walk-in buffer: <strong>' + withBuffer.toLocaleString("en-IN") + '</strong>' +
        ' · likely range ' + low.toLocaleString("en-IN") + '–' + high.toLocaleString("en-IN") + '.' +
        '<br><span class="muted">Book hall capacity for the high end; negotiate minimum-guarantee plates near the expected count, extras at an agreed per-plate rate. Indicative planning estimate only.</span>';
      box.classList.add("show");
    });
  }

  // ---- Menu planner brief ----
  var menuForm = document.getElementById("menuForm");
  if (menuForm) {
    menuForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ""; };
      var picked = Array.prototype.slice.call(document.querySelectorAll(".menu-check:checked")).map(function (c) { return c.value; });
      var box = document.getElementById("menuResult"); if (!box) return;
      if (!picked.length) {
        box.innerHTML = "<strong>Tick at least one menu section</strong> above to build your brief.";
        box.classList.add("show"); return;
      }
      var lines = ["Banquetwala — menu brief", "Sections: " + picked.join(", ")];
      if (v("mpGuests")) lines.push("Expected guests: " + v("mpGuests"));
      if (v("mpBudget")) lines.push("Budget per plate: ₹" + v("mpBudget"));
      lines.push("Food preference: " + v("mpFood"));
      if (v("mpNotes")) lines.push("Notes: " + v("mpNotes"));
      var text = lines.join("\n");
      box.innerHTML = "<strong>Your menu brief is ready.</strong> Copy it to caterers/halls, or send it to us." +
        "<pre></pre>" + '<button type="button" class="btn btn-gold small" id="copyMenu">Copy menu brief</button>' +
        contactButtons(text, "Banquetwala menu brief");
      box.querySelector("pre").textContent = text;
      box.classList.add("show");
      document.getElementById("copyMenu").addEventListener("click", function (ev) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () { ev.target.textContent = "Copied ✓"; },
            function () { ev.target.textContent = "Select the text above to copy"; });
        } else { ev.target.textContent = "Select the text above to copy"; }
      });
    });
  }


  // ---- v13 vendor/staff join ----
  intakeForm("vendorJoinForm", "vendorJoinResult", "Banquetwala — vendor join", [
    ["vjType","Business type",true],["vjBusiness","Business name",true],["vjCity","City/service area",true],
    ["vjYears","Years in business",false],["vjPlan","Plan interest",true],["vjSize","Typical function size",false],
    ["vjRates","Rate range (starting)",false],["vjName","Name",true],["vjPhone","Mobile",true],["vjNotes","Services/details",false]
  ]);
  intakeForm("staffJoinForm", "staffJoinResult", "Banquetwala — staff join", [
    ["sjRole","I am",true],["sjCategory","Staff category",true],["sjCity","City/area",true],
    ["sjType","Availability",true],["sjCount","Headcount",false],["sjExperience","Experience",false],
    ["sjRate","Expected shift rate",false],["sjName","Name",true],["sjPhone","Mobile",true],["sjNotes","Details",false]
  ]);

  // ---- Wedding checklist timeline (progress saved on device) ----
  (function () {
    var checks = Array.prototype.slice.call(document.querySelectorAll(".wedding-check"));
    if (!checks.length) return;
    var KEY = "banquetwalaWeddingChecklist";
    var saved = [];
    try { saved = JSON.parse(window.localStorage.getItem(KEY) || "[]"); } catch (e) { saved = []; }
    checks.forEach(function (c) { if (saved.indexOf(c.value) !== -1) c.checked = true; });
    var progress = document.getElementById("weddingProgress");
    function render() {
      var done = checks.filter(function (c) { return c.checked; });
      if (progress) progress.innerHTML = "<strong>" + done.length + " of " + checks.length + " done.</strong>" +
        (done.length === checks.length ? " All set — enjoy the day." : " Keep going, phase by phase.");
      try { window.localStorage.setItem(KEY, JSON.stringify(done.map(function (c) { return c.value; }))); } catch (e) {}
    }
    checks.forEach(function (c) { c.addEventListener("change", render); });
    render();
    var form = document.getElementById("weddingCheckForm");
    if (form) form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ""; };
      var done = checks.filter(function (c) { return c.checked; });
      var left = checks.filter(function (c) { return !c.checked; });
      var lines = ["Banquetwala — my wedding checklist" + (v("wcName") ? " (" + v("wcName") + ")" : "")];
      if (v("wcDate")) lines.push("Wedding date: " + v("wcDate"));
      lines.push("Done: " + done.length + " of " + checks.length);
      if (left.length) { lines.push("Remaining:"); left.forEach(function (c) { lines.push("- [" + c.dataset.phase + "] " + c.value); }); }
      else lines.push("All tasks done.");
      var text = lines.join("\n");
      var box = document.getElementById("weddingCheckResult"); if (!box) return;
      box.innerHTML = "<strong>Your checklist status is ready.</strong> Copy it to share with family." +
        "<pre></pre>" + '<button type="button" class="btn btn-gold small" id="copyWeddingCheck">Copy checklist</button>' +
        contactButtons(text, "Banquetwala wedding checklist");
      box.querySelector("pre").textContent = text;
      box.classList.add("show");
      document.getElementById("copyWeddingCheck").addEventListener("click", function (ev) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () { ev.target.textContent = "Copied ✓"; },
            function () { ev.target.textContent = "Select the text above to copy"; });
        } else { ev.target.textContent = "Select the text above to copy"; }
      });
    });
  })();

  // ---- Budget tracker (localStorage only, no backend) ----
  (function () {
    var rowsEl = document.getElementById("btRows");
    if (!rowsEl) return;
    var KEY = "banquetwalaBudgetTracker";
    var DEFAULTS = [
      { name: "Venue + catering", est: 600000, act: 0 },
      { name: "Decor & production", est: 150000, act: 0 },
      { name: "Photography / film", est: 100000, act: 0 },
      { name: "Outfits & jewellery", est: 150000, act: 0 },
      { name: "Makeup & mehendi", est: 40000, act: 0 },
      { name: "DJ & entertainment", est: 30000, act: 0 },
      { name: "Invitations, gifts & misc", est: 80000, act: 0 },
      { name: "Contingency", est: 100000, act: 0 }
    ];
    function inr(n) { return "₹" + Math.round(n).toLocaleString("en-IN"); }
    function esc(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
    var state = null;
    try { state = JSON.parse(window.localStorage.getItem(KEY) || "null"); } catch (e) { state = null; }
    if (!state || !Array.isArray(state.rows)) state = { total: 1500000, name: "", rows: DEFAULTS.map(function (r) { return { name: r.name, est: r.est, act: r.act }; }) };
    var totalEl = document.getElementById("btTotal");
    var nameEl = document.getElementById("btName");
    if (totalEl) totalEl.value = state.total;
    if (nameEl) nameEl.value = state.name || "";
    function save() { try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
    function render() {
      rowsEl.innerHTML = state.rows.map(function (r, i) {
        var diff = (Number(r.est) || 0) - (Number(r.act) || 0);
        return '<tr><td><input type="text" data-bt="name" data-i="' + i + '" value="' + esc(r.name) + '" maxlength="60" aria-label="Category name"></td>' +
          '<td><input type="number" data-bt="est" data-i="' + i + '" value="' + (Number(r.est) || 0) + '" min="0" step="500" aria-label="Estimated rupees"></td>' +
          '<td><input type="number" data-bt="act" data-i="' + i + '" value="' + (Number(r.act) || 0) + '" min="0" step="500" aria-label="Actual rupees"></td>' +
          '<td class="' + (diff < 0 ? "bt-over" : "") + '">' + (diff < 0 ? "Over by " + inr(-diff) : inr(diff) + " left") + '</td>' +
          '<td><button type="button" class="chip" data-bt-del="' + i + '" aria-label="Remove ' + esc(r.name) + '">Remove</button></td></tr>';
      }).join("");
      var est = state.rows.reduce(function (s, r) { return s + (Number(r.est) || 0); }, 0);
      var act = state.rows.reduce(function (s, r) { return s + (Number(r.act) || 0); }, 0);
      var total = Number(state.total) || 0;
      var remaining = total - act;
      var set = function (id, txt) { var el = document.getElementById(id); if (el) el.textContent = txt; };
      set("btEstTotal", inr(est)); set("btActTotal", inr(act));
      set("btDiffTotal", (est - act < 0 ? "Over by " + inr(act - est) : inr(est - act) + " left"));
      var pct = total > 0 ? Math.round((act / total) * 100) : 0;
      var box = document.getElementById("btResult");
      if (box) {
        box.innerHTML = "<strong>Budget " + inr(total) + " · Estimated " + inr(est) + " · Actual " + inr(act) +
          " (" + pct + "% of budget) · Remaining " + (remaining < 0 ? "−" + inr(-remaining) + " — over budget" : inr(remaining)) + ".</strong>" +
          (est > total ? " Your estimates already exceed the total budget by " + inr(est - total) + " — trim before booking." : "") +
          (remaining < 0 ? " Cut guests, functions or add-ons now, while changes are still cheap." : "");
        box.classList.add("show");
      }
      var lines = ["Banquetwala budget tracker" + (state.name ? " — " + state.name : ""),
        "Total budget: " + inr(total), "Estimated: " + inr(est), "Actual: " + inr(act),
        "Remaining: " + (remaining < 0 ? "-" + inr(-remaining) + " (over budget)" : inr(remaining)), ""];
      state.rows.forEach(function (r) {
        lines.push("- " + r.name + ": estimated " + inr(Number(r.est) || 0) + ", actual " + inr(Number(r.act) || 0));
      });
      var sum = document.getElementById("btSummary");
      if (sum) sum.value = lines.join("\n");
      save();
    }
    rowsEl.addEventListener("input", function (e) {
      var t = e.target; if (!t.dataset || !t.dataset.bt) return;
      var i = Number(t.dataset.i);
      state.rows[i][t.dataset.bt] = t.dataset.bt === "name" ? t.value : (Number(t.value) || 0);
      render();
      // restore focus after re-render
      var sel = rowsEl.querySelector('[data-bt="' + t.dataset.bt + '"][data-i="' + i + '"]');
      if (sel) { sel.focus(); if (sel.setSelectionRange && t.dataset.bt === "name") { var v = sel.value; sel.setSelectionRange(v.length, v.length); } }
    });
    rowsEl.addEventListener("click", function (e) {
      var t = e.target; if (!t.dataset || t.dataset.btDel === undefined) return;
      state.rows.splice(Number(t.dataset.btDel), 1); render();
    });
    if (totalEl) totalEl.addEventListener("input", function () { state.total = Number(totalEl.value) || 0; render(); });
    if (nameEl) nameEl.addEventListener("input", function () { state.name = nameEl.value; render(); });
    var add = document.getElementById("btAdd");
    if (add) add.addEventListener("click", function () { state.rows.push({ name: "New category", est: 0, act: 0 }); render(); });
    var reset = document.getElementById("btReset");
    if (reset) reset.addEventListener("click", function () {
      state = { total: 1500000, name: "", rows: DEFAULTS.map(function (r) { return { name: r.name, est: r.est, act: r.act }; }) };
      if (totalEl) totalEl.value = state.total; if (nameEl) nameEl.value = "";
      render();
    });
    var copy = document.getElementById("btCopy");
    if (copy) copy.addEventListener("click", function () {
      var sum = document.getElementById("btSummary");
      var text = sum ? sum.value : "";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { copy.textContent = "Copied ✓"; },
          function () { copy.textContent = "Select the summary to copy"; });
      } else if (sum) { sum.select(); copy.textContent = "Select the summary to copy"; }
    });
    render();
  })();


  // ---- Owner monthly P&L tracker (localStorage only, no backend) ----
  (function () {
    var revEl = document.getElementById("plRevRows");
    var costEl = document.getElementById("plCostRows");
    if (!revEl || !costEl) return;
    var KEY = "banquetwalaOwnerPL";
    var DEF_REV = ["Hall rental / venue fees","Catering (in-house)","Decor & production","Rooms","Other income"].map(function (n) { return { name: n, amt: 0 }; });
    var DEF_COST = ["Rent / EMI","Salaries & wages","Food & beverage cost","Utilities (power, water, DG)","Marketing & commissions","Maintenance & repairs","Licences, insurance & other"].map(function (n) { return { name: n, amt: 0 }; });
    function inr(n) { return (n < 0 ? "−₹" : "₹") + Math.round(Math.abs(n)).toLocaleString("en-IN"); }
    function esc(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
    var state = null;
    try { state = JSON.parse(window.localStorage.getItem(KEY) || "null"); } catch (e) { state = null; }
    if (!state || !Array.isArray(state.rev) || !Array.isArray(state.cost)) {
      state = { month: "", functions: 0, guests: 0, rev: DEF_REV.slice(), cost: DEF_COST.slice() };
    }
    var monthEl = document.getElementById("plMonth");
    var fnEl = document.getElementById("plFunctions");
    var guestEl = document.getElementById("plGuests");
    if (monthEl) monthEl.value = state.month || "";
    if (fnEl) fnEl.value = state.functions || 0;
    if (guestEl) guestEl.value = state.guests || 0;
    function save() { try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
    function rowsHtml(rows, kind) {
      return rows.map(function (r, i) {
        return '<tr><td><input type="text" data-pl="' + kind + '" data-field="name" data-i="' + i + '" value="' + esc(r.name) + '" maxlength="60" aria-label="Line name"></td>' +
          '<td><input type="number" data-pl="' + kind + '" data-field="amt" data-i="' + i + '" value="' + (Number(r.amt) || 0) + '" min="0" step="500" aria-label="Amount in rupees"></td>' +
          '<td><button type="button" class="chip" data-pl-del="' + kind + '" data-i="' + i + '" aria-label="Remove ' + esc(r.name) + '">Remove</button></td></tr>';
      }).join("");
    }
    function sum(rows) { return rows.reduce(function (s, r) { return s + (Number(r.amt) || 0); }, 0); }
    function render() {
      revEl.innerHTML = rowsHtml(state.rev, "rev");
      costEl.innerHTML = rowsHtml(state.cost, "cost");
      var rev = sum(state.rev), cost = sum(state.cost), profit = rev - cost;
      var margin = rev > 0 ? (profit / rev) * 100 : 0;
      var fns = Number(state.functions) || 0, guests = Number(state.guests) || 0;
      var set = function (id, txt) { var el = document.getElementById(id); if (el) el.textContent = txt; };
      set("plRevTotal", inr(rev)); set("plCostTotal", inr(cost));
      var box = document.getElementById("plResult");
      if (box) {
        box.innerHTML = "<strong>Revenue " + inr(rev) + " · Costs " + inr(cost) + " · Operating " +
          (profit < 0 ? "loss " + inr(profit) : "profit " + inr(profit)) +
          (rev > 0 ? " · Margin " + margin.toFixed(1) + "%" : "") +
          (fns > 0 ? " · Revenue/function " + inr(rev / fns) : "") +
          (guests > 0 ? " · Revenue/guest " + inr(rev / guests) : "") + ".</strong>" +
          (rev > 0 && profit < 0 ? " Costs exceed revenue this month — check fixed costs against functions held, and fill empty dates before cutting quality." : "") +
          (rev === 0 ? " Enter this month's revenue and costs to see profit and margin." : "");
        box.classList.add("show");
      }
      var lines = ["Banquetwala owner P&L" + (state.month ? " — " + state.month : ""),
        "Functions: " + fns + " · Guests: " + guests, "", "Revenue:"];
      state.rev.forEach(function (r) { lines.push("- " + r.name + ": " + inr(Number(r.amt) || 0)); });
      lines.push("Total revenue: " + inr(rev), "", "Costs:");
      state.cost.forEach(function (r) { lines.push("- " + r.name + ": " + inr(Number(r.amt) || 0)); });
      lines.push("Total costs: " + inr(cost),
        "Operating " + (profit < 0 ? "loss" : "profit") + ": " + inr(profit) + (rev > 0 ? " (margin " + margin.toFixed(1) + "%)" : ""));
      if (fns > 0) lines.push("Revenue per function: " + inr(rev / fns));
      if (guests > 0) lines.push("Revenue per guest: " + inr(rev / guests));
      var sumEl = document.getElementById("plSummary");
      if (sumEl) sumEl.value = lines.join("\n");
      save();
    }
    function onInput(e) {
      var t = e.target; if (!t.dataset || !t.dataset.pl) return;
      var rows = state[t.dataset.pl], i = Number(t.dataset.i);
      if (!rows[i]) return;
      rows[i][t.dataset.field] = t.dataset.field === "name" ? t.value : (Number(t.value) || 0);
      render();
      var sel = document.querySelector('[data-pl="' + t.dataset.pl + '"][data-field="' + t.dataset.field + '"][data-i="' + i + '"]');
      if (sel) { sel.focus(); if (sel.setSelectionRange && t.dataset.field === "name") { var v = sel.value; sel.setSelectionRange(v.length, v.length); } }
    }
    revEl.addEventListener("input", onInput); costEl.addEventListener("input", onInput);
    function onClick(e) {
      var t = e.target; if (!t.dataset || !t.dataset.plDel) return;
      state[t.dataset.plDel].splice(Number(t.dataset.i), 1); render();
    }
    revEl.addEventListener("click", onClick); costEl.addEventListener("click", onClick);
    if (monthEl) monthEl.addEventListener("input", function () { state.month = monthEl.value; render(); });
    if (fnEl) fnEl.addEventListener("input", function () { state.functions = Number(fnEl.value) || 0; render(); });
    if (guestEl) guestEl.addEventListener("input", function () { state.guests = Number(guestEl.value) || 0; render(); });
    var addRev = document.getElementById("plAddRev");
    if (addRev) addRev.addEventListener("click", function () { state.rev.push({ name: "New revenue line", amt: 0 }); render(); });
    var addCost = document.getElementById("plAddCost");
    if (addCost) addCost.addEventListener("click", function () { state.cost.push({ name: "New cost line", amt: 0 }); render(); });
    var reset = document.getElementById("plReset");
    if (reset) reset.addEventListener("click", function () {
      state = { month: "", functions: 0, guests: 0, rev: DEF_REV.map(function (r) { return { name: r.name, amt: 0 }; }), cost: DEF_COST.map(function (r) { return { name: r.name, amt: 0 }; }) };
      if (monthEl) monthEl.value = ""; if (fnEl) fnEl.value = 0; if (guestEl) guestEl.value = 0;
      render();
    });
    var copy = document.getElementById("plCopy");
    if (copy) copy.addEventListener("click", function () {
      var sumEl = document.getElementById("plSummary");
      var text = sumEl ? sumEl.value : "";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { copy.textContent = "Copied ✓"; },
          function () { copy.textContent = "Select the summary to copy"; });
      } else if (sumEl) { sumEl.select(); copy.textContent = "Select the summary to copy"; }
    });
    render();
  })();

  // ---- Owner occupancy / revenue / break-even calculator ----
  function ownerRevCalc(fns, slots, guests, plate, otherFn, otherMonth, varPct, fixed) {
    var revPerFn = guests * plate + otherFn;
    var contribPerFn = revPerFn * (1 - varPct / 100);
    var monthlyRev = fns * revPerFn + otherMonth;
    var monthlyContrib = fns * contribPerFn + otherMonth;
    var surplus = monthlyContrib - fixed;
    var need = fixed - otherMonth;
    var breakEven = contribPerFn > 0 ? (need <= 0 ? 0 : Math.ceil(need / contribPerFn)) : null;
    return { revPerFn: revPerFn, contribPerFn: contribPerFn, monthlyRev: monthlyRev,
             annualRev: monthlyRev * 12, monthlyContrib: monthlyContrib, surplus: surplus,
             breakEven: breakEven, occupancy: slots > 0 ? (fns / slots) * 100 : 0,
             breakEvenOccupancy: (breakEven !== null && slots > 0) ? (breakEven / slots) * 100 : null };
  }
  var ownerRevForm = document.getElementById("ownerRevForm");
  if (ownerRevForm) {
    ownerRevForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var num = function (id) { var el = document.getElementById(id); return el ? parseFloat(el.value) : NaN; };
      var fns = num("orFunctions"), guests = num("orGuests"), plate = num("orPlate");
      var box = document.getElementById("ownerRevResult");
      if (!(fns >= 0) || !(guests >= 1) || !(plate >= 0)) {
        box.innerHTML = "<strong>Please enter</strong> functions per month, average guests (1 or more) and price per plate.";
        box.classList.add("show"); return;
      }
      var slots = num("orSlots") > 0 ? num("orSlots") : 30;
      var varPct = Math.min(95, Math.max(0, num("orVarPct") || 0));
      var r = ownerRevCalc(fns, slots, guests, plate, num("orOtherFn") || 0,
                           num("orOtherMonth") || 0, varPct, num("orFixed") || 0);
      var inr = function (x) { return (x < 0 ? "−₹" : "₹") + Math.round(Math.abs(x)).toLocaleString("en-IN"); };
      var beText = r.breakEven === null ? "not reachable at this contribution per function"
        : r.breakEven + " functions/month (" + r.breakEvenOccupancy.toFixed(0) + "% of " + slots + " slots)";
      var lines = ["Banquetwala — owner revenue estimate (illustrative)",
        "Functions/month: " + fns + " of " + slots + " slots (" + r.occupancy.toFixed(0) + "% occupancy)",
        "Revenue per function: " + inr(r.revPerFn) + " · Contribution per function: " + inr(r.contribPerFn),
        "Monthly revenue: " + inr(r.monthlyRev) + " · Annualised: " + inr(r.annualRev),
        "Monthly contribution: " + inr(r.monthlyContrib),
        "Surplus after fixed costs: " + inr(r.surplus) + "/month",
        "Break-even: " + beText];
      var text = lines.join("\n");
      box.innerHTML = '<span class="big">Monthly revenue: ' + inr(r.monthlyRev) + " · Annualised: " + inr(r.annualRev) +
        " · Break-even: " + beText + "</span><ul>" +
        "<li>Occupancy: <strong>" + fns + " of " + slots + " slots (" + r.occupancy.toFixed(0) + "%)</strong></li>" +
        "<li>Revenue per function: <strong>" + inr(r.revPerFn) + "</strong> · contribution after variable costs: <strong>" + inr(r.contribPerFn) + "</strong></li>" +
        "<li>Monthly contribution: <strong>" + inr(r.monthlyContrib) + "</strong></li>" +
        "<li>Surplus after fixed costs: <strong>" + inr(r.surplus) + "/month</strong></li></ul>" +
        (r.surplus < 0 ? "<p>At these numbers fixed costs are not covered — more functions, higher plate price, more other income per function, or lower costs are needed. Run peak and lean months separately.</p>" : "") +
        '<button type="button" class="btn btn-gold small" id="copyOwnerRev">Copy estimate</button>' +
        contactButtons(text, "Banquetwala — owner revenue estimate") +
        '<br><span class="muted">Illustrative only, on your inputs. Track actuals in the P&amp;L tracker.</span>';
      box.classList.add("show");
      document.getElementById("copyOwnerRev").addEventListener("click", function (ev) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(
            function () { ev.target.textContent = "Copied ✓"; },
            function () { ev.target.textContent = "Copy failed — note the figures above"; });
        }
      });
    });
  }

})();

// Service worker (v20, post-launch): offline fallback + fast static assets.

// Site search — INDEPENDENT of the main IIFE above (v24 fix: Mitesh reported
// search not working; previously any error earlier in the one big IIFE, or a
// stale/missing search-index.js from cache, silently killed search).
// Binds immediately, loads the index itself if it is missing/late, and
// shows a visible loading/error state instead of a dead box.
(function () {
  "use strict";
  var input = document.getElementById("siteSearch");
  var grid = document.getElementById("searchResults");
  var count = document.getElementById("searchCount");
  if (!input || !grid) return;
  var form = document.getElementById("siteSearchForm");
  if (form) form.addEventListener("submit", function (e) { e.preventDefault(); render(input.value); });
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function index() { return (window.BW_SEARCH_INDEX && window.BW_SEARCH_INDEX.length) ? window.BW_SEARCH_INDEX : null; }
  function render(q) {
    var idx = index();
    if (!idx) { if (count) count.textContent = "Loading search…"; return; }
    q = (q || "").trim().toLowerCase();
    var terms = q.split(/\s+/).filter(Boolean);
    var hits = idx.filter(function (item) {
      if (!terms.length) return item.featured;
      var hay = (item.title + " " + item.kind + " " + item.text).toLowerCase();
      return terms.every(function (t) { return hay.indexOf(t) !== -1; });
    }).slice(0, 60);
    if (count) count.textContent = terms.length
      ? hits.length + " result" + (hits.length === 1 ? "" : "s") + " for \u201C" + q + "\u201D"
      : "Popular pages — start typing to search " + idx.length + " pages, venues, services and listings.";
    grid.innerHTML = hits.length ? hits.map(function (item) {
      return '<article class="card"><span class="tag">' + esc(item.kind) + '</span><h3><a href="' + esc(item.url) + '">' + esc(item.title) + '</a></h3><p>' + esc(item.text) + '</p></article>';
    }).join("") : '<p class="muted">No matches. Try a city (Noida), a service (caterer) or a topic (lease, GST, valuation).</p>';
  }
  var initial = "";
  try { initial = new URLSearchParams(window.location.search).get("q") || ""; } catch (e) {}
  if (initial) input.value = initial;
  input.addEventListener("input", function () { render(input.value); });
  if (index()) { render(initial); return; }
  render(initial);
  var tries = 0;
  (function loadIndex() {
    var s = document.createElement("script");
    s.src = "search-index.js?v=24";
    s.onload = function () { render(input.value); };
    s.onerror = function () {
      if (++tries < 2) { setTimeout(loadIndex, 800); return; }
      if (count) count.textContent = "Search could not load. Check your connection and refresh, or browse Explore / Services / Guides from the menu.";
    };
    document.head.appendChild(s);
  })();
})();

// Guarded: only on https (or localhost) and only where supported, so
// file:// previews and older browsers are unaffected. Bump
// CACHE_VERSION in sw.js whenever static assets change.
if ("serviceWorker" in navigator &&
    (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").catch(function () { /* offline support is optional */ });
  });
}

// Homepage canvas hero (v20): decorative banquet arches + marigold
// petals in brand colours on white. aria-hidden, pointer-events none,
// no layout shift (absolute fill). Static single frame when the user
// prefers reduced motion; animation pauses off-screen / tab hidden.
(function () {
  var canvas = document.getElementById("heroCanvas");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  if (!ctx) return;
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var W = 0, H = 0, petals = [], raf = null, running = false;
  var COLORS = ["#e3b505", "#c99700", "#d97706", "#471a24"];

  function resize() {
    var r = canvas.parentElement.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(320, Math.round(r.width)); H = Math.max(240, Math.round(r.height));
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed(); draw(0);
  }
  function seed() {
    petals = [];
    var n = Math.min(46, Math.round(W / 28));
    for (var i = 0; i < n; i++) {
      petals.push({ x: Math.random() * W, y: Math.random() * H,
        r: 2.5 + Math.random() * 4, s: 0.25 + Math.random() * 0.6,
        drift: Math.random() * Math.PI * 2, c: COLORS[i % COLORS.length] });
    }
  }
  function arch(cx, base, w, h, alpha) {
    ctx.beginPath();
    ctx.moveTo(cx - w / 2, base);
    ctx.lineTo(cx - w / 2, base - h + w / 2);
    ctx.arc(cx, base - h + w / 2, w / 2, Math.PI, 0);
    ctx.lineTo(cx + w / 2, base);
    ctx.strokeStyle = "rgba(201,151,0," + alpha + ")";
    ctx.lineWidth = 2; ctx.stroke();
  }
  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    // Row of banquet arches along the bottom, fading at edges
    var base = H + 6, step = Math.max(120, W / 7);
    for (var x = step / 2; x < W + step; x += step) {
      var edge = Math.min(1, Math.min(x, W - x) / (W * 0.28) + 0.25);
      arch(x, base, step * 0.72, H * 0.52, 0.20 * edge);
      arch(x, base, step * 0.52, H * 0.42, 0.13 * edge);
    }
    // Marigold garland dots across the top
    for (var gx = 18; gx < W; gx += 34) {
      var gy = 16 + Math.sin(gx / 90) * 7;
      ctx.beginPath(); ctx.arc(gx, gy, 4.2, 0, Math.PI * 2);
      ctx.fillStyle = (Math.round(gx / 34) % 2) ? "rgba(227,181,5,.55)" : "rgba(217,119,6,.5)";
      ctx.fill();
    }
    // Falling petals
    for (var i = 0; i < petals.length; i++) {
      var p = petals[i];
      if (!reduced && t) {
        p.y += p.s; p.x += Math.sin(t / 900 + p.drift) * 0.35;
        if (p.y > H + 8) { p.y = -8; p.x = Math.random() * W; }
      }
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, p.r, p.r * 0.62, p.drift, 0, Math.PI * 2);
      ctx.fillStyle = p.c; ctx.globalAlpha = 0.38; ctx.fill(); ctx.globalAlpha = 1;
    }
  }
  function loop(t) { draw(t); if (running) raf = requestAnimationFrame(loop); }
  function start() { if (!reduced && !running) { running = true; raf = requestAnimationFrame(loop); } }
  function stop() { running = false; if (raf) cancelAnimationFrame(raf); raf = null; }

  resize();
  var resizeTimer = null;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 180);
  });
  if (!reduced) {
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries[0].isIntersecting ? start() : stop();
      }).observe(canvas);
    } else { start(); }
    document.addEventListener("visibilitychange", function () {
      document.hidden ? stop() : start();
    });
  }
})();
