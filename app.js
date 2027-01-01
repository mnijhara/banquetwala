// Banquetwala — sample listings illustrate format only; real listings are confidential.
const LISTINGS = [
  { type: "sale", tag: "For sale", title: "Banquet hall + lawn, owned property", city: "Delhi NCR", price: "₹6.5 Cr", points: ["Capacity 800 guests", "12 years running, own catering", "Property + business together"] },
  { type: "sale", tag: "For sale", title: "Marriage hall business, lease transfer", city: "Lucknow", price: "₹1.8 Cr", points: ["Capacity 500 guests", "9 years lease remaining", "Bookings pipeline included"] },
  { type: "lease", tag: "For lease", title: "Wedding lawn with hall, ready to operate", city: "Jaipur", price: "₹3.5 lakh/month", points: ["Capacity 1,200 guests", "Kitchen, rooms and parking", "5-year lease, revenue-share possible"] },
  { type: "lease", tag: "For lease", title: "City banquet hall, two floors", city: "Indore", price: "₹2.2 lakh/month", points: ["Capacity 350 + 250 guests", "In-house decor team available", "Operator wanted before wedding season"] },
  { type: "partner", tag: "Partner / invest", title: "Resort-cum-banquet seeking working partner", city: "Hyderabad", price: "₹2 Cr for 40%", points: ["Capacity 1,000 guests, 20 rooms", "Owner keeps majority", "Partner to run bookings & operations"] },
  { type: "equipment", tag: "Equipment", title: "Full banquet kitchen + furniture lot", city: "Delhi NCR", price: "₹28 lakh", points: ["500 chairs, 60 tables, crockery for 800", "Commercial kitchen, 2 generators", "Sold as one lot, hall closing"] },
];

const grid = document.getElementById("listingGrid");
const noListings = document.getElementById("noListings");
let activeType = "all";

function renderListings() {
  const city = document.getElementById("cityFilter").value;
  const items = LISTINGS.filter(l =>
    (activeType === "all" || l.type === activeType) &&
    (city === "all" || l.city === city));
  grid.innerHTML = items.map(l => `
    <article class="card listing">
      <span class="tag">${l.tag}</span>
      <h3>${l.title}</h3>
      <p class="price-line">${l.price}</p>
      <p>${l.city}</p>
      <ul>${l.points.map(p => `<li>${p}</li>`).join("")}</ul>
      <p class="sample">Sample listing — real listings are confidential.</p>
      <a class="btn btn-ghost small" href="#list">Ask about similar halls</a>
    </article>`).join("");
  noListings.hidden = items.length > 0;
}
document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    activeType = chip.dataset.filter;
    renderListings();
  });
});
document.getElementById("cityFilter").addEventListener("change", renderListings);
renderListings();

// Indicative valuation: business value = EBITDA x multiple; owned property is extra.
function fmtCr(lakh) {
  if (lakh >= 100) return "₹" + (lakh / 100).toFixed(2).replace(/\.00$/, "") + " Cr";
  return "₹" + Math.round(lakh) + " lakh";
}
document.getElementById("valuationForm").addEventListener("submit", e => {
  e.preventDefault();
  const rev = parseFloat(document.getElementById("rev").value) || 0;       // ₹ lakh
  const margin = parseFloat(document.getElementById("margin").value) || 0; // %
  const owned = document.getElementById("ownership").value === "owned";
  const leaseYears = parseFloat(document.getElementById("leaseYears").value) || 0;
  const ebitda = rev * margin / 100;
  let lowMult = 4, highMult = 6;
  if (!owned && leaseYears < 5) { lowMult = 2.5; highMult = 4; }
  if (!owned && leaseYears >= 10) { lowMult = 4.5; highMult = 6.5; }
  const box = document.getElementById("valuationResult");
  if (ebitda <= 0) {
    box.innerHTML = "<strong>Enter revenue and margin</strong> to see an indicative business value.";
  } else {
    box.innerHTML =
      `<strong>Indicative business value: ${fmtCr(ebitda * lowMult)} – ${fmtCr(ebitda * highMult)}</strong>` +
      `<br>Based on EBITDA of ${fmtCr(ebitda)} a year at ${lowMult}–${highMult}x.` +
      (owned
        ? "<br>Your owned property value comes <strong>on top of this</strong> — property and business are priced separately."
        : `<br>With ${leaseYears} years of lease left, buyers discount for lease risk and landlord consent.` +
          (leaseYears < 5 ? " Extending the lease before selling can add serious value." : "")) +
      `<br>At a 1–2% success fee, our fee on this deal would be roughly ${fmtCr(ebitda * lowMult * 0.01)} – ${fmtCr(ebitda * highMult * 0.02)}, paid only on closing.`;
  }
  box.classList.add("show");
});

// Enquiry: build a ready-to-send message (no backend yet — nothing leaves the browser).
document.getElementById("enquiryForm").addEventListener("submit", e => {
  e.preventDefault();
  const v = id => document.getElementById(id).value.trim();
  const lines = [
    "Banquetwala enquiry",
    "I am: " + v("role"),
    "City/area: " + v("city"),
    v("capacity") ? "Capacity: " + v("capacity") + " guests" : "",
    v("budget") ? "Budget/expected price: " + v("budget") : "",
    "Name: " + v("name"),
    "Mobile: " + v("phone"),
    v("notes") ? "Details: " + v("notes") : "",
  ].filter(Boolean);
  const text = lines.join("\n");
  const box = document.getElementById("enquiryResult");
  box.innerHTML = `<strong>Your enquiry is ready.</strong> Copy it and send it to us on WhatsApp/email — founding enquiries are handled personally and kept confidential.<pre></pre>
    <button type="button" class="btn btn-gold small" id="copyEnquiry">Copy enquiry</button>`;
  box.querySelector("pre").textContent = text;
  box.classList.add("show");
  document.getElementById("copyEnquiry").addEventListener("click", async ev => {
    try { await navigator.clipboard.writeText(text); ev.target.textContent = "Copied ✓"; }
    catch { ev.target.textContent = "Select the text above to copy"; }
  });
});
