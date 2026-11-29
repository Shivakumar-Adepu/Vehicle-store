const CFG = {
  key: "tl_v1",
  opt: "Fitment Spec",
  free: 1999,
  fee: 149,
  eta: "Insured bay dispatch in 24h · 2 to 4 day delivery · 1-year warranty"
};

const P = [
  {
    id: 1,
    sku: "TL-BRK-340",
    t: "Slotted & Drilled Brake Rotor Kit",
    c: "Brakes & Wheels",
    b: "BremboTech",
    p: 8499,
    m: 11999,
    i: "1747330038945-fb39f6e4b73c",
    fit: "5×112 / 5×114.3 · High-carbon iron",
    v: ["Sedan & Hatchback", "SUV & 4x4", "Performance Coupe"],
    r: 4.8,
    n: 2140,
    o: [["320mm Front Pair", 0], ["355mm Big Brake Pair", 4500]],
    g: "Track Spec",
    sp: { Material: "High-Carbon Cast Iron", Cooling: "Directional Vented", Fitment: "5×112 / 5×114.3", Warranty: "1 Year / 20,000 km" },
    d: "CNC-slotted and cross-drilled performance rotors engineered for fade-free thermal dissipation under heavy street and track braking."
  },
  {
    id: 2,
    sku: "TL-WHL-18D",
    t: "Forged Diamond-Cut Alloy Wheel",
    c: "Brakes & Wheels",
    b: "VossenForge",
    p: 16999,
    m: 21499,
    i: "1777457550589-380ca21207e4",
    fit: "5×112 · ET38 · Flow-formed 6061-T6",
    v: ["Sedan & Hatchback", "SUV & 4x4", "Performance Coupe"],
    r: 4.9,
    n: 1680,
    o: [["18 × 8.5J (Single)", 0], ["19 × 9.0J (Single)", 4000]],
    g: "Bestseller",
    sp: { Alloy: "6061-T6 Flow-Formed", Offset: "ET38 Hub-Centric", Weight: "8.9 kg per wheel", Load: "730 kg JWL/VIA" },
    d: "Lightweight split-spoke diamond-cut wheel delivering reduced unsprung mass, sharper turn-in, and cleared big-brake caliper geometry."
  },
  {
    id: 3,
    sku: "TL-WHL-17M",
    t: "Multi-Spoke Motorsport Alloy Rim",
    c: "Brakes & Wheels",
    b: "VossenForge",
    p: 13499,
    m: 17999,
    i: "1752502962942-c8327194d1e6",
    fit: "4×100 / 5×100 · Stepped lip barrel",
    v: ["Sedan & Hatchback", "Performance Coupe"],
    r: 4.7,
    n: 940,
    o: [["Silver Machined 17\"", 0], ["Bronze Satin 18\"", 3200]],
    sp: { Construction: "2-Piece Look Forged Lip", PCD: "4×100 / 5×100", Finish: "CNC Clear-Coat", CenterCap: "Included Billet" },
    d: "Classic mesh motorsport rim crafted with a deep polished lip and reinforced inner barrel to handle rough urban tarmac."
  },
  {
    id: 4,
    sku: "TL-SUS-CL4",
    t: "Monotube Adjustable Coilover Kit",
    c: "Suspension",
    b: "BilsteinPro",
    p: 28999,
    m: 36999,
    i: "1760836395716-7dd00b71311a",
    fit: "32-Click Damping · Full 4-corner set",
    v: ["Sedan & Hatchback", "Performance Coupe"],
    r: 4.8,
    n: 812,
    o: [["Street Comfort Spec", 0], ["Track Stiff Spec", 6000]],
    g: "Top Rated",
    sp: { Damping: "32-Level Rebound", Springs: "SAE 9254 Cold-Wound", Drop: "20mm – 65mm", Kit: "4 Struts + Spanners" },
    d: "Height- and damping-adjustable monotube coilovers tuned for flat cornering, controlled rebound, and compliant daily ride quality."
  },
  {
    id: 5,
    sku: "TL-SUS-CV2",
    t: "Heavy-Duty CV Axle & Control Arm",
    c: "Suspension",
    b: "BilsteinPro",
    p: 6899,
    m: 9499,
    i: "1769218402167-b0ef15eaf7cc",
    fit: "OEM Direct Bolt-On · Front assembly",
    v: ["Sedan & Hatchback", "SUV & 4x4"],
    r: 4.6,
    n: 1420,
    o: [["Left + Right Pair", 0], ["Full Front Rebuild Kit", 3500]],
    sp: { Shaft: "4340 Chromoly Steel", Boot: "Neoprene High-Temp", BallJoint: "Pre-Greased Sealed", Install: "Direct OEM Bolt-On" },
    d: "Reinforced CV axle shaft and forged lower control arm assembly engineered to eliminate clunks, torque steer, and boot tearing."
  },
  {
    id: 6,
    sku: "TL-ENG-MAN",
    t: "Billet Intake Manifold & Coil Kit",
    c: "Engine & Exhaust",
    b: "ApexTune",
    p: 22499,
    m: 28999,
    i: "1747000720350-0a884798d6ef",
    fit: "CNC Aluminum Plenum · Direct ignition",
    v: ["Performance Coupe", "Sedan & Hatchback"],
    r: 4.9,
    n: 635,
    o: [["4-Cyl Stage 1", 0], ["6-Cyl Stage 2", 7500]],
    g: "Deal of the Day",
    sp: { Plenum: "CNC Billet Aluminum", Ignition: "High-Output Coils", Airflow: "+24% Volumetric Flow", Finish: "Anodized Gold/Black" },
    d: "High-flow billet intake manifold paired with high-energy ignition coils for crisp throttle response and sustained top-end power."
  },
  {
    id: 7,
    sku: "TL-ENG-SPK",
    t: "Laser Iridium Performance Spark Plugs",
    c: "Engine & Exhaust",
    b: "BoschPro",
    p: 1899,
    m: 2699,
    i: "1782885044133-27c4df887d96",
    fit: "14mm Thread · Pre-gapped 0.8mm",
    v: ["Sedan & Hatchback", "SUV & 4x4", "Performance Coupe", "Universal & Garage"],
    r: 4.8,
    n: 5340,
    o: [["Pack of 4", 0], ["Pack of 6", 1100]],
    g: "OEM Grade",
    sp: { Electrode: "0.6mm Laser Iridium", Thread: "M14 × 1.25 · 19mm", Gap: "0.8mm Factory Set", Interval: "80,000 km Rated" },
    d: "Fine-wire iridium center electrodes deliver cleaner cold starts, faster combustion, and improved fuel economy under high boost."
  },
  {
    id: 8,
    sku: "TL-EXH-CF2",
    t: "Carbon-Fiber Dual Exhaust Tips",
    c: "Engine & Exhaust",
    b: "AkraFlow",
    p: 5499,
    m: 7999,
    i: "1675574697371-93409a25257c",
    fit: "63mm Inlet · 304 Stainless core",
    v: ["Sedan & Hatchback", "SUV & 4x4", "Performance Coupe"],
    r: 4.7,
    n: 1890,
    o: [["Gloss Carbon 89mm", 0], ["Matte Carbon 101mm", 1400]],
    g: "New Arrival",
    sp: { Shell: "3K Dry Carbon Fiber", Core: "304 Stainless Steel", Inlet: "63mm Clamp-On", Package: "Left & Right Pair" },
    d: "UV-cured twill carbon outer sleeves over corrosion-proof 304 stainless inner cones for a sharp motorsport rear profile."
  },
  {
    id: 9,
    sku: "TL-LGT-MTX",
    t: "Matrix LED Projector Headlight Set",
    c: "Lighting & Interior",
    b: "OsramLab",
    p: 14999,
    m: 19999,
    i: "1659671028481-c271e9e15443",
    fit: "6000K Pure White · Canbus Plug & Play",
    v: ["Sedan & Hatchback", "SUV & 4x4", "Performance Coupe"],
    r: 4.8,
    n: 1290,
    o: [["Left + Right Pair", 0], ["Adaptive DRL Pro Pair", 5500]],
    sp: { Output: "6000K · 9,600 Lumens", Sealing: "IP67 Weatherproof", Wiring: "Error-Free Canbus", Approval: "ECE Beam Cutoff" },
    d: "Triple-lens LED projector housing with razor-sharp cutoff lines and daytime running light blades for confident night driving."
  },
  {
    id: 10,
    sku: "TL-LGT-SEQ",
    t: "Sequential LED Taillight Assembly",
    c: "Lighting & Interior",
    b: "OsramLab",
    p: 11499,
    m: 14999,
    i: "1503376780353-7e6692767b70",
    fit: "Smoked Lens · Dynamic Turn Signal",
    v: ["Sedan & Hatchback", "Performance Coupe"],
    r: 4.6,
    n: 870,
    o: [["Smoked Red", 0], ["Clear Dark Tint", 1200]],
    sp: { Animation: "Startup Welcome Sweep", Lens: "UV Polycarbonate", Fitment: "Factory Harness Plug", Rating: "IP67 Sealed" },
    d: "Full-width light-bar tail lamp unit with sweeping sequential amber indicators and zero dashboard bulb warnings."
  },
  {
    id: 11,
    sku: "TL-INT-STR",
    t: "GT Perforated Leather Steering Wheel",
    c: "Lighting & Interior",
    b: "MomoCraft",
    p: 12499,
    m: 16499,
    i: "1673176313979-5ceef0158adc",
    fit: "350mm Flat-Bottom · Paddle Ready",
    v: ["Sedan & Hatchback", "Performance Coupe", "SUV & 4x4"],
    r: 4.9,
    n: 745,
    o: [["Nappa Leather", 0], ["Alcantara + Red Stitch", 2800]],
    sp: { Diameter: "350mm Contoured Grip", Frame: "Forged Alloy Core", Stitching: "Hand-Crossed Waxed", Airbag: "OEM Core Compatible" },
    d: "Ergonomic flat-bottom cockpit steering wheel wrapped in breathable perforated hide with precision thumb bolsters."
  },
  {
    id: 12,
    sku: "TL-TLS-18P",
    t: "Chrome-Vanadium 18-Pc Spanner Set",
    c: "Garage Tools",
    b: "BoschPro",
    p: 2499,
    m: 3699,
    i: "1613206485381-b028e578e791",
    fit: "Metric 8mm – 24mm · Forged Cr-V",
    v: ["Universal & Garage", "Sedan & Hatchback", "SUV & 4x4", "Performance Coupe"],
    r: 4.8,
    n: 4120,
    o: [["Standard Roll Pouch", 0], ["Ratcheting Pro Case", 1500]],
    sp: { Steel: "Drop-Forged Cr-V", Sizes: "8mm to 24mm Metric", Finish: "Satin Anti-Slip Matte", Standard: "DIN 3113 Certified" },
    d: "Workshop-grade combination wrench kit engineered for high-torque suspension, brake caliper, and engine bay fasteners."
  }
];

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = n => "₹" + Math.round(n).toLocaleString("en-IN");
const IMG = (id, w = 700) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const FB = () => `https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=700&q=80`;

