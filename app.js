const rooms = [
  {
    id: "njiro-studio", title: "Bright studio with study nook", area: "Njiro", type: "Studio",
    rent: 280000, deposit: 150000, distance: 1.9, map: [-3.4301895, 36.7071096], rooms: 1, image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1100&q=85",
    alt: "Bright compact studio room with a desk and a bed", facilities: ["Water included", "Secure gate", "Study desk", "Private bathroom"],
    description: "Demonstration listing for Njiro. The example room has a private bathroom and study space. Confirm the exact address, availability, facilities and costs with the landlord before paying."
  },
  {
    id: "lemara-single", title: "Quiet single room near local shops", area: "Lemara", type: "Single",
    rent: 180000, deposit: 100000, distance: 1.3, map: [-3.4145158, 36.6988050], rooms: 1, image: "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1100&q=85",
    alt: "Simple single bedroom with a window and neutral decor", facilities: ["Shared kitchen", "Water nearby", "Wardrobe space"],
    description: "Demonstration listing for Lemara. Shared kitchen access is shown as an example. Confirm current availability, utility arrangements and the exact location before arranging a visit."
  },
  {
    id: "engutoto-shared", title: "Shared apartment, private bedroom", area: "Engutoto", type: "Shared",
    rent: 220000, deposit: 220000, distance: 1.1, map: [-3.4238946, 36.7094957], rooms: 1, image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85",
    alt: "Airy shared apartment living space with natural light", facilities: ["Furnished common area", "Wi-Fi ready", "Shared kitchen", "Water included"],
    description: "Demonstration listing for Engutoto. The sample describes a private bedroom in a shared home. Confirm who lives there, the exact location and all costs before visiting."
  },
  {
    id: "sakina-annex", title: "Self-contained annex", area: "Sakina", type: "Self-contained",
    rent: 350000, deposit: 250000, distance: 8.7, map: [-3.3527984, 36.6612609], rooms: 1, image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85",
    alt: "Warmly lit small apartment interior with a sofa and dining table", facilities: ["Private bathroom", "Kitchenette", "Secure gate", "Water tank"],
    description: "Demonstration listing for Sakina. This sample includes a kitchenette and separate bathroom. Check the actual route, transport options and whether utilities are included."
  },
  {
    id: "mianzini-twin", title: "Twin room with garden access", area: "Mianzini", type: "Twin",
    rent: 150000, deposit: 150000, distance: 7.1, map: [-3.3557370, 36.6844038], rooms: 2, image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1100&q=85",
    alt: "Two-bed room with simple furnishings and a bright window", facilities: ["Two beds", "Shared bathroom", "Outdoor space"],
    description: "Demonstration listing for Mianzini. The displayed rent is an example per person for a twin room. Contact the landlord to confirm the exact address, rent and availability."
  },
  {
    id: "nanenane-single", title: "Affordable room near local services", area: "Nanenane", type: "Single",
    rent: 130000, deposit: 100000, distance: null, map: null, rooms: 1, image: "https://images.unsplash.com/photo-1617104678098-de229db51175?auto=format&fit=crop&w=1100&q=85",
    alt: "Neat small bedroom with a bed and a desk beside the window", facilities: ["Shared kitchen", "Secure compound", "Local services nearby"],
    description: "Demonstration listing for Nanenane, included as an area named by local users. A matching map point could not be verified, so confirm the precise location and route to IAA with the landlord."
  },
  {
    id: "corridor-studio", title: "Campus-area studio example", area: "Corridor, Themi", type: "Studio",
    rent: 260000, deposit: 130000, distance: 0.4, map: [-3.4137208, 36.7101931], rooms: 1, image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1100&q=85",
    alt: "Compact studio room with a desk and bed", facilities: ["Study space", "Secure entrance", "Water nearby"],
    description: "Demonstration listing for the Corridor / Themi area where OpenStreetMap places the IAA campus. The shown distance is only a rough area reference, not a measured property route."
  },
  {
    id: "themi-mashariki-single", title: "Simple room in a residential area", area: "Themi Mashariki", type: "Single",
    rent: 170000, deposit: 100000, distance: 1.3, map: [-3.4024276, 36.7139701], rooms: 1, image: "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1100&q=85",
    alt: "Simple bedroom with a window and neutral decor", facilities: ["Shared kitchen", "Water nearby", "Secure compound"],
    description: "Demonstration listing for Themi Mashariki. The distance is based on an approximate map reference point; check the actual route and property location."
  },
  {
    id: "lemara-kati-room", title: "Room with a quiet study corner", area: "Lemara Kati", type: "Single",
    rent: 190000, deposit: 120000, distance: 2.0, map: [-3.4014966, 36.6973492], rooms: 1, image: "https://images.unsplash.com/photo-1617104678098-de229db51175?auto=format&fit=crop&w=1100&q=85",
    alt: "Neat bedroom with a desk beside the window", facilities: ["Study desk", "Shared kitchen", "Water nearby"],
    description: "Demonstration listing for Lemara Kati. Confirm the exact street, route to IAA, current availability and all rental terms before making a decision."
  }
];

