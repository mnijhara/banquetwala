// Banquetwala v2 — static site, no backend, no external requests.
// Sample listings illustrate format only; real listings are confidential.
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

  // ---- Sample listings (home page only) ----
  var LISTINGS = [
    { type: "sale", tag: "For sale", title: "Banquet hall + lawn, owned property", city: "Delhi NCR", price: "₹6.5 Cr", points: ["Capacity 800 guests", "12 years running, own catering", "Property + business together"] },
    { type: "sale", tag: "For sale", title: "Marriage hall business, lease transfer", city: "Lucknow", price: "₹1.8 Cr", points: ["Capacity 500 guests", "9 years lease remaining", "Bookings pipeline included"] },
    { type: "lease", tag: "For lease", title: "Wedding lawn with hall, ready to operate", city: "Jaipur", price: "₹3.5 lakh/month", points: ["Capacity 1,200 guests", "Kitchen, rooms and parking", "5-year lease, revenue-share possible"] },
    { type: "lease", tag: "For lease", title: "City banquet hall, two floors", city: "Indore", price: "₹2.2 lakh/month", points: ["Capacity 350 + 250 guests", "In-house decor team available", "Operator wanted before wedding season"] },
    { type: "partner", tag: "Partner / invest", title: "Resort-cum-banquet seeking working partner", city: "Hyderabad", price: "₹2 Cr for 40%", points: ["Capacity 1,000 guests, 20 rooms", "Owner keeps majority", "Partner to run bookings & operations"] },
    { type: "equipment", tag: "Equipment", title: "Full banquet kitchen + furniture lot", city: "Delhi NCR", price: "₹28 lakh", points: ["500 chairs, 60 tables, crockery for 800", "Commercial kitchen, 2 generators", "Sold as one lot, hall closing"] }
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
          '<a class="btn btn-ghost small" href="#enquiry">Ask about similar halls</a></article>';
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

  // ---- Indicative valuation ----
  // Business value = EBITDA x multiple. Multiple depends on lease length,
  // adjusted for city type. Owned property value is separate, on top.
  function fmtCr(lakh) {
    if (lakh >= 100) return "₹" + (lakh / 100).toFixed(2).replace(/\.00$/, "") + " Cr";
    return "₹" + Math.round(lakh) + " lakh";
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
      var owned = document.getElementById("ownership").value === "owned";
      var leaseYears = num("leaseYears");
      var capacity = num("valCapacity");
      var tierEl = document.getElementById("cityTier");
      var tier = tierEl ? tierEl.value : "tier1";
      var ebitda = rev * margin / 100; // ₹ lakh / year
      var box = document.getElementById("valuationResult");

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
      var box = document.getElementById("enquiryResult");
      box.innerHTML = "<strong>Your enquiry is ready.</strong> Copy it and send it to us on WhatsApp/email once our contact details are published here — founding enquiries are handled personally and kept confidential.<pre></pre>" +
        '<button type="button" class="btn btn-gold small" id="copyEnquiry">Copy enquiry</button>';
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
})();