document.addEventListener("error", e => {
  const t = e.target;
  if (!t || t.tagName !== "IMG") return;
  if (!t.dataset.tried) {
    t.dataset.tried = 1;
    t.src = t.dataset.fb || FB();
  } else {
    t.style.visibility = "hidden";
  }
}, true);

const toast = m => {
  const t = $("toast");
  if (!t) return;
  t.textContent = m;
  t.classList.add("on");
  clearTimeout(toast.k);
  toast.k = setTimeout(() => t.classList.remove("on"), 2500);
};

const ld = (k, f) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? f;
  } catch (e) {
    return f;
  }
};
const sv = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch (e) {}
};

let cart = ld(CFG.key + "_c", []);
let wish = ld(CFG.key + "_w", []);
let cat = "All";
let veh = "All";
let onlyW = false;

const page = document.body.dataset.page || "home";
const byId = id => P.find(p => p.id == id);
const unit = (p, o) => p.p + ((p.o || []).find(x => x[0] == o) || [0, 0])[1];
const ph = (p, w) => `<img src="${IMG(p.i, w)}" data-fb="${FB()}" alt="${esc(p.t)}" loading="lazy" width="${w}" height="${w}">`;

const totals = () => {
  const sub = cart.reduce((s, x) => {
    const p = byId(x.id);
    return p ? s + unit(p, x.o) * x.q : s;
  }, 0);
  const fee = !sub || sub >= CFG.free ? 0 : CFG.fee;
  return { sub, fee, tot: sub + fee };
};