const page = document.body.dataset.page || "home";
const areas = ["Njiro", "Lemara", "Engutoto", "Sakina", "Mianzini", "Nanenane", "Corridor, Themi", "Themi Mashariki", "Lemara Kati"];
const money = (amount) => new Intl.NumberFormat("en-TZ", { style: "currency", currency: "TZS", maximumFractionDigits: 0 }).format(Number(amount) || 0);
const distanceText = (distance) => Number.isFinite(distance) ? `~${distance.toFixed(1)} km` : "Confirm exact distance";
const stored = (key, fallback = []) => {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "null");
    return Array.isArray(value) ? value : fallback;
  } catch {
    return fallback;
  }
};
const safeText = (value) => String(value ?? "").trim();

function header() {
  const links = [
    ["Home", "index.html", "home"], ["Rooms", "rooms.html", "rooms"],
    ["Calculator", "calculator.html", "calculator"], ["About", "about.html", "about"],
    ["Contact", "contact.html", "contact"]
  ];
  document.querySelector("#site-header").innerHTML = `
    <header class="site-header">
      <div class="container nav-wrap">
        <a class="brand" href="index.html" aria-label="ChumbaLink home"><img class="brand-icon" src="favicon.svg" alt=""><span>ChumbaLink</span></a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation"><span aria-hidden="true">☰</span> Menu</button>
        <nav class="nav-links" id="primary-navigation" aria-label="Main navigation">
          ${links.map(([label, href, key]) => `<a href="${href}" ${page === key ? 'aria-current="page"' : ""}>${label}</a>`).join("")}
          <a class="nav-cta" href="list-room.html">List a room</a>
        </nav>
      </div>
    </header>`;
  const toggle = document.querySelector(".menu-toggle");
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    document.querySelector(".nav-links").classList.toggle("open", open);
  });
}

function footer() {
  document.querySelector("#site-footer").innerHTML = `
    <footer class="site-footer">
      <div class="container footer-main">
        <div><a class="brand" href="index.html"><img class="brand-icon" src="favicon.svg" alt=""><span>ChumbaLink</span></a><p>A simpler way for IAA students to explore off-campus rooms, compare costs and contact landlords directly.</p></div>
        <div><h2>Explore</h2><div class="footer-links"><a href="rooms.html">Browse rooms</a><a href="calculator.html">Move-in calculator</a><a href="list-room.html">List a room</a></div></div>
        <div><h2>Help &amp; safety</h2><div class="footer-links"><a href="about.html">About ChumbaLink</a><a href="contact.html">Contact or report a listing</a><a href="contact.html#safety">Room viewing safety</a></div></div>
      </div>
      <div class="footer-bottom"><div class="container"><span>© ${new Date().getFullYear()} ChumbaLink · Student project</span><span>Sample listings are for demonstration only. Verify before paying.</span></div></div>
    </footer><div class="toast" role="status" aria-live="polite"></div>`;
}

function roomCard(room) {
  const favorites = stored("chumbalink-favorites");
  const isSaved = favorites.includes(room.id);
  return `<article class="room-card">
    <div class="room-image"><img src="${room.image}" alt="${room.alt}" loading="lazy"><span class="demo-tag">DEMO LISTING</span>
      <button class="favorite" type="button" data-favorite="${room.id}" aria-label="${isSaved ? "Remove from" : "Save to"} favourites" aria-pressed="${isSaved}">${isSaved ? "♥" : "♡"}</button>
    </div>
    <div class="room-content">
      <div class="room-title-row"><div><h3><a href="room.html?id=${encodeURIComponent(room.id)}">${room.title}</a></h3><div class="room-location">${room.area} · ${room.type}</div></div><div class="price">${money(room.rent)}<small> / month</small></div></div>
      <div class="room-facts"><span>⌖ ${distanceText(room.distance)} to IAA</span><span>♧ ${room.facilities.length} facilities</span><span>${room.rooms === 2 ? "2 spaces" : "1 room"}</span></div>
      <div class="room-actions"><span class="tag">Sample data</span><a class="button button-small" href="room.html?id=${encodeURIComponent(room.id)}">View room</a></div>
    </div>
  </article>`;
}

