/* ═══════════════════════════════════════════
   ROAM — Smart Travel Guide
   js/app.js  — Application Logic
   Author: Yash Salvi
═══════════════════════════════════════════ */

/* ── App State ─────────────────────────────── */
const state = {
  month:  null,
  dest:   '',
  types:  [],
  styles: [],
  budget: 5000,
  smart:  true
};

let sliders       = {};   // tracks current slide index per destination
let autoSlideTimer = null; // reference to setInterval for auto-sliding

/* ══════════════════════════════════════════
   PAGE NAVIGATION
══════════════════════════════════════════ */

/**
 * Navigate to a named page: 'landing' | 'planner' | 'results'
 */
function goTo(page) {
  // Hide all pages, show target
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  window.scrollTo(0, 0);

  // Update nav step indicators
  const steps = ['landing', 'planner', 'results'];
  const idx   = steps.indexOf(page);
  ['nstep-1', 'nstep-2', 'nstep-3'].forEach((id, i) => {
    const el = document.getElementById(id);
    el.classList.remove('active', 'done');
    if      (i < idx)  el.classList.add('done');
    else if (i === idx) el.classList.add('active');
  });

  // Back button visibility
  const back = document.getElementById('nav-back');
  if (page === 'planner') {
    back.style.display   = 'block';
    back.dataset.target  = 'landing';
  } else if (page === 'results') {
    back.style.display   = 'block';
    back.dataset.target  = 'planner';
  } else {
    back.style.display = 'none';
  }

  // Render results when navigating to that page
  if (page === 'results') renderResults();
}

/** Go back to the previous page */
function navBack() {
  const target = document.getElementById('nav-back').dataset.target;
  goTo(target || 'landing');
}

/* ══════════════════════════════════════════
   PLANNER — FILTER INTERACTIONS
══════════════════════════════════════════ */