function renderCard(p, idx) {
  const a = document.createElement("article");
  const w = wish.includes(p.id);
  const off = p.m > p.p ? Math.round((1 - p.p / p.m) * 100) : 0;
  a.className = "c";
  a.style.animationDelay = `${Math.min(idx * 45, 360)}ms`;
  a.innerHTML = `
    <div class="ph" data-open>
      ${ph(p, 720)}
      ${p.g ? `<span class="bd">${p.g}</span>` : ""}
      <button class="hr${w ? " on" : ""}" aria-label="${w ? "Remove from" : "Save to"} garage">${w ? "♥" : "♡"}</button>
      <span class="qv">Specs &amp; Fitment</span>
    </div>
    <div class="i">
      <div class="meta-top">
        <small>${p.b}</small>
        <span class="sku">${p.sku}</span>
      </div>
      <h3 data-open>${p.t}</h3>
      <div class="spec-line">${p.fit}</div>
      <div class="rt">
        <span class="star" aria-hidden="true">★</span>
        <b>${p.r}</b>
        <span>(${p.n.toLocaleString("en-IN")})</span>
        <span class="stock-dot">In stock</span>
      </div>
      <div class="pr"><b>${fmt(p.p)}</b>${off ? `<s>${fmt(p.m)}</s><em>${off}% off</em>` : ""}</div>
      <div class="ac"></div>
    </div>`;
  a.querySelectorAll("[data-open]").forEach(e => { e.onclick = () => detail(p); });
  a.querySelector(".hr").onclick = e => { e.stopPropagation(); heart(p.id); };
  act(a.querySelector(".ac"), p);
  return a;
}

function act(el, p) {
  const ln = !p.o && cart.find(x => x.id == p.id);
  if (p.o) {
    el.innerHTML = `<button class="add alt">Select ${CFG.opt.toLowerCase()}</button>`;
    el.firstChild.onclick = () => detail(p);
  } else if (ln) {
    el.innerHTML = `<div class="st"><button aria-label="Decrease quantity">−</button><b>${ln.q}</b><button aria-label="Increase quantity">+</button></div>`;
    const b = el.querySelectorAll("button");
    b[0].onclick = () => chg(p.id, "", -1);
    b[1].onclick = () => chg(p.id, "", 1);
  } else {
    el.innerHTML = `<button class="add">Add to bag</button>`;
    el.firstChild.onclick = () => {
      add(p.id, "", 1);
      toast(`Added ${p.t} to bag`);
    };
  }
}

function heart(id) {
  wish = wish.includes(id) ? wish.filter(i => i != id) : [...wish, id];
  sv(CFG.key + "_w", wish);
  upd();
  if (page === "home") draw();
  if (page === "fitment") renderFitment();
  toast(wish.includes(id) ? "Saved to your garage" : "Removed from garage");
}

const store = () => {
  sv(CFG.key + "_c", cart);
  upd();
  if (page === "home") draw();
  if (page === "fitment") renderFitment();
};

function add(id, o, q) {
  const l = cart.find(x => x.id == id && x.o == o);
  l ? l.q += q : cart.push({ id, o, q });
  store();
}

function chg(id, o, d) {
  const l = cart.find(x => x.id == id && x.o == o);
  if (!l) return;
  l.q += d;
  if (l.q <= 0) cart = cart.filter(x => x !== l);
  store();
}