function renderHome() {
  const selectOptions = areas.map((area) => `<option>${area}</option>`).join("");
  return `
  <section class="hero"><div class="container hero-grid">
    <div><p class="eyebrow">A better start to campus life</p><h1>Find your room <span>near campus.</span></h1>
      <p class="hero-copy">Compare student-friendly rooms around IAA Main Campus in Arusha by price, area and essentials. Spend less time searching and more time getting ready for the semester.</p>
      <form class="search-box" id="home-search">
        <label><span>Preferred area</span><select name="area"><option value="">All areas</option>${selectOptions}</select></label>
        <label><span>Monthly budget (TZS)</span><input name="maxPrice" type="number" min="0" step="10000" placeholder="e.g. 250,000"></label>
        <button class="button button-orange" type="submit">Search rooms <span aria-hidden="true">→</span></button>
      </form>
      <div class="trust-row"><span>Free for students</span><span>Compare before visiting</span><span>Mobile friendly</span></div>
    </div>
    <div class="hero-art" role="img" aria-label="Comfortable student room interior"><div class="hero-note"><strong>Room hunting, made easier</strong><span>Search · Compare · Contact</span></div></div>
  </div></section>
  <div class="stats-row"><div class="stat"><strong>Near IAA</strong><span>Room options in nearby areas</span></div><div class="stat"><strong>Clear costs</strong><span>Rent and deposits up front</span></div><div class="stat"><strong>Your shortlist</strong><span>Save favourites on your device</span></div></div>
  <section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">Explore options</p><h2>Featured rooms</h2><p>Example listings to demonstrate how ChumbaLink works.</p></div><a class="text-link" href="rooms.html">Browse all rooms →</a></div><div class="room-grid">${rooms.slice(0, 3).map(roomCard).join("")}</div></div></section>
  <section class="section soft-band"><div class="container"><div class="section-head"><div><p class="eyebrow">Simple by design</p><h2>Your next room in three steps</h2></div></div>
    <div class="how-grid"><article class="how-card"><span class="step-number">01</span><h3>Search nearby</h3><p>Choose an area and set a budget to narrow down options around IAA.</p></article><article class="how-card"><span class="step-number">02</span><h3>Compare clearly</h3><p>Check monthly rent, deposit, distance and the facilities that matter to you.</p></article><article class="how-card"><span class="step-number">03</span><h3>Contact directly</h3><p>Ask questions and arrange a viewing before making any payment.</p></article></div>
  </div></section>
  <section class="section"><div class="container cta-panel"><div><p class="eyebrow">Have a room to rent?</p><h2>Reach students looking near IAA.</h2><p>Share the details for review. Keep your contact details private unless you consent.</p></div><a class="button button-orange" href="list-room.html">Submit a room →</a></div></section>`;
}

function renderRooms() {
  return `<section class="page-hero"><div class="container"><p class="eyebrow">Room finder · Arusha</p><h1>Browse rooms near IAA Main Campus</h1><p>Filter by area, monthly rent and room type. Demo rooms are examples, not real vacancies. Distances are approximate map-reference estimates, not road routes or exact property measurements.</p></div></section>
  <section class="section"><div class="container browse-layout">
    <form class="filter-panel" id="room-filters"><h2>Refine your search</h2>
      <div class="field"><label for="filter-area">Area</label><select id="filter-area" name="area"><option value="">All areas</option>${areas.map((area) => `<option>${area}</option>`).join("")}</select></div>
      <div class="field"><label for="filter-price">Maximum monthly rent</label><input id="filter-price" name="maxPrice" type="number" min="0" step="10000" placeholder="Any price"></div>
      <div class="field"><label for="filter-type">Room type</label><select id="filter-type" name="type"><option value="">All types</option>${[...new Set(rooms.map((room) => room.type))].map((type) => `<option>${type}</option>`).join("")}</select></div>
      <div class="field"><label for="filter-sort">Sort by</label><select id="filter-sort" name="sort"><option value="recommended">Recommended</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="distance">Closest to IAA</option></select></div>
      <div class="filter-actions"><button class="button button-secondary button-small" type="reset">Reset filters</button></div>
    </form>
    <div><div class="results-top"><p id="result-count" aria-live="polite"></p><span class="tag">All listings: demo data</span></div><div class="room-grid-list" id="room-results"></div></div>
  </div></section>`;
}