/** Select a travel month */
function pickMonth(el) {
  document.querySelectorAll('.m-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  state.month = parseInt(el.dataset.m, 10);
  updateFindBtn();
}

/** Toggle a place-type or travel-style chip on/off */
function toggleChip(el, group) {
  el.classList.toggle('active');
  const val = el.dataset.v;
  const arr = group === 'type' ? state.types : state.styles;
  const idx = arr.indexOf(val);
  if (idx > -1) arr.splice(idx, 1);
  else          arr.push(val);
}

/** Update the budget slider display */
function updateBudget(val) {
  state.budget = parseInt(val, 10);
  document.getElementById('bval').textContent = Number(val).toLocaleString();

  // Colour the track up to the thumb position
  const pct = ((val - 500) / 9500) * 100;
  document.getElementById('bslider').style.background =
    `linear-gradient(to right, var(--accent) 0%, var(--accent) ${pct}%, rgba(255,255,255,0.08) ${pct}%, rgba(255,255,255,0.08) 100%)`;
}

/** Enable/disable the Find Trip button based on whether a month is selected */
function updateFindBtn() {
  const btn = document.getElementById('find-btn');
  const txt = document.getElementById('find-txt');

  if (state.month) {
    btn.className   = 'btn-find ready';
    txt.textContent = `Find my trip for ${MONTHS[state.month]} →`;
  } else {
    btn.className   = 'btn-find disabled';
    txt.textContent = 'Select a travel month to continue';
  }
}

/** Called when the Find Trip button is clicked */
function doFind() {
  if (!state.month) return;
  state.dest  = document.getElementById('dest-inp').value.trim().toLowerCase();
  state.smart = document.getElementById('smart-tog').checked;
  goTo('results');
}

/* ══════════════════════════════════════════
   FILTERING LOGIC
══════════════════════════════════════════ */

/**
 * Returns destinations that match all active filters
 */
function getFiltered() {
  return DESTINATIONS.filter(d => {
    // Budget filter
    if (d.budget > state.budget) return false;

    // Place type filter (if any selected)
    if (state.types.length && !state.types.includes(d.type)) return false;

    // Travel style filter (destination must support at least one selected style)
    if (state.styles.length && !d.styles.some(s => state.styles.includes(s))) return false;

    // Keyword filter (matches name, country, or any tag)
    if (state.dest) {
      const kw = state.dest;
      const matchName    = d.name.toLowerCase().includes(kw);
      const matchCountry = d.country.toLowerCase().includes(kw);
      const matchTag     = d.tags.some(t => t.toLowerCase().includes(kw));
      if (!matchName && !matchCountry && !matchTag) return false;
    }

    return true;
  });
}

/* ══════════════════════════════════════════
   RESULTS RENDERING
══════════════════════════════════════════ */

/**
 * Build the HTML for a single destination card
 * @param {Object}  d     - destination object
 * @param {boolean|null} isIn - true = in-season, false = off-season, null = no badge
 */
function buildCardHTML(d, isIn) {
  const wx       = d.weather[state.month] || d.weather[Object.keys(d.weather)[0]] || 'Varies';
  const spillCls = isIn === true  ? 'spill-in'  : isIn === false ? 'spill-off' : '';
  const spillTxt = isIn === true  ? '✦ Peak Season' : isIn === false ? '◇ Off Season' : '';
  const ctaCls   = isIn === false ? 'dcta-off' : 'dcta-in';
  const ctaTxt   = isIn === true  ? 'Prime Time' : isIn === false ? 'Save More' : 'Explore';

  const slides = d.photos.map(p =>
    `<div class="dslide">
       <img src="${p}" alt="${d.name}" loading="lazy"/>
       <div class="dslide-grad"></div>
     </div>`
  ).join('');

  const dots = d.photos.map((_, i) =>
    `<div class="ddot${i === 0 ? ' on' : ''}" onclick="goDot(event,${d.id},${i})"></div>`
  ).join('');

  return `
    <article class="dcard" id="dc-${d.id}">
      <div class="dslider">
        <div class="dtrack" id="dt-${d.id}">${slides}</div>
        ${spillTxt ? `<span class="d-spill ${spillCls}">${spillTxt}</span>` : ''}
        <span class="d-price">from $${d.budget.toLocaleString()}</span>
        ${d.photos.length > 1 ? `
          <button class="d-arr d-prev" onclick="prevSlide(event,${d.id})">&#8249;</button>
          <button class="d-arr d-next" onclick="nextSlide(event,${d.id})">&#8250;</button>
          <div class="d-dots">${dots}</div>` : ''}
      </div>
      <div class="dbody">
        <div class="dtype">${d.type.toUpperCase()}</div>
        <div class="dname">${d.name}</div>
        <div class="dcountry">📍 ${d.country}</div>
        <div class="dtags">
          ${d.tags.slice(0, 4).map(t => `<span class="dtag">${t}</span>`).join('')}
        </div>
        <div class="dfoot">
          <span class="dweather">🌡 ${wx}</span>
          <button class="dcta ${ctaCls}">${ctaTxt}</button>
        </div>
      </div>
    </article>`;
}

/**
 * Build a season section (In Season or Off Season)
 */
function buildSectionHTML(isIn, destinations) {
  if (!destinations.length) return '';
  const mn = MONTHS[state.month];

  return `
    <div class="season-sec">
      <div class="season-hd">
        <span class="s-badge ${isIn ? 's-in' : 's-off'}">${isIn ? '✦ In Season' : '◇ Off Season'}</span>
        <h2>${isIn ? 'Perfect Time to Visit' : 'Worth Considering'}</h2>
        <span class="s-desc">
          ${isIn
            ? `Peak conditions in ${mn} — best experience, higher prices`
            : `Off-peak in ${mn} — budget-friendly, fewer crowds`}
        </span>
      </div>
      <div class="cards">
        ${destinations.map(d => buildCardHTML(d, isIn)).join('')}
      </div>
    </div>`;
}

/**
 * Render the full results page based on current state
 */
function renderResults() {
  // Clear any existing auto-slide timer
  if (autoSlideTimer) clearInterval(autoSlideTimer);
  sliders = {};

  const root = document.getElementById('results-root');
  const mn   = MONTHS[state.month] || '';
  const all  = getFiltered();
  const inS  = all.filter(d =>  d.peak.includes(state.month));
  const offS = all.filter(d => !d.peak.includes(state.month));

  // Build filter summary pills
  const pills = [];
  if (mn)          pills.push(`📅 ${mn}`);
  if (state.dest)  pills.push(`🔍 "${state.dest}"`);

  const typeIcons  = { beach:'🏖', mountains:'🏔', desert:'🏜', forest:'🌿', city:'🏙', island:'🏝' };
  const styleIcons = { solo:'🧍', couple:'💑', family:'👨‍👩‍👧', friends:'👫' };
  state.types.forEach(t  => pills.push(`${typeIcons[t]  || ''} ${t}`));
  state.styles.forEach(s => pills.push(`${styleIcons[s] || ''} ${s}`));
  pills.push(`💰 up to $${state.budget.toLocaleString()}`);

  const pillsHTML = pills.map(p => `<span class="res-pill">${p}</span>`).join('');

  // Build results body
  let bodyHTML = '';
  if (state.smart) {
    bodyHTML = buildSectionHTML(true, inS) + buildSectionHTML(false, offS);
    if (!inS.length && !offS.length) {
      bodyHTML = `<div class="no-res">No destinations matched your filters. Try widening your budget or removing some filters.</div>`;
    }
  } else {
    bodyHTML = all.length
      ? `<div class="season-sec">
           <div class="season-hd"><h2>All Destinations for ${mn}</h2></div>
           <div class="cards">${all.map(d => buildCardHTML(d, null)).join('')}</div>
         </div>`
      : `<div class="no-res">No destinations matched your filters.</div>`;
  }

  // Inject into DOM
  root.innerHTML = `
    <div class="res-hero">
      <div class="res-eyebrow">Step 3 of 3 — Your Results</div>
      <h1 class="res-title">Destinations for <em>${mn}</em></h1>
      <div class="res-pills">${pillsHTML}<span class="res-pill res-count">${all.length} found</span></div>
    </div>
    ${state.smart ? `
    <div class="res-legend">
      <div class="leg-item"><div class="leg-dot in"></div>In Season — peak conditions, ideal experience, higher prices</div>
      <div class="leg-item"><div class="leg-dot off"></div>Off Season — not peak but viable, budget-friendly, fewer tourists</div>
    </div>` : ''}
    <div class="res-body">${bodyHTML}</div>`;

  // Initialise slider state for each destination
  DESTINATIONS.forEach(d => {
    sliders[d.id] = { cur: 0, total: d.photos.length };
  });

  // Start auto-slide every 3.5 seconds
  autoSlideTimer = setInterval(() => {
    DESTINATIONS.forEach(d => {
      const cardEl = document.getElementById('dc-' + d.id);
      if (!cardEl) return; // card not rendered (filtered out)
      const s = sliders[d.id];
      if (s.total <= 1) return;
      s.cur = (s.cur + 1) % s.total;
      applySlide(d.id);
    });
  }, 3500);
}

/* ══════════════════════════════════════════
   PHOTO SLIDER CONTROLS
══════════════════════════════════════════ */

/** Apply the current slide index visually */
function applySlide(id) {
  const track = document.getElementById('dt-' + id);
  if (track) track.style.transform = `translateX(-${sliders[id].cur * 100}%)`;

  const card = document.getElementById('dc-' + id);
  if (card) {
    card.querySelectorAll('.ddot').forEach((dot, i) => {
      dot.classList.toggle('on', i === sliders[id].cur);
    });
  }
}

/** Next slide */
function nextSlide(e, id) {
  e.stopPropagation();
  sliders[id].cur = (sliders[id].cur + 1) % sliders[id].total;
  applySlide(id);
}

/** Previous slide */
function prevSlide(e, id) {
  e.stopPropagation();
  sliders[id].cur = (sliders[id].cur - 1 + sliders[id].total) % sliders[id].total;
  applySlide(id);
}

/** Jump to a specific dot/slide */
function goDot(e, id, idx) {
  e.stopPropagation();
  sliders[id].cur = idx;
  applySlide(id);
}

/* ══════════════════════════════════════════
   INITIALISATION
══════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  // Set default budget slider display
  updateBudget(5000);
});