function upd() {
  const { sub, fee, tot } = totals();
  const w = $("lines");
  const totalCount = cart.reduce((s, x) => s + x.q, 0);
  if ($("cc")) $("cc").textContent = totalCount;
  if ($("dsub")) $("dsub").textContent = `${totalCount} ${totalCount === 1 ? "part" : "parts"}`;
  if ($("wc")) $("wc").textContent = wish.length;
  if (!w) return;

  w.innerHTML = cart.length ? "" : '<div class="empty"><p>Your parts bag is empty. Add components to build your order.</p></div>';
  cart.forEach(x => {
    const p = byId(x.id);
    if (!p) return;
    const e = document.createElement("div");
    e.className = "ln";
    e.innerHTML = `
      ${ph(p, 200)}
      <div>
        <b>${p.t}</b>
        <small>${p.sku}${x.o ? " · " + x.o : ""} · ${fmt(unit(p, x.o))}</small>
        <div class="st">
          <button aria-label="Decrease quantity">−</button>
          <b>${x.q}</b>
          <button aria-label="Increase quantity">+</button>
          <button class="rm" aria-label="Remove part">✕</button>
        </div>
      </div>
      <b>${fmt(unit(p, x.o) * x.q)}</b>`;
    const b = e.querySelectorAll("button");
    b[0].onclick = () => chg(x.id, x.o, -1);
    b[1].onclick = () => chg(x.id, x.o, 1);
    b[2].onclick = () => chg(x.id, x.o, -x.q);
    w.appendChild(e);
  });

  $("ship").innerHTML = sub
    ? (sub >= CFG.free
      ? "You have unlocked <b>complimentary insured shipping</b>."
      : `Add <b>${fmt(CFG.free - sub)}</b> more for complimentary insured shipping.`)
    : `Complimentary insured shipping over ${fmt(CFG.free)}.`;
  $("fp").style.width = Math.min(100, (sub / CFG.free) * 100) + "%";
  $("tot").innerHTML = `
    <div><span>Parts subtotal</span><span>${fmt(sub)}</span></div>
    <div><span>Insured courier</span><span>${sub ? (fee ? fmt(fee) : "Complimentary") : "—"}</span></div>
    <div class="t"><span>Total</span><span>${fmt(tot)}</span></div>`;
  $("co").disabled = !sub;
}

const closeAll = () => {
  ["drawer", "modal"].forEach(i => $(i) && $(i).classList.remove("on"));
  if ($("ov")) $("ov").classList.remove("on");
};

function openM(h, sm) {
  $("modal").className = "modal on" + (sm ? " sm" : "");
  $("modal").innerHTML = h;
  $("ov").classList.add("on");
}

function openGarageModal() {
  const saved = wish.map(byId).filter(Boolean);
  openM(`
    <div class="garage-head">
      <h3>Your Saved Garage</h3>
      <p>${saved.length ? `${saved.length} saved component${saved.length > 1 ? "s" : ""} ready for your build.` : "No saved parts yet. Tap the heart on any component across the store."}</p>
    </div>
    <div class="garage-list" id="glist">
      ${saved.length ? saved.map(p => `
        <div class="garage-item">
          ${ph(p, 160)}
          <div>
            <small>${p.b} · ${p.sku}</small>
            <b>${p.t}</b>
            <span>${fmt(p.p)}</span>
          </div>
          <div class="garage-actions">
            <button class="add" data-gview="${p.id}">Specs &amp; Add</button>
            <button class="x" data-grm="${p.id}" aria-label="Remove from garage">✕</button>
          </div>
        </div>
      `).join("") : `<div class="empty"><p>Browse the catalog or Fitment Guide to shortlist parts for your build.</p><a class="add" href="index.html#shop">Browse Catalog</a></div>`}
    </div>
    <button class="cl" id="cl" aria-label="Close garage">✕</button>
  `, 1);

  $("cl").onclick = closeAll;
  $("modal").querySelectorAll("[data-gview]").forEach(btn => {
    btn.onclick = () => {
      const p = byId(btn.dataset.gview);
      if (p) detail(p);
    };
  });
  $("modal").querySelectorAll("[data-grm]").forEach(btn => {
    btn.onclick = () => {
      heart(Number(btn.dataset.grm));
      openGarageModal();
    };
  });
}