function renderRoom() {
  const id = new URLSearchParams(location.search).get("id");
  const room = rooms.find((item) => item.id === id);
  if (!room) return `<section class="section"><div class="container empty-state"><h1>Room not found</h1><p>This room may have been removed or the link is incomplete.</p><a class="button" href="rooms.html">Browse rooms</a></div></section>`;
  const favorite = stored("chumbalink-favorites").includes(room.id);
  const mapUrl = room.map ? `https://www.openstreetmap.org/?mlat=${room.map[0]}&mlon=${room.map[1]}#map=16/${room.map[0]}/${room.map[1]}` : "";
  return `<section class="page-hero"><div class="container"><p class="eyebrow">Room details · Demonstration listing · Arusha</p><h1>${room.title}</h1><p>${room.area} · ${distanceText(room.distance)} from IAA · ${room.type}</p></div></section>
  <section class="section"><div class="container room-detail-grid">
    <div><img class="detail-image" src="${room.image}" alt="${room.alt}">
      <div class="content-card" style="margin-top:20px"><h2>About this room</h2><p>${room.description}</p><h3>Facilities</h3><ul class="amenity-list">${room.facilities.map((facility) => `<li>${facility}</li>`).join("")}</ul></div>
      <div class="notice" style="margin-top:18px"><strong>Safety first.</strong> Sample listing details are not independently verified. Visit in daylight, confirm the address and terms, and never send a deposit before seeing the room and verifying who you are paying.</div>
    </div>
    <aside class="detail-info"><span class="tag">Sample listing</span><span class="price-large">${money(room.rent)} <small>/ month</small></span><p class="room-location">${room.area} · ${distanceText(room.distance)} to IAA</p>
      <div class="detail-facts"><div class="fact-box"><span>Room type</span><strong>${room.type}</strong></div><div class="fact-box"><span>Deposit shown</span><strong>${money(room.deposit)}</strong></div><div class="fact-box"><span>Approx. distance</span><strong>${distanceText(room.distance)}</strong></div><div class="fact-box"><span>Listing status</span><strong>Example</strong></div></div>
      <button class="button button-secondary" type="button" data-favorite="${room.id}" aria-pressed="${favorite}">${favorite ? "♥ Saved to favourites" : "♡ Save this room"}</button>
      <div class="contact-actions">${mapUrl ? `<a class="text-link" href="${mapUrl}" target="_blank" rel="noopener noreferrer">View approximate area on OpenStreetMap ↗</a>` : `<span class="form-hint">Map point for Nanenane could not be verified; confirm the exact location with the landlord.</span>`}<a class="button button-orange" href="contact.html?room=${encodeURIComponent(room.id)}">Ask about this room</a><a class="text-link" href="contact.html?room=${encodeURIComponent(room.id)}&report=1">Report this listing</a><a class="text-link" href="calculator.html?rent=${room.rent}&deposit=${room.deposit}">Estimate move-in cost →</a></div>
    </aside>
  </div></section>`;
}

function renderCalculator() {
  const params = new URLSearchParams(location.search);
  return `<section class="page-hero"><div class="container"><p class="eyebrow">Plan your budget</p><h1>Move-in cost calculator</h1><p>Estimate the amount needed at move-in and split the rent fairly with housemates.</p></div></section>
  <section class="section"><div class="container calculator-layout">
    <form class="form-panel" id="calculator-form"><h2>Enter room costs</h2><p class="form-hint">The estimate uses the formula: rent × months paid + deposit + other fees.</p>
      <div class="form-grid">
        <div class="field"><label for="calc-rent">Monthly rent (TZS)</label><input id="calc-rent" name="rent" type="number" min="0" step="1000" value="${params.get("rent") || 200000}" required></div>
        <div class="field"><label for="calc-months">Months paid in advance</label><input id="calc-months" name="months" type="number" min="1" max="24" step="1" value="1" required></div>
        <div class="field"><label for="calc-deposit">Deposit (TZS)</label><input id="calc-deposit" name="deposit" type="number" min="0" step="1000" value="${params.get("deposit") || 100000}" required></div>
        <div class="field"><label for="calc-fees">Other one-time fees (TZS)</label><input id="calc-fees" name="fees" type="number" min="0" step="1000" value="0" required></div>
        <div class="field"><label for="calc-people">People sharing rent</label><input id="calc-people" name="people" type="number" min="1" max="20" step="1" value="1" required></div>
      </div><p class="form-hint">For an accurate agreement, confirm deposits, fees and utility costs directly with the landlord.</p>
    </form>
    <aside class="calc-result" aria-live="polite"><p class="eyebrow">Your estimate</p><h2>Move-in amount</h2><div class="calc-total"><span>Total upfront</span><strong id="calc-total">TZS 0</strong></div><div class="calc-breakdown"><div><span>Rent in advance</span><strong id="calc-advance">TZS 0</strong></div><div><span>Deposit + other fees</span><strong id="calc-extra">TZS 0</strong></div><div><span>Monthly rent per person</span><strong id="calc-share">TZS 0</strong></div></div></aside>
  </div></section>`;
}

function renderList() {
  return `<section class="page-hero"><div class="container"><p class="eyebrow">For landlords</p><h1>List a room near IAA</h1><p>Provide clear and accurate room details so students can decide whether to arrange a visit.</p></div></section>
  <section class="section"><div class="container contact-layout">
    <form class="form-panel" id="listing-form" novalidate><h2>Room submission</h2><p class="form-hint">Fields marked * are required. Your details are not published by this demo.</p>
      <div class="form-grid">
        <div class="field"><label for="landlord-name">Your full name *</label><input id="landlord-name" name="name" autocomplete="name" required minlength="2"></div>
        <div class="field"><label for="landlord-phone">Phone number *</label><input id="landlord-phone" name="phone" type="tel" autocomplete="tel" required pattern="[+0-9() -]{7,20}" title="Enter a phone number with 7 to 20 digits or phone characters."></div>
        <div class="field"><label for="landlord-email">Email address</label><input id="landlord-email" name="email" type="email" autocomplete="email"></div>
        <div class="field"><label for="listing-area">Area *</label><select id="listing-area" name="area" required><option value="">Choose area</option>${areas.map((area) => `<option>${area}</option>`).join("")}<option value="Other">Other / nearby</option></select></div>
        <div class="field"><label for="listing-type">Room type *</label><select id="listing-type" name="type" required><option value="">Choose type</option><option>Single</option><option>Studio</option><option>Shared</option><option>Twin</option><option>Self-contained</option></select></div>
        <div class="field"><label for="listing-distance">Distance to IAA (km) *</label><input id="listing-distance" name="distance" type="number" min="0" max="100" step="0.1" required></div>
        <div class="field"><label for="listing-rent">Monthly rent (TZS) *</label><input id="listing-rent" name="rent" type="number" min="1" step="1000" required></div>
        <div class="field"><label for="listing-deposit">Deposit (TZS) *</label><input id="listing-deposit" name="deposit" type="number" min="0" step="1000" required></div>
        <div class="field span-2"><label for="listing-facilities">Facilities and important details *</label><textarea id="listing-facilities" name="description" required minlength="20" maxlength="700" placeholder="Describe facilities, utilities, access and any important terms."></textarea></div>
        <div class="field span-2"><label class="checkbox-row"><input type="checkbox" name="consent" required><span>I confirm these details are accurate and agree that the ChumbaLink project administrator may review this submission. My contact details will not be publicly displayed by this demo.</span></label></div>
        <div class="field span-2"><button class="button button-orange" type="submit">Submit room for review</button><p class="form-status" id="listing-status" role="status" aria-live="polite"></p></div>
      </div>
    </form>
    <aside class="info-panel"><p class="eyebrow">Before you submit</p><h2>Help students choose with confidence</h2><ul><li>Use an accurate monthly rent and deposit.</li><li>Explain what is included and shared.</li><li>Do not post someone else's phone number or photos without permission.</li><li>Update the listing when the room is no longer available.</li></ul><div class="notice"><strong>Prototype form:</strong> this version validates and saves the submission in this browser only. It does not send anything to an administrator or publish a listing.</div></aside>
  </div></section>`;
}