function detail(p) {
  let o = p.o ? p.o[0][0] : "";
  let q = 1;
  const w = wish.includes(p.id);
  const specEntries = Object.entries(p.sp || {});

  openM(`
    <div class="md">
      <div class="gal">
        ${ph(p, 1000)}
        ${p.g ? `<span class="bd">${p.g}</span>` : ""}
      </div>
      <div class="dt">
        <div class="dt-head">
          <small>${p.b} · ${p.c}</small>
          <span class="sku">${p.sku}</span>
        </div>
        <h3>${p.t}</h3>
        <div class="rt">
          <span class="star" aria-hidden="true">★</span>
          <b>${p.r}</b>
          <span>(${p.n.toLocaleString("en-IN")} workshop reviews)</span>
          <span class="stock-dot">Ready to ship</span>
        </div>
        <div class="pr" id="mp"></div>
        ${p.o ? `<h4>Select ${CFG.opt}</h4><div class="ops">${p.o.map(x => `<button data-o="${esc(x[0])}">${esc(x[0])}${x[1] ? ` (+${fmt(x[1])})` : ""}</button>`).join("")}</div>` : ""}
        <p>${p.d}</p>
        <div class="spec-grid">
          ${specEntries.map(([k, v]) => `<div class="spec-box"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join("")}
        </div>
        <div class="ex">✓ Fits: ${p.v.join(" · ")} — ${CFG.eta}</div>
        <div class="buy">
          <div class="st">
            <button id="q1" aria-label="Decrease quantity">−</button>
            <b id="mq">1</b>
            <button id="q2" aria-label="Increase quantity">+</button>
          </div>
          <button class="add" id="ma">Add to parts bag</button>
          <button class="m-wish${w ? " on" : ""}" id="mw" aria-label="${w ? "Remove from" : "Save to"} garage">${w ? "♥" : "♡"}</button>
        </div>
      </div>
    </div>
    <button class="cl" id="cl" aria-label="Close modal">✕</button>
  `);

  const pr = () => {
    const u = unit(p, o);
    $("mp").innerHTML = `<b>${fmt(u)}</b>` + (p.m > p.p ? `<s>${fmt(p.m + u - p.p)}</s><em>${Math.round((1 - p.p / p.m) * 100)}% off</em>` : "");
  };
  pr();

  const bs = $("modal").querySelectorAll(".ops button");
  const sel = () => bs.forEach(b => b.classList.toggle("on", b.dataset.o == o));
  sel();
  bs.forEach(b => {
    b.onclick = () => {
      o = b.dataset.o;
      sel();
      pr();
    };
  });

  $("q1").onclick = () => { q = Math.max(1, q - 1); $("mq").textContent = q; };
  $("q2").onclick = () => { q = Math.min(10, q + 1); $("mq").textContent = q; };
  $("cl").onclick = closeAll;
  $("mw").onclick = () => {
    heart(p.id);
    const nowW = wish.includes(p.id);
    $("mw").classList.toggle("on", nowW);
    $("mw").textContent = nowW ? "♥" : "♡";
  };
  $("ma").onclick = () => {
    add(p.id, o, q);
    closeAll();
    toast(`Added ${q} × ${p.t} to bag`);
  };
}

function checkout() {
  $("drawer").classList.remove("on");
  const { tot } = totals();
  openM(`
    <div class="fm">
      <h3>Workshop Checkout</h3>
      <p class="fm-sub">Enter garage or home delivery details to dispatch your order.</p>
      <div class="r2">
        <label>Full name / Workshop<input class="fi" id="n" placeholder="Karthik Reddy" autocomplete="name"></label>
        <label>Mobile<input class="fi" id="ph" placeholder="9876543210" inputmode="numeric" maxlength="10" autocomplete="tel"></label>
      </div>
      <label>Vehicle make &amp; model (optional fitment check)<input class="fi" id="vm" placeholder="e.g. Honda Civic 2021 / Mahindra Thar"></label>
      <label>Delivery address<input class="fi" id="ad" placeholder="Bay / House no., street, landmark" autocomplete="street-address"></label>
      <label>PIN code<input class="fi" id="pn" placeholder="500033" inputmode="numeric" maxlength="6"></label>
      <label>Payment method</label>
      <div class="pay">
        <label><input type="radio" name="pm" value="UPI" checked>UPI</label>
        <label><input type="radio" name="pm" value="Card">Card</label>
        <label><input type="radio" name="pm" value="Cash on delivery">Cash</label>
      </div>
      <div class="err" id="er"></div>
      <button class="add big" id="po">Confirm dispatch · ${fmt(tot)}</button>
    </div>
    <button class="cl" id="cl" aria-label="Close modal">✕</button>
  `, 1);

  $("cl").onclick = closeAll;
  $("po").onclick = () => {
    const n = $("n").value.trim();
    const ph = $("ph").value.trim();
    const vm = $("vm").value.trim();
    const ad = $("ad").value.trim();
    const pn = $("pn").value.trim();
    if (n.length < 2 || !/^[6-9]\d{9}$/.test(ph) || ad.length < 6 || !/^\d{6}$/.test(pn)) {
      $("er").textContent = "Please enter your name, a valid 10-digit mobile, delivery address, and 6-digit PIN code.";
      return;
    }
    const pm = document.querySelector('input[name="pm"]:checked').value;
    const id = "TL-" + Date.now().toString().slice(-7);
    cart = [];
    store();
    openM(`
      <div class="done">
        <div class="tk">✓</div>
        <h3>Dispatch Confirmed</h3>
        <p>Thank you, ${esc(n)}. Order <b>${id}</b> is scheduled for bay dispatch${vm ? ` (fitment check: <b>${esc(vm)}</b>)` : ""}.</p>
        <p>${CFG.eta} · Payment: ${pm}.</p>
        <button class="add" id="dn">Back to catalog</button>
      </div>
    `, 1);
    $("dn").onclick = closeAll;
  };
}

/* Home Page Controller */
function syncClearUI() {
  if (!$("q")) return;
  const hasQ = $("q").value.trim().length > 0;
  if ($("qclr")) $("qclr").hidden = !hasQ;
  if ($("fit-reset")) {
    const dirty = hasQ || cat !== "All" || veh !== "All" || $("brand").value !== "All brands" || $("sort").value !== "f" || onlyW;
    $("fit-reset").hidden = !dirty;
  }
  if ($("fit-status")) {
    $("fit-status").textContent = veh === "All"
      ? "Showing parts across all vehicle platforms"
      : `Filtered for ${veh} compatibility`;
  }
}

function resetFilters() {
  cat = "All";
  veh = "All";
  onlyW = false;
  if ($("wb")) $("wb").classList.remove("on");
  $("q").value = "";
  $("veh").value = "All";
  $("brand").value = "All brands";
  $("sort").value = "f";
  [...$("chips").children].forEach(x => x.classList.toggle("on", x.dataset.cat === "All"));
  draw();
}

function draw() {
  const g = $("grid");
  if (!g) return;
  const q = $("q").value.trim().toLowerCase();
  const b = $("brand").value;
  const s = $("sort").value;

  syncClearUI();

  let l = P.filter(p =>
    (cat === "All" || p.c === cat) &&
    (veh === "All" || p.v.includes(veh)) &&
    (b === "All brands" || p.b === b) &&
    (!onlyW || wish.includes(p.id)) &&
    (p.t + " " + p.b + " " + p.c + " " + p.sku + " " + p.fit).toLowerCase().includes(q)
  );

  if (s === "lo") l.sort((a, c) => a.p - c.p);
  if (s === "hi") l.sort((a, c) => c.p - a.p);
  if (s === "rt") l.sort((a, c) => c.r - a.r);

  $("rcount").textContent = `${l.length} ${l.length === 1 ? "part" : "parts"}`;

  if (!l.length) {
    g.innerHTML = `<div class="empty"><p>${onlyW ? "Your saved garage list is empty. Tap the heart on any part to save it for your build." : "No vehicle parts match your current filter selection."}</p><button class="add" id="reset-btn">Show all parts</button></div>`;
    $("reset-btn").onclick = resetFilters;
    return;
  }

  g.innerHTML = "";
  l.forEach((p, idx) => g.appendChild(renderCard(p, idx)));
}

function initHome() {
  const params = new URLSearchParams(location.search);
  const qParam = params.get("q");
  const catParam = params.get("cat");
  if (qParam) $("q").value = qParam;

  const cats = ["All", ...new Set(P.map(p => p.c))];
  if (catParam && cats.includes(catParam)) cat = catParam;

  const selectCat = c => {
    cat = c;
    [...$("chips").children].forEach(x => x.classList.toggle("on", x.dataset.cat === c));
    draw();
  };

  $("chips").innerHTML = "";
  cats.forEach(c => {
    const count = c === "All" ? P.length : P.filter(p => p.c === c).length;
    const b = document.createElement("button");
    b.dataset.cat = c;
    b.setAttribute("role", "tab");
    b.className = c === cat ? "on" : "";
    b.innerHTML = `${esc(c)} <span>${count}</span>`;
    b.onclick = () => selectCat(c);
    $("chips").appendChild(b);
  });

  document.querySelectorAll("[data-sys]").forEach(btn => {
    btn.onclick = () => {
      selectCat(btn.dataset.sys);
      $("shop").scrollIntoView();
    };
  });

  $("flinks").querySelectorAll("a[data-cat]").forEach(a => {
    a.onclick = e => {
      e.preventDefault();
      selectCat(a.dataset.cat);
      $("shop").scrollIntoView();
    };
  });

  $("veh").onchange = e => { veh = e.target.value; draw(); };
  $("fit-reset").onclick = resetFilters;
  $("brand").innerHTML = ["All brands", ...new Set(P.map(p => p.b))].map(b => `<option>${b}</option>`).join("");
  ["brand", "sort"].forEach(i => $(i).onchange = draw);
  $("q").oninput = draw;
  draw();
}

/* Fitment Page Controller */
const MODELS = [
  { name: "BMW 3 Series (F30 / G20)", type: "Sedan & Hatchback", pcd: "5×112 / 5×120", bore: "66.6mm", rotor: "355mm Big Brake", plug: "0.8mm Iridium", note: "Supports forged 18\"/19\" staggered offsets, coilovers, and Matrix LED retrofit." },
  { name: "Honda Civic (10th / 11th Gen)", type: "Sedan & Hatchback", pcd: "5×114.3", bore: "64.1mm", rotor: "320mm – 355mm", plug: "0.8mm Iridium", note: "Direct bolt-on for slotted brake rotors, carbon exhaust tips, and coilovers." },
  { name: "Volkswagen Polo GT / Virtus", type: "Sedan & Hatchback", pcd: "5×100", bore: "57.1mm", rotor: "320mm Front Pair", plug: "0.75mm – 0.8mm", note: "Matched for 17\"/18\" multi-spoke rims, CV axles, and flat-bottom steering wheel." },
  { name: "Mahindra Thar / Toyota Fortuner", type: "SUV & 4x4", pcd: "5×114.3 / 6×139.7", bore: "70.5mm / 106.1mm", rotor: "355mm Heavy Duty", plug: "0.8mm Iridium", note: "Heavy-duty CV axle assemblies, forged 18\" wheels, and high-lumen Matrix headlights." },
  { name: "Porsche 911 / Cayman (992 / 718)", type: "Performance Coupe", pcd: "5×130 / 5×112", bore: "71.6mm", rotor: "355mm Track Spec", plug: "0.8mm Laser Iridium", note: "Full track compatibility across billet intake, coilovers, and GT perforated steering." }
];

function renderFitment() {
  const m = MODELS[$("fit-model").selectedIndex] || MODELS[0];
  const c = $("fit-cat").value;
  $("fit-profile").innerHTML = `
    <div>
      <span class="hc-kicker">${esc(m.type)}</span>
      <h3>${esc(m.name)}</h3>
      <p>${esc(m.note)}</p>
    </div>
    <div class="fit-specs">
      <div class="fit-spec-tile"><span>Bolt Pattern</span><b>${esc(m.pcd)}</b></div>
      <div class="fit-spec-tile"><span>Center Bore</span><b>${esc(m.bore)}</b></div>
      <div class="fit-spec-tile"><span>Brake Clearance</span><b>${esc(m.rotor)}</b></div>
      <div class="fit-spec-tile"><span>Ignition Spec</span><b>${esc(m.plug)}</b></div>
    </div>`;

  const matches = P.filter(p => p.v.includes(m.type) && (c === "All" || p.c === c));
  $("fit-count").textContent = `${matches.length} compatible`;
  const fg = $("fit-grid");
  fg.innerHTML = "";
  matches.forEach((p, idx) => fg.appendChild(renderCard(p, idx)));
}

function initFitment() {
  $("fit-model").innerHTML = MODELS.map(m => `<option>${esc(m.name)}</option>`).join("");
  $("fit-model").onchange = renderFitment;
  $("fit-cat").onchange = renderFitment;
  renderFitment();
}

/* Workshop Page Controller */
const PACKAGES = [
  { tag: "Braking Bay", name: "Big-Brake Rotor & Fluid Flush", price: 2999, desc: "Complete hub cleaning, torque-spec rotor mount, brake pad bedding, and DOT 4 bleed.", items: ["Hub face runout micrometer check", "Caliper slide & torque calibration", "DOT 4 high-temp pressure bleed"] },
  { tag: "Chassis Bay", name: "4-Corner Coilover & Alignment", price: 5499, desc: "Full strut installation, ride-height leveling, damping setup, and 4-wheel laser alignment.", items: ["Ride-height & preload measurement", "32-click rebound street/track setup", "4-wheel laser camber & toe printout"] },
  { tag: "Powertrain Bay", name: "Billet Intake & Ignition Tune", price: 3499, desc: "Manifold gasket seal, iridium spark plug torque, and live OBD-II fuel-trim check.", items: ["OEM gasket & vacuum pressure test", "Torque-calibrated spark plug install", "OBD-II live diagnostic telemetry scan"] },
  { tag: "Optics & Cockpit", name: "Matrix LED & Steering Install", price: 2499, desc: "Error-free Canbus coding, optical beam aiming, and clock-spring steering alignment.", items: ["Wall-calibrated LED cutoff aiming", "Zero-fault Canbus module coding", "Airbag & paddle-shift function test"] }
];

function openBookingModal(pkg) {
  openM(`
    <div class="fm">
      <h3>Book Installation Bay</h3>
      <p class="fm-sub">${esc(pkg.name)} · Flat Bay Rate ${fmt(pkg.price)}</p>
      <div class="r2">
        <label>Your name<input class="fi" id="bn" placeholder="Karthik Reddy"></label>
        <label>Mobile<input class="fi" id="bph" placeholder="9876543210" inputmode="numeric" maxlength="10"></label>
      </div>
      <div class="r2">
        <label>Partner City Bay
          <select class="fi" id="bbay">
            <option>Hyderabad · Apex Motorsport Bay 01</option>
            <option>Bengaluru · Veloce Works Atelier</option>
            <option>Mumbai · Westcoast Auto Lab</option>
            <option>Delhi NCR · Tarmac Craft Performance</option>
          </select>
        </label>
        <label>Preferred Date<input class="fi" id="bdt" type="date"></label>
      </div>
      <label>Vehicle make &amp; model<input class="fi" id="bveh" placeholder="e.g. BMW M340i / Honda Civic"></label>
      <div class="err" id="ber"></div>
      <button class="add big" id="bsub">Confirm Bay Reservation · ${fmt(pkg.price)}</button>
    </div>
    <button class="cl" id="cl" aria-label="Close modal">✕</button>
  `, 1);
  $("cl").onclick = closeAll;
  $("bsub").onclick = () => {
    const n = $("bn").value.trim(), ph = $("bph").value.trim(), vehM = $("bveh").value.trim();
    if (n.length < 2 || !/^[6-9]\d{9}$/.test(ph) || vehM.length < 2) {
      $("ber").textContent = "Enter your name, a 10-digit mobile number, and vehicle model.";
      return;
    }
    const id = "BAY-" + Date.now().toString().slice(-6);
    openM(`
      <div class="done">
        <div class="tk">✓</div>
        <h3>Bay Reserved</h3>
        <p>Reservation <b>${id}</b> confirmed for <b>${esc(pkg.name)}</b>.</p>
        <p>${esc($("bbay").value)} · Vehicle: ${esc(vehM)}</p>
        <button class="add" id="bdn">Done</button>
      </div>
    `, 1);
    $("bdn").onclick = closeAll;
  };
}

function initWorkshop() {
  const g = $("pkg-grid");
  g.innerHTML = "";
  PACKAGES.forEach(pkg => {
    const el = document.createElement("article");
    el.className = "pkg-card";
    el.innerHTML = `
      <span class="pkg-tag">${esc(pkg.tag)}</span>
      <h3>${esc(pkg.name)}</h3>
      <p>${esc(pkg.desc)}</p>
      <ul class="pkg-list">${pkg.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
      <div class="pkg-foot"><b>${fmt(pkg.price)}</b><button class="add">Book bay</button></div>`;
    el.querySelector("button").onclick = () => openBookingModal(pkg);
    g.appendChild(el);
  });
}

/* Builds & Journal Page Controller */
const BUILDS = [
  {
    kicker: "Track & Street Coupe · Hyderabad",
    title: "Widebody Z & 86 Track Day Setup",
    img: "1789179615895-780ef503430b",
    desc: "Built for weekend track sessions with fade-free slotted rotors, 32-click monotube coilovers, and forged lightweight wheels.",
    parts: [1, 2, 4]
  },
  {
    kicker: "Grand Tourer · Mumbai",
    title: "Obsidian GT Lighting & Carbon Rear",
    img: "1617814076367-b759c7d7e738",
    desc: "Clean OEM-plus exterior refinement pairing 6000K Matrix LED projection with dry-carbon dual exhaust tips and sequential tail lamps.",
    parts: [8, 9, 10]
  },
  {
    kicker: "Driver's Cockpit · Bengaluru",
    title: "Analog Tactile Cabin & Ignition Overhaul",
    img: "1783673874160-45cd6bbc853b",
    desc: "Crisp steering feedback and sharper throttle response using our flat-bottom perforated wheel, billet intake plenum, and laser iridium plugs.",
    parts: [6, 7, 11]
  }
];

const JOURNAL = [
  {
    tag: "Braking Physics",
    title: "Slotted vs. Drilled Rotors: Which Should You Fit?",
    summary: "Understand thermal capacity, pad bite, and micro-crack resistance before choosing your next brake rotor pair.",
    body: [
      "CNC slots continuously wipe glazed brake pad resin and trapped gas away from the friction face, keeping pedal bite consistent across repeated high-speed stops.",
      "Cross-drilled chambers reduce rotating mass and improve wet-weather water evacuation. High-carbon cast iron blanks help resist heat-cycling stress for spirited street and track-day use."
    ]
  },
  {
    tag: "Wheel Geometry",
    title: "How Wheel Offset (ET) & Hub Bore Affect Handling",
    summary: "A 5mm change in offset shifts scrub radius and fender clearance. Here is how to measure safely.",
    body: [
      "Offset (ET) is the distance in millimeters from the wheel's mounting hub to its centerline. Lower ET pushes the wheel outward toward the fender lip for a wider track.",
      "Always match center bore to your vehicle hub or use precision aluminum hub-centric rings so lug bolts never bear radial vibration loads."
    ]
  },
  {
    tag: "Suspension Setup",
    title: "Monotube Coilovers: Setting Preload & Rebound Clicks",
    summary: "Dial in street compliance without sacrificing mid-corner stability on Indian highways and twisties.",
    body: [
      "Monotube dampers isolate pressurized nitrogen gas from damping oil via a floating piston, preventing aeration and fade on long rough stretches.",
      "Start at 12 clicks from full stiff for daily highway comfort, then firm up 4 to 6 clicks at your track bay."
    ]
  }
];

function initBuilds() {
  const bg = $("build-grid");
  bg.innerHTML = "";
  BUILDS.forEach(b => {
    const card = document.createElement("article");
    card.className = "build-card";
    card.innerHTML = `
      <div class="build-img"><img src="${IMG(b.img, 900)}" alt="${esc(b.title)}" loading="lazy"></div>
      <div class="build-body">
        <small>${esc(b.kicker)}</small>
        <h3>${esc(b.title)}</h3>
        <p>${esc(b.desc)}</p>
        <div class="build-parts">${b.parts.map(pid => {
          const p = byId(pid);
          return p ? `<button class="part-pill" data-pid="${p.id}">${esc(p.t)}</button>` : "";
        }).join("")}</div>
      </div>`;
    card.querySelectorAll("[data-pid]").forEach(btn => {
      btn.onclick = () => {
        const p = byId(btn.dataset.pid);
        if (p) detail(p);
      };
    });
    bg.appendChild(card);
  });

  const jg = $("journal-grid");
  jg.innerHTML = "";
  JOURNAL.forEach(j => {
    const card = document.createElement("article");
    card.className = "journal-card";
    card.innerHTML = `
      <span>${esc(j.tag)}</span>
      <h3>${esc(j.title)}</h3>
      <p>${esc(j.summary)}</p>
      <button class="add alt">Read technical note</button>`;
    card.querySelector("button").onclick = () => {
      openM(`
        <div class="art-body">
          <small>${esc(j.tag)}</small>
          <h3>${esc(j.title)}</h3>
          ${j.body.map(para => `<p>${esc(para)}</p>`).join("")}
          <a class="add big" href="index.html#shop" style="display:inline-block;width:auto;margin-top:8px">Browse related parts</a>
        </div>
        <button class="cl" id="cl" aria-label="Close guide">✕</button>
      `, 1);
      $("cl").onclick = closeAll;
    };
    jg.appendChild(card);
  });
}

/* About & Concierge Controller */
function initAbout() {
  const form = $("concierge-form");
  if (!form) return;
  form.onsubmit = e => {
    e.preventDefault();
    const n = $("cn").value.trim(), ct = $("ccontact").value.trim(), v = $("cveh").value.trim(), msg = $("cmsg").value.trim();
    if (n.length < 2 || ct.length < 4 || v.length < 3 || msg.length < 6) {
      $("cerr").textContent = "Please fill in your name, contact, vehicle model, and part details.";
      return;
    }
    $("cerr").textContent = "";
    const reqId = "REQ-" + Date.now().toString().slice(-6);
    form.reset();
    openM(`
      <div class="done">
        <div class="tk">✓</div>
        <h3>Concierge Request Logged</h3>
        <p>Thank you, ${esc(n)}. Ticket <b>${reqId}</b> for <b>${esc(v)}</b> is assigned to a fitment specialist.</p>
        <p>We will reach out via ${esc(ct)} with OEM part verification and pricing.</p>
        <button class="add" id="cdn">Close</button>
      </div>
    `, 1);
    $("cdn").onclick = closeAll;
  };
}

/* Shared Listeners */
if ($("cb")) $("cb").onclick = () => { $("drawer").classList.add("on"); $("ov").classList.add("on"); };
if ($("close")) $("close").onclick = closeAll;
if ($("ov")) $("ov").onclick = closeAll;
if ($("co")) $("co").onclick = checkout;
if ($("wb")) $("wb").onclick = openGarageModal;

if ($("mbtn") && $("mobnav")) {
  $("mbtn").onclick = () => {
    const open = $("mobnav").classList.toggle("on");
    $("mbtn").setAttribute("aria-expanded", String(open));
  };
}

if ($("q")) {
  if ($("qclr")) {
    $("qclr").onclick = () => {
      $("q").value = "";
      if (page === "home") draw();
      else $("qclr").hidden = true;
      $("q").focus();
    };
  }
  if (page !== "home") {
    $("q").oninput = () => { if ($("qclr")) $("qclr").hidden = !$("q").value.trim(); };
    $("q").addEventListener("keydown", e => {
      if (e.key === "Enter" && $("q").value.trim()) {
        location.href = `index.html?q=${encodeURIComponent($("q").value.trim())}#shop`;
      }
    });
  }
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeAll();
});

upd();
if (page === "home") initHome();
if (page === "fitment") initFitment();
if (page === "workshop") initWorkshop();
if (page === "builds") initBuilds();
if (page === "about") initAbout();