function renderAbout() {
  return `<section class="page-hero"><div class="container"><p class="eyebrow">Our purpose</p><h1>Finding a room shouldn't be a full-time job.</h1><p>ChumbaLink is a student accommodation finder concept designed for students looking for off-campus rooms near IAA.</p></div></section>
  <section class="section"><div class="container">
    <div class="content-grid">
      <article class="content-card"><p class="eyebrow">The problem</p><h2>Room information is scattered</h2><p>Students may walk from street to street, rely on word of mouth or pay an agent before they know a room's price, distance or condition. Landlords also need a straightforward way to reach students.</p></article>
      <article class="content-card"><p class="eyebrow">The solution</p><h2>Compare before you visit</h2><p>ChumbaLink brings room details into one searchable place. Students can compare rent, area, distance and facilities, estimate move-in costs, save favourites and make an enquiry.</p></article>
      <article class="content-card"><p class="eyebrow">General objective</p><h2>Make the search simpler</h2><p>Design and develop a responsive website that helps IAA students find suitable off-campus accommodation and helps landlords advertise available rooms.</p></article>
      <article class="content-card"><p class="eyebrow">Specific objectives</p><h2>What this project demonstrates</h2><ul><li>Understand student and landlord accommodation needs.</li><li>Develop room search, cost estimation and validated forms.</li><li>Apply semantic HTML, responsive CSS and JavaScript interactions.</li><li>Test the experience across device sizes and keyboard navigation.</li></ul></article>
      <article class="content-card"><p class="eyebrow">Users</p><h2>Who ChumbaLink is for</h2><ul><li><strong>Students:</strong> search, compare, save and enquire about rooms.</li><li><strong>Landlords:</strong> send room details for review and reach students.</li><li><strong>Administrator:</strong> check submissions and maintain accurate listings.</li></ul></article>
      <article class="content-card"><p class="eyebrow">Student persona</p><h2>Meet Neema Joseph</h2><p>Neema, 20, is a first-year student. She wants a safe, affordable room close to campus before the semester starts. She needs clear prices, distance, photos, facilities and direct contact; she is new to the area, has a limited budget and worries about scams. She expects a fast, simple site that works on her phone.</p></article>
      <article class="content-card"><p class="eyebrow">SWOT</p><h2>Strengths &amp; weaknesses</h2><ul><li>Strength: focused student need; mobile-friendly and inexpensive to host.</li><li>Weakness: listings need manual updates; no live availability or payments.</li></ul></article>
      <article class="content-card"><p class="eyebrow">SWOT</p><h2>Opportunities &amp; threats</h2><ul><li>Opportunity: expand to other colleges and partner with student groups.</li><li>Threat: false or outdated listings; competition from agents and social media.</li></ul></article>
      <article class="content-card"><p class="eyebrow">Business model canvas</p><h2>How value is delivered</h2><ul><li><strong>Customers:</strong> IAA-area students and landlords. <strong>Value:</strong> compare rooms before visiting; direct student reach.</li><li><strong>Channels:</strong> website, student groups, campus boards and social media. <strong>Relationships:</strong> self-service search and support.</li><li><strong>Revenue:</strong> free for students; proposed featured listing and local ad fees. <strong>Resources:</strong> site, data, developer and hosting.</li><li><strong>Activities:</strong> collect, verify and promote listings. <strong>Partners:</strong> landlords, student organisations, hosting provider and local businesses.</li><li><strong>Costs:</strong> domain, internet, hosting, field visits and promotion.</li></ul></article>
      <article class="content-card"><p class="eyebrow">Requirements &amp; stakeholders</p><h2>Built around real needs</h2><p>Students need affordable and accurate information; landlords want to fill vacancies; the administrator needs a maintainable service; student organisations care about safety.</p><ul><li>Search/filter listings and view details/contact options.</li><li>Calculate move-in cost and per-person rent.</li><li>Submit a listing, save favourites, and contact/report.</li><li>Responsive, usable, accessible, fast and privacy-aware.</li></ul></article>
    </div>
    <div class="content-card" style="margin-top:18px"><p class="eyebrow">Sitemap</p><h2>Pages in this website</h2><ul class="sitemap"><li><a href="index.html">Home</a></li><li><a href="rooms.html">Rooms</a></li><li><a href="room.html?id=njiro-studio">Room details</a></li><li><a href="calculator.html">Cost calculator</a></li><li><a href="list-room.html">List a room</a></li><li><a href="about.html">About</a></li><li><a href="contact.html">Contact</a></li></ul></div>
    <div class="content-card" style="margin-top:18px"><p class="eyebrow">Arusha location references</p><h2>Areas around the main campus</h2><p>The search includes Njiro, Lemara, Engutoto, Sakina, Mianzini and Nanenane as requested, plus map-labelled nearby locations: Corridor / Themi, Themi Mashariki and Lemara Kati. Area points were cross-checked against <a href="https://www.openstreetmap.org/" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> (© OpenStreetMap contributors, ODbL). Distances shown for sample rooms are rough straight-line estimates from representative area points; confirm the exact property and travel route. Nanenane is included from your local area list, but a matching map point could not be verified.</p></div>
    <div class="content-card" style="margin-top:18px"><p class="eyebrow">Project scope</p><h2>Prototype requirements</h2><p>Functional: display listings with rent/location/distance/facilities; search by area, price and type; show room details and contact options; calculate move-in cost and shared rent; validate room and contact forms; save favourites on-device. Non-functional: responsive layout, readable contrast and labels, keyboard access, quick loading, input validation, and consent before sharing landlord contacts.</p><p><strong>Value delivery:</strong> organised room information lets a student narrow the options, compare costs and contact a landlord before spending time and transport money on viewings. Administrator verification is part of the planned operating model; this static prototype does not perform verification.</p></div>
  </div></section>
  <section class="section soft-band"><div class="container"><div class="content-card"><p class="eyebrow">References</p><ul><li><a href="https://developer.mozilla.org/en-US/docs/Learn_web_development">MDN Web Docs: Learn web development</a>.</li><li>Osterwalder, A., &amp; Pigneur, Y. (2010). <em>Business Model Generation</em>. Wiley.</li><li><a href="https://www.w3.org/TR/WCAG22/">W3C: Web Content Accessibility Guidelines (WCAG) 2.2</a>.</li></ul></div></div></section>`;
}

function renderContact() {
  const params = new URLSearchParams(location.search);
  const selectedRoom = rooms.find((room) => room.id === params.get("room"));
  const report = params.get("report") === "1";
  return `<section class="page-hero"><div class="container"><p class="eyebrow">We're here to help</p><h1>Contact or report a room</h1><p>Ask a question about a listing or tell us if its details seem inaccurate or unsafe.</p></div></section>
  <section class="section"><div class="container contact-layout">
    <form class="form-panel" id="contact-form" novalidate><h2>${report ? "Report this listing" : "Send an enquiry"}</h2><p class="form-hint">This custom form is part of the website; it does not use a third-party form service.</p>
      <div class="field"><label for="contact-name">Your name *</label><input id="contact-name" name="name" autocomplete="name" required minlength="2"></div>
      <div class="field"><label for="contact-email">Email address *</label><input id="contact-email" name="email" type="email" autocomplete="email" required></div>
      <div class="field"><label for="contact-subject">Reason *</label><select id="contact-subject" name="subject" required><option value="">Choose one</option><option ${report ? "selected" : ""}>Report a listing</option><option>Ask about a room</option><option>General question</option></select></div>
      <div class="field"><label for="contact-room">Room reference</label><input id="contact-room" name="room" value="${selectedRoom ? selectedRoom.title : ""}" placeholder="Optional room name or link"></div>
      <div class="field"><label for="contact-message">Message *</label><textarea id="contact-message" name="message" minlength="10" maxlength="1000" required placeholder="Include enough detail for us to understand your question or concern."></textarea></div>
      <label class="checkbox-row"><input type="checkbox" name="consent" required><span>I understand this demonstration saves my message only in this browser and does not transmit it to the project administrator.</span></label>
      <div class="field" style="margin-top:17px"><button class="button button-orange" type="submit">Save message</button><p class="form-status" id="contact-status" role="status" aria-live="polite"></p></div>
    </form>
    <aside class="info-panel"><p class="eyebrow">Safety while room hunting</p><h2 id="safety">Take a few precautions</h2><ul><li>Visit the property in daylight and, if possible, with someone you trust.</li><li>Confirm the exact address, rent, deposit, utilities and written terms.</li><li>Meet the landlord and verify they are authorised to rent the room.</li><li>Do not pay before viewing and confirming the agreement.</li><li>Tell someone where you are going for a viewing.</li></ul><div class="notice"><strong>Prototype notice:</strong> messages are saved to local browser storage for demonstration. They are not delivered to an administrator. No account, payment or third-party form service is used.</div></aside>
  </div></section>`;
}

function render() {
  const renderers = { home: renderHome, rooms: renderRooms, room: renderRoom, calculator: renderCalculator, list: renderList, about: renderAbout, contact: renderContact };
  document.querySelector("#main").innerHTML = (renderers[page] || renderHome)();
  header();
  footer();
  bindPage();
}

function showToast(message) {
  const toast = document.querySelector(".toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove("visible"), 3000);
}

function setRoomResults(list) {
  const results = document.querySelector("#room-results");
  const count = document.querySelector("#result-count");
  if (!results || !count) return;
  count.textContent = `${list.length} ${list.length === 1 ? "room" : "rooms"} shown`;
  results.innerHTML = list.length
    ? list.map(roomCard).join("")
    : `<div class="empty-state"><h2>No rooms match those filters</h2><p>Try raising your budget or selecting a different area.</p></div>`;
}

function applyRoomFilters() {
  const form = document.querySelector("#room-filters");
  if (!form) return;
  const data = new FormData(form);
  const area = safeText(data.get("area"));
  const type = safeText(data.get("type"));
  const maxPriceValue = safeText(data.get("maxPrice"));
  const maxPrice = maxPriceValue ? Number(maxPriceValue) : Infinity;
  const sort = safeText(data.get("sort"));
  let matches = rooms.filter((room) => (!area || room.area === area) && (!type || room.type === type) && room.rent <= maxPrice);
  if (sort === "low") matches.sort((a, b) => a.rent - b.rent);
  if (sort === "high") matches.sort((a, b) => b.rent - a.rent);
  if (sort === "distance") matches.sort((a, b) => (a.distance ?? Infinity) - (b.distance ?? Infinity));
  setRoomResults(matches);
}

function saveSubmission(key, form, statusId, message) {
  const status = document.getElementById(statusId);
  if (!form.reportValidity()) {
    if (status) { status.textContent = "Please correct the highlighted fields."; status.classList.add("error"); }
    return;
  }
  const payload = Object.fromEntries(new FormData(form).entries());
  payload.createdAt = new Date().toISOString();
  const submissions = stored(key);
  submissions.push(payload);
  try {
    localStorage.setItem(key, JSON.stringify(submissions));
  } catch {
    if (status) { status.textContent = "Could not save this in your browser. Check available storage and try again."; status.classList.add("error"); }
    return;
  }
  form.reset();
  if (status) { status.textContent = message; status.classList.remove("error"); }
  showToast(message);
}

function updateCalculator() {
  const form = document.querySelector("#calculator-form");
  if (!form) return;
  const data = new FormData(form);
  const rent = Math.max(0, Number(data.get("rent")) || 0);
  const months = Math.max(1, Number(data.get("months")) || 1);
  const deposit = Math.max(0, Number(data.get("deposit")) || 0);
  const fees = Math.max(0, Number(data.get("fees")) || 0);
  const people = Math.max(1, Number(data.get("people")) || 1);
  document.querySelector("#calc-advance").textContent = money(rent * months);
  document.querySelector("#calc-extra").textContent = money(deposit + fees);
  document.querySelector("#calc-total").textContent = money(rent * months + deposit + fees);
  document.querySelector("#calc-share").textContent = money(rent / people);
}

function bindPage() {
  if (page === "home") {
    document.querySelector("#home-search").addEventListener("submit", (event) => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const query = new URLSearchParams();
      if (form.get("area")) query.set("area", form.get("area"));
      if (form.get("maxPrice")) query.set("maxPrice", form.get("maxPrice"));
      location.href = `rooms.html${query.size ? `?${query}` : ""}`;
    });
  }
  if (page === "rooms") {
    const form = document.querySelector("#room-filters");
    const params = new URLSearchParams(location.search);
    if (params.get("area")) form.elements.area.value = params.get("area");
    if (params.get("maxPrice")) form.elements.maxPrice.value = params.get("maxPrice");
    form.addEventListener("input", applyRoomFilters);
    form.addEventListener("change", applyRoomFilters);
    form.addEventListener("reset", () => setTimeout(applyRoomFilters));
    applyRoomFilters();
  }
  if (page === "calculator") {
    document.querySelector("#calculator-form").addEventListener("input", updateCalculator);
    updateCalculator();
  }
  const listingForm = document.querySelector("#listing-form");
  if (listingForm) listingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    saveSubmission("chumbalink-pending-listings", event.currentTarget, "listing-status", "Saved on this device for demonstration; not sent to an administrator.");
  });
  const contactForm = document.querySelector("#contact-form");
  if (contactForm) contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    saveSubmission("chumbalink-messages", event.currentTarget, "contact-status", "Message saved in this browser only; it was not sent.");
  });
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-favorite]");
    if (!button) return;
    const id = button.dataset.favorite;
    const favorites = stored("chumbalink-favorites");
    const next = favorites.includes(id) ? favorites.filter((item) => item !== id) : [...favorites, id];
    try {
      localStorage.setItem("chumbalink-favorites", JSON.stringify(next));
    } catch {
      showToast("Could not save favourites in this browser.");
      return;
    }
    const saved = next.includes(id);
    button.setAttribute("aria-pressed", String(saved));
    button.textContent = button.closest(".detail-info") ? (saved ? "♥ Saved to favourites" : "♡ Save this room") : (saved ? "♥" : "♡");
    button.setAttribute("aria-label", `${saved ? "Remove from" : "Save to"} favourites`);
    showToast(saved ? "Room saved to your favourites on this device." : "Room removed from your favourites.");
  });
}

render();
