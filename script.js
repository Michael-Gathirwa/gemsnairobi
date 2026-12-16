/* ═══════════════════════════════════════════
   NAIROBI GEMS — script.js
═══════════════════════════════════════════ */

/* ── GEM DATA ── */
const gems = {
  urban: {
    title: 'Urban Eatery',
    img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=700&q=80',
    desc: 'A beloved Nairobi institution that has served everyone from morning joggers to late-night revellers. Their breakfast platters are unmatched, and the dinner crowd on weekends is electric. Arrive early or prepare to wait — it\'s always worth it.',
    location: 'Westlands, Nairobi',
    hours: '7:00am – Midnight',
    price: 'KES 500 – 1,500',
    vibe: 'Casual & Welcoming',
  },
  nsk: {
    title: 'Nairobi Street Kitchen',
    img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80',
    desc: 'Born from the streets of Nairobi, this spot takes everything great about local street food and gives it a proper home. The nyama choma is sensational, the portions are generous, and the energy on weekends is purely Nairobi.',
    location: 'CBD, Nairobi',
    hours: '11:00am – 11:00pm',
    price: 'KES 300 – 900',
    vibe: 'Lively & Local',
  },
  blacksamurai: {
    title: 'Black Samurai Lounge',
    img: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=700&q=80',
    desc: 'Moody interiors, impeccable cocktails, and a soundtrack that moves. Black Samurai is for those who like their nights sophisticated but not stiff. It\'s become a cult favourite among Nairobi\'s creative crowd.',
    location: 'Westlands, Nairobi',
    hours: '5:00pm – 4:00am',
    price: 'KES 1,000 – 3,000',
    vibe: 'Dark & Sophisticated',
  },
  k1: {
    title: 'K1 Klub House',
    img: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=700&q=80',
    desc: 'Ask any Nairobian about their best night out and K1 will come up. This legendary venue has been the beating heart of the city\'s nightlife for years. Famous reggae Thursdays and packed Fridays and Saturdays are unmissable.',
    location: 'Parklands, Nairobi',
    hours: 'Fri–Sun from 9:00pm',
    price: 'Entry from KES 500',
    vibe: 'Iconic Party Spot',
  },
  yunion: {
    title: 'Yunion — Brunch Café & Bar',
    img: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=700&q=80',
    desc: 'Nairobi\'s go-to brunch destination. Think elegant plates, flowing mimosas, and a warm, buzzy atmosphere that makes Sundays worth waking up for. Their pancake stacks are a Nairobi icon.',
    location: 'Westlands, Nairobi',
    hours: '8:00am – 10:00pm',
    price: 'KES 800 – 2,000',
    vibe: 'Relaxed & Photogenic',
  },
  kettel: {
    title: 'Kettel House Bar & Grill',
    img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700&q=80',
    desc: 'Hidden away in Karen, Kettel House is a Sunday afternoon dream. Big garden, great grills, cold drinks, and none of the rush of the city. Bring friends, bring appetite.',
    location: 'Karen, Nairobi',
    hours: '12:00pm – 11:00pm',
    price: 'KES 700 – 2,000',
    vibe: 'Garden & Outdoors',
  },
  masshouse: {
    title: 'Mass House',
    img: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=700&q=80',
    desc: 'Live bands on weekends, resident DJs every night, and a crowd that genuinely loves music. Mass House is where Nairobi\'s music scene comes alive. The Thursday jazz sessions are a hidden treasure.',
    location: 'Westlands, Nairobi',
    hours: '4:00pm – 4:00am',
    price: 'KES 500 – 2,500',
    vibe: 'Live Music & Dancing',
  },
  '270': {
    title: '270° Rooftop Restaurant',
    img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=700&q=80',
    desc: 'The name says it all. A sweeping panoramic view over Nairobi\'s skyline, excellent cocktails, and food that matches the views. Sunset here is a full experience. One of the city\'s most romantic spots.',
    location: 'Kilimani, Nairobi',
    hours: '12:00pm – 2:00am',
    price: 'KES 1,500 – 4,000',
    vibe: 'Scenic & Romantic',
  },
  kahani: {
    title: 'Kahani',
    img: 'https://images.unsplash.com/photo-1585518419759-7fe2e0fbf8a6?w=700&q=80',
    desc: 'A quiet gem in Gigiri. Kahani\'s Indian-inspired menu is a revelation — spices that tell stories, plates that look like art, and a calm ambience that feels worlds away from the city\'s hustle.',
    location: 'Gigiri, Nairobi',
    hours: '12:00pm – 10:30pm',
    price: 'KES 1,500 – 4,500',
    vibe: 'Intimate & Refined',
  },
  alchemist: {
    title: 'The Alchemist',
    img: 'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=700&q=80',
    desc: 'Nairobi\'s most iconic creative hub. Food trucks, live music, open-air movie nights, DJs, ping pong — it\'s not just a bar, it\'s an experience. Happy hour every day 3–8pm. Always something on, always someone interesting to meet.',
    location: 'Westlands, Nairobi',
    hours: '1:00pm – 4:00am',
    price: 'KES 500 (redeemable)',
    vibe: 'Creative & Open Air',
  },
  hero: {
    title: 'Hero Bar',
    img: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=700&q=80',
    desc: 'East Africa\'s #1 cocktail bar and Nairobi\'s first speakeasy. A manga-style menu, African-inspired spirits, a rooftop cocktail lab, and graffiti by local artists. Ranked best bar in Africa by 50 Best Bars — enough said.',
    location: 'Westlands (Trademark Hotel, 9th fl)',
    hours: '5:00pm – 2:00am',
    price: 'KES 1,500 – 5,000',
    vibe: 'World-Class Cocktails',
  },
  brew: {
    title: 'Brew Bistro & Lounge',
    img: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=700&q=80',
    desc: 'Nairobi\'s original craft beer destination on Piedmont Plaza. Master brewers, premium in-house brews, gourmet food, and a terrace that comes alive at night. Happy hour 5–7pm, karaoke nights, and DJ sets on weekends.',
    location: 'Ngong Road, Nairobi',
    hours: '12:00pm – 4:00am',
    price: 'KES 600 – 2,500',
    vibe: 'Craft Beer & Good Times',
  },
  sarabi: {
    title: 'Sarabi Rooftop Bar',
    img: 'https://images.unsplash.com/photo-1533777324565-a040eb52fac4?w=700&q=80',
    desc: 'Upscale rooftop at Sankara Hotel — infinity pool, lounge seating, one of the best cocktail menus in town, and a skyline view that never gets old. Dress code applies; arrive early on weekends.',
    location: 'Westlands (Sankara Hotel)',
    hours: '11:00am – 2:00am',
    price: 'KES 1,500 – 5,000',
    vibe: 'Luxury Rooftop',
  },
  havana: {
    title: 'Havana Bar & Restaurant',
    img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700&q=80',
    desc: 'Cuban-inspired flair meets Nairobi energy. Downstairs is a great restaurant; upstairs transforms into a dance floor on weekends with Latin beats, Afrobeats and R&B until 4am. One of the most fun venues in the city.',
    location: 'Westlands, Nairobi',
    hours: '12:00pm – 4:00am',
    price: 'KES 800 – 2,500',
    vibe: 'Latin Energy & Dancing',
  },
  unseen: {
    title: 'Unseen Nairobi',
    img: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=700&q=80',
    desc: 'Named Nairobi\'s best brunch restaurant. A rooftop garden bar with Asian-inspired cuisine, panoramic city views, rooftop movie nights, and an incredibly curated cocktail menu. A true hidden gem.',
    location: 'Kilimani (Wood Avenue Plaza)',
    hours: '8:00am – 11:00pm',
    price: 'KES 1,000 – 3,500',
    vibe: 'Best Brunch + Rooftop Movies',
  },
};

/* ── NAVBAR SCROLL EFFECT ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

/* ── MOBILE MENU ── */
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

burger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
}

/* ── FILTER CARDS ── */
function filterCards(tag, btn) {
  // Update active button
  if (btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }

  // Show/hide cards in main grid only
  const cards = document.querySelectorAll('#cardsGrid .gem-card');
  cards.forEach(card => {
    const tags = card.getAttribute('data-tags') || '';
    if (tag === 'all' || tags.includes(tag)) {
      card.classList.remove('hidden');
      card.style.animation = 'none';
      requestAnimationFrame(() => {
        card.style.animation = 'fadeInUp 0.3s ease forwards';
      });
    } else {
      card.classList.add('hidden');
    }
  });
}

// Attach filter button events
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.getAttribute('data-filter');
    filterCards(filter, btn);
  });
});

/* ── CARD CLICK → MODAL ── */
document.querySelectorAll('.gem-card').forEach(card => {
  card.addEventListener('click', () => {
    const id = card.getAttribute('data-id');
    openModal(id);
  });
});

/* ── MODAL ── */
const modalOverlay = document.getElementById('modal');
const modalClose   = document.getElementById('modalClose');


/* ═══════════════════════════════════════════
   VENUE WEBSITE LINKS
   Add a venue id → URL (website or Instagram). Venues without one show no link.
═══════════════════════════════════════════ */
// Menus: `highlights` come only from each venue's own description (no invented prices).
// Add `url` (link to the venue's menu page/PDF/Instagram) or `file` (e.g. 'menus/k1.pdf') when you have one.
const gemMenus = {
  urban:       { highlights: ['Breakfast platters', 'Weekend dinner'] },
  nsk:         { highlights: ['Nyama choma', 'Street-food plates'] },
  blacksamurai:{ highlights: ['Signature cocktails'] },
  yunion:      { highlights: ['Pancake stacks', 'Mimosas', 'Brunch plates'] },
  kettel:      { highlights: ['Garden grills', 'Cold drinks'] },
  kahani:      { highlights: ['Indian-inspired menu'] },
  alchemist:   { highlights: ['Manga-style cocktail menu', 'African-inspired spirits'] },
  sarabi:      { highlights: ['Rooftop cocktail menu'] },
  brew:        { highlights: ['Asian-inspired cuisine', 'Curated cocktail menu', 'Brunch'] },
};

const gemLinks = {
  nsk:    'https://www.simbacorp.com/hospitality/nairobi-street-kitchen/',
  sarabi: 'https://www.marriott.com/hotels/hotel-information/restaurant/nboak-sankara-nairobi-autograph-collection/',
  // k1: 'https://www.instagram.com/…',
};

function linkLabel(url) {
  try {
    const h = new URL(url).hostname.replace(/^www\./, '');
    if (h.includes('instagram.com')) return 'Instagram';
    if (h.includes('facebook.com'))  return 'Facebook';
    return 'Website';
  } catch (e) { return 'Website'; }
}

function openModal(id) {
  const g = gems[id];
  if (!g) return;

  document.getElementById('modalImg').innerHTML =
    `<img src="${g.img}" alt="${g.title}" loading="lazy" />`;
  document.getElementById('modalTitle').textContent = g.title;
  document.getElementById('modalDesc').textContent  = g.desc;
  const linkEl = document.getElementById('modalLink');
  linkEl.textContent = '';
  const gl = gemLinks[id] && safeUrl(gemLinks[id], false);
  if (gl) {
    const a = document.createElement('a');
    a.href = gl; a.target = '_blank'; a.rel = 'noopener noreferrer';
    a.textContent = '🔗 ' + linkLabel(gl) + ' →';
    linkEl.appendChild(a);
    linkEl.hidden = false;
  } else {
    linkEl.hidden = true;
  }
  const menuEl = document.getElementById('modalMenu');
  menuEl.textContent = '';
  const m = gemMenus[id];
  if (m) {
    const h = document.createElement('h4');
    h.textContent = '🍽️ Menu highlights';
    menuEl.appendChild(h);
    if (m.highlights && m.highlights.length) {
      const ul = document.createElement('ul');
      m.highlights.forEach(t => { const li = document.createElement('li'); li.textContent = t; ul.appendChild(li); });
      menuEl.appendChild(ul);
    }
    const mu = m.url ? safeUrl(m.url, false) : (m.file && /^menus\/[\w.-]+$/.test(m.file) ? m.file : null);
    if (mu) {
      const a = document.createElement('a');
      a.href = mu; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.className = 'btn-secondary menu-btn';
      a.textContent = 'View full menu →';
      menuEl.appendChild(a);
    }
    menuEl.hidden = false;
  } else {
    menuEl.hidden = true;
  }
  document.getElementById('modalInfo').innerHTML = `
    <div class="info-chip">
      <div class="label">📍 Location</div>
      <div class="value">${g.location}</div>
    </div>
    <div class="info-chip">
      <div class="label">⏰ Hours</div>
      <div class="value">${g.hours}</div>
    </div>
    <div class="info-chip">
      <div class="label">💸 Price Range</div>
      <div class="value">${g.price}</div>
    </div>
    <div class="info-chip">
      <div class="label">✨ Vibe</div>
      <div class="value">${g.vibe}</div>
    </div>
  `;

  const place = `${g.title}, ${g.location}`;
  document.getElementById('modalDirections').href =
    'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(place + ', Kenya');
  const pageUrl = location.origin + location.pathname;
  document.getElementById('modalShare').href =
    'https://wa.me/?text=' + encodeURIComponent(`${g.title} (${g.location}): ${g.vibe}. Found on Nairobi Gems ${pageUrl}`);

  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

// Close on button
modalClose.addEventListener('click', closeModal);

// Close on overlay click
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

/* ── FADE IN CARDS ON SCROLL ── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.gem-card').forEach((card, i) => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(30px)';
  card.style.transition = `opacity 0.5s ease ${i * 0.06}s, transform 0.5s ease ${i * 0.06}s`;
  observer.observe(card);
});

/* ── SMOOTH SCROLL FOR NAV LINKS ── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ═══════════════════════════════════════════
   EVENTS CAROUSEL
   Sources: published Google Sheet CSV (optional) + events.json
   events.json can hold dated events and weekly recurring ones ("weekdays").
═══════════════════════════════════════════ */
// Paste your published Google Sheet CSV link between the quotes (see README.md).
const EVENTS_CSV_URL  = '';
const EVENTS_JSON_URL = 'events.json';
const EVENTS_MAX      = 16;
const EVENTS_MAX_DATED = 12;
const WEEKLY_LOOKAHEAD_DAYS = 7;
const EVENTS_UTM      = { utm_source: 'nairobigems', utm_medium: 'events_carousel' };

const eventsTrack = document.getElementById('eventsTrack');
const eventsPrev  = document.getElementById('eventsPrev');
const eventsNext  = document.getElementById('eventsNext');
const eventsFilters = document.getElementById('eventsFilters');
const statEvents  = document.getElementById('statEvents');
let allEvents = [];
let activeFilter = 'all';

function nairobiToday() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Nairobi' }); // YYYY-MM-DD
}
function addDays(iso, n) {
  const d = new Date(iso + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
function weekdayOf(iso) { return new Date(iso + 'T00:00:00Z').getUTCDay(); } // Sun=0

function parseCSV(text) {
  const rows = [];
  let row = [], field = '', inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') inQuotes = false;
      else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.some(v => v.trim() !== '')) rows.push(row);
      row = [];
    } else field += c;
  }
  row.push(field);
  if (row.some(v => v.trim() !== '')) rows.push(row);
  if (!rows.length) return [];
  const keys = rows[0].map(k => k.trim().toLowerCase().replace(/[\s-]+/g, '_'));
  return rows.slice(1).map(r => {
    const o = {};
    keys.forEach((k, i) => { o[k] = (r[i] || '').trim(); });
    return o;
  });
}

function safeUrl(u, allowRelative) {
  if (!u) return '';
  try {
    const url = new URL(u, allowRelative ? location.href : undefined);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return '';
    return (allowRelative && !/^https?:/i.test(u)) ? u : url.href;
  } catch (e) { return ''; }
}

function toSnake(o) {
  return Object.fromEntries(Object.entries(o).map(([k, v]) => [k.replace(/([A-Z])/g, '_$1').toLowerCase(), v]));
}

// Turn one raw record into zero or more concrete, dated events.
function expandEvent(raw, today) {
  const title = String(raw.title || '').trim();
  if (!title) return [];
  const venueId = String(raw.venue_id || '').trim();
  const gem = (venueId && gems[venueId]) || null;
  const base = {
    title,
    time:     String(raw.time || '').trim(),
    venue:    String(raw.venue || '').trim() || (gem ? gem.title + ' · ' + String(gem.location).split(',')[0] : ''),
    price:    String(raw.price || '').trim(),
    category: String(raw.category || '').trim(),
    image:    safeUrl(raw.image, true) || (gem ? gem.img : ''),
    ticket:   safeUrl(raw.ticket_url || raw.ticketurl, false),
    venueId:  gem ? venueId : '',
    source:   String(raw.source || '').trim(),
    sample:   String(raw.sample || '').toLowerCase() === 'true' || raw.sample === true,
    weekly:   false,
  };

  // Every carousel card must lead to a ticket page: no valid ticket link, no card.
  if (!base.ticket) return [];

  // Weekly recurring: "weekdays": [4] or "4,5" (Sun=0 … Sat=6)
  let wd = raw.weekdays;
  if (typeof wd === 'string') wd = wd.split(/[,\s]+/).filter(Boolean);
  if (Array.isArray(wd) && wd.length) {
    const days = wd.map(Number).filter(n => n >= 0 && n <= 6);
    const out = [];
    for (let i = 0; i < WEEKLY_LOOKAHEAD_DAYS; i++) {
      const date = addDays(today, i);
      if (days.includes(weekdayOf(date))) out.push({ ...base, date, weekly: true });
    }
    return out;
  }

  let date = String(raw.date || '').trim();
  if (!date && raw.days_from_now !== undefined && raw.days_from_now !== '') {
    date = addDays(today, Number(raw.days_from_now));
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return [];
  return [{ ...base, date }];
}

function ticketHref(url) {
  try {
    const u = new URL(url);
    Object.entries(EVENTS_UTM).forEach(([k, v]) => { if (!u.searchParams.has(k)) u.searchParams.set(k, v); });
    return u.href;
  } catch (e) { return url; }
}

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}

function dayLabel(iso, today) {
  if (iso === today) return 'Tonight';
  if (iso === addDays(today, 1)) return 'Tomorrow';
  return new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'UTC' });
}

function buildEventCard(ev, today) {
  const d = new Date(ev.date + 'T00:00:00Z');
  const card = el('article', 'ev-card');

  const imgWrap = el('div', 'ev-card__img');
  if (ev.image) {
    const img = document.createElement('img');
    img.referrerPolicy = 'no-referrer'; img.src = ev.image; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
    img.addEventListener('error', () => img.remove());
    imgWrap.appendChild(img);
  }
  const date = el('div', 'ev-date');
  date.appendChild(el('span', 'ev-date__day', dayLabel(ev.date, today)));
  date.appendChild(el('span', 'ev-date__num',
    d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })));
  imgWrap.appendChild(date);
  if (ev.category) imgWrap.appendChild(el('span', 'ev-cat', ev.category));
  if (ev.sample)   imgWrap.appendChild(el('span', 'ev-sample', 'Sample event'));
  else if (ev.weekly) imgWrap.appendChild(el('span', 'ev-sample', 'Weekly'));
  card.appendChild(imgWrap);

  const body = el('div', 'ev-card__body');
  body.appendChild(el('h3', 'ev-card__title', ev.title));
  const meta = [ev.venue && '📍 ' + ev.venue, ev.time && '⏰ ' + ev.time].filter(Boolean).join('  ·  ');
  if (meta) body.appendChild(el('p', 'ev-card__meta', meta));
  if (ev.source) body.appendChild(el('p', 'ev-card__src', 'Tickets via ' + ev.source));

  const foot = el('div', 'ev-card__foot');
  foot.appendChild(el('span', 'ev-card__price', ev.price));
  if (ev.ticket) {
    const a = el('a', 'ev-btn', 'Get tickets →');
    a.href = ticketHref(ev.ticket);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.setAttribute('aria-label', 'Get tickets for ' + ev.title + ' (opens in a new tab)');
    foot.appendChild(a);
  } else if (ev.venueId) {
    const b = el('button', 'ev-btn', 'See venue →');
    b.type = 'button';
    b.setAttribute('aria-label', 'See details for ' + ev.venue);
    b.addEventListener('click', () => openModal(ev.venueId));
    foot.appendChild(b);
  } else {
    foot.appendChild(el('span', 'ev-btn ev-btn--off', 'Details soon'));
  }
  body.appendChild(foot);
  card.appendChild(body);
  return card;
}

function updateArrows() {
  if (!eventsTrack) return;
  const max = eventsTrack.scrollWidth - eventsTrack.clientWidth - 2;
  eventsPrev.disabled = eventsTrack.scrollLeft <= 2;
  eventsNext.disabled = eventsTrack.scrollLeft >= max;
}

function filterEvents(list, f, today) {
  if (f === 'tonight') return list.filter(e => e.date === today);
  if (f === 'weekend') return list.filter(e => [5, 6, 0].includes(weekdayOf(e.date)));
  return list;
}

// Ticketed (dated) events always get a place; weekly venue nights fill the remaining slots.
function pickVisible(list) {
  const dated  = list.filter(e => !e.weekly).slice(0, EVENTS_MAX_DATED);
  const weekly = list.filter(e => e.weekly).slice(0, Math.max(0, EVENTS_MAX - dated.length));
  return dated.concat(weekly)
    .sort((a, b) => a.date.localeCompare(b.date) || Number(a.weekly) - Number(b.weekly));
}

function renderEvents() {
  const today = nairobiToday();
  const list = pickVisible(filterEvents(allEvents, activeFilter, today));
  eventsTrack.innerHTML = '';
  eventsTrack.scrollLeft = 0;
  if (!list.length) {
    const msg = activeFilter === 'all'
      ? 'New events are added every week. '
      : 'Nothing listed for this filter yet. ';
    const p = el('p', 'events__status', msg);
    const a = el('a', '', 'Know one? Submit it →');
    a.href = 'mailto:hello@nairobigems.netlify.app?subject=Submit%20an%20event';
    p.appendChild(a);
    eventsTrack.appendChild(p);
  } else {
    list.forEach(ev => eventsTrack.appendChild(buildEventCard(ev, today)));
  }
  updateArrows();
}

function updateStat() {
  if (!statEvents) return;
  const today = nairobiToday();
  const end = addDays(today, 7);
  const n = allEvents.filter(e => e.date >= today && e.date < end).length;
  if (n > 0) statEvents.textContent = String(n);
}

async function loadSource(url, type) {
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(res.status);
  const raw = type === 'csv' ? parseCSV(await res.text()) : await res.json();
  return (Array.isArray(raw) ? raw : []).map(r => type === 'csv' ? r : toSnake(r));
}

async function fetchEvents() {
  const today = nairobiToday();
  let records = [];
  let ok = false;
  if (EVENTS_CSV_URL) {
    try { records = records.concat(await loadSource(EVENTS_CSV_URL, 'csv')); ok = true; } catch (e) { /* ignore */ }
  }
  try { records = records.concat(await loadSource(EVENTS_JSON_URL, 'json')); ok = true; } catch (e) { /* ignore */ }
  if (!ok) return null;
  return records
    .flatMap(r => expandEvent(r, today))
    .filter(ev => ev.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date) || Number(a.weekly) - Number(b.weekly));
}

if (eventsTrack) {
  fetchEvents().then(list => {
    if (list === null) {
      eventsTrack.innerHTML = '';
      eventsTrack.appendChild(el('p', 'events__status', 'Events could not be loaded right now. Please check back soon.'));
      return;
    }
    allEvents = list;
    renderEvents();
    updateStat();
  });
  if (eventsFilters) {
    eventsFilters.addEventListener('click', e => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      activeFilter = btn.dataset.filter;
      eventsFilters.querySelectorAll('[data-filter]').forEach(b => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      renderEvents();
    });
  }
  const step = () => Math.max(240, Math.round(eventsTrack.clientWidth * 0.8));
  eventsPrev.addEventListener('click', () => eventsTrack.scrollBy({ left: -step(), behavior: 'smooth' }));
  eventsNext.addEventListener('click', () => eventsTrack.scrollBy({ left:  step(), behavior: 'smooth' }));
  eventsTrack.addEventListener('scroll', updateArrows, { passive: true });
  window.addEventListener('resize', updateArrows);
}


/* ═══════════════════════════════════════════
   NEIGHBOURHOOD MAP
   Pins sit at the centre of each area (approximate). Exact directions go to Google Maps.
═══════════════════════════════════════════ */
const AREAS = {
  'Westlands':  [-1.2672, 36.8110],
  'Parklands':  [-1.2640, 36.8180],
  'CBD':        [-1.2864, 36.8172],
  'Kilimani':   [-1.2900, 36.7850],
  'Ngong Road': [-1.2995, 36.7890],
  'Karen':      [-1.3190, 36.7100],
  'Gigiri':     [-1.2310, 36.8040],
};

function areaOf(location) {
  const l = String(location).toLowerCase();
  return Object.keys(AREAS).find(a => l.includes(a.toLowerCase())) || null;
}

function mapsLink(g) {
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(g.title + ', ' + g.location + ', Kenya');
}

const areaVenues = {};
Object.entries(gems).forEach(([id, g]) => {
  const a = areaOf(g.location);
  if (a) (areaVenues[a] = areaVenues[a] || []).push({ id, g });
});

function venueRow(id, g) {
  const row = el('div', 'area-venue');
  const open = el('button', 'area-venue__name', g.title);
  open.type = 'button';
  open.addEventListener('click', () => openModal(id));
  const dir = el('a', 'area-venue__dir', 'Directions ↗');
  dir.href = mapsLink(g); dir.target = '_blank'; dir.rel = 'noopener noreferrer';
  dir.setAttribute('aria-label', 'Directions to ' + g.title + ' (opens Google Maps)');
  row.appendChild(open); row.appendChild(dir);
  return row;
}

(function initMap() {
  const mapEl = document.getElementById('map');
  const listEl = document.getElementById('mapAreas');
  const noteEl = document.getElementById('mapNote');
  const nearBtn = document.getElementById('nearMeBtn');
  if (!listEl) return;

  const names = Object.keys(AREAS).filter(a => areaVenues[a]).sort((a, b) => areaVenues[b].length - areaVenues[a].length);
  let map = null; const markers = {};
  const hasMap = typeof L !== 'undefined' && mapEl;

  if (hasMap) {
    mapEl.hidden = false;
    map = L.map(mapEl, { scrollWheelZoom: false }).setView([-1.2850, 36.8000], 11);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    }).addTo(map);
    names.forEach(name => {
      const venues = areaVenues[name];
      const icon = L.divIcon({ className: 'map-pin', html: '<span>' + venues.length + '</span>', iconSize: [34, 34], iconAnchor: [17, 17] });
      const m = L.marker(AREAS[name], { icon, title: name + ' (' + venues.length + ' venues)', keyboard: true }).addTo(map);
      const pop = el('div', 'map-pop');
      pop.appendChild(el('strong', 'map-pop__title', name));
      venues.forEach(v => pop.appendChild(venueRow(v.id, v.g)));
      m.bindPopup(pop, { minWidth: 230, maxHeight: 200 });
      markers[name] = m;
    });
    map.fitBounds(names.map(n => AREAS[n]), { padding: [40, 40] });
  }

  // Always-present list (also the fallback if the map library can't load)
  names.forEach(name => {
    const block = el('div', 'map-area');
    const head = el('button', 'map-area__head', name + '  ·  ' + areaVenues[name].length);
    head.type = 'button';
    head.addEventListener('click', () => {
      if (map && markers[name]) { map.flyTo(AREAS[name], 14, { duration: 0.8 }); markers[name].openPopup(); mapEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    });
    block.appendChild(head);
    areaVenues[name].forEach(v => block.appendChild(venueRow(v.id, v.g)));
    listEl.appendChild(block);
  });

  // Find gems near me (location stays in the browser, nothing is sent anywhere)
  function km(a, b) {
    const R = 6371, rad = x => x * Math.PI / 180;
    const dLat = rad(b[0] - a[0]), dLon = rad(b[1] - a[1]);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  let userDot = null;
  nearBtn.addEventListener('click', () => {
    if (!navigator.geolocation) { noteEl.textContent = 'Your browser can\'t share location. Pick a neighbourhood below instead.'; return; }
    noteEl.textContent = 'Finding you…';
    navigator.geolocation.getCurrentPosition(pos => {
      const me = [pos.coords.latitude, pos.coords.longitude];
      const ranked = names.map(n => ({ n, d: km(me, AREAS[n]) })).sort((a, b) => a.d - b.d);
      const best = ranked[0];
      if (best.d > 60) { noteEl.textContent = 'You seem to be outside Nairobi. Browse the neighbourhoods below.'; return; }
      noteEl.textContent = 'Closest area: ' + best.n + ' (about ' + (best.d < 1 ? 'under 1' : Math.round(best.d)) + ' km away). Your location stays on your device.';
      if (map) {
        if (userDot) userDot.remove();
        userDot = L.circleMarker(me, { radius: 8, color: '#EFE6D6', weight: 2, fillColor: '#B84A33', fillOpacity: 1 }).addTo(map).bindTooltip('You are here');
        map.fitBounds([me, AREAS[best.n]], { padding: [60, 60], maxZoom: 14 });
        markers[best.n].openPopup();
      }
    }, () => { noteEl.textContent = 'Location permission was not given. Pick a neighbourhood below instead.'; }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 });
  });
})();

/* ═══════════════════════════════════════════
   EVENTS CAROUSEL: gentle auto-scroll
   Pauses on hover, focus, touch and when off-screen; has a pause button;
   off entirely for visitors who prefer reduced motion.
═══════════════════════════════════════════ */
(function initAutoplay() {
  if (!eventsTrack) return;
  const pauseBtn = document.getElementById('eventsPause');
  const section = document.getElementById('events');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const DELAY = 4500;          // ms between steps
  const RESUME_AFTER = 12000;  // ms of quiet after the visitor interacts
  let userPaused = reduce.matches;
  let hovering = false, focused = false, inView = true;
  let quietUntil = 0;

  function setPaused(p) {
    userPaused = p;
    if (pauseBtn) {
      pauseBtn.textContent = p ? '▶' : '❚❚';
      pauseBtn.setAttribute('aria-pressed', p ? 'true' : 'false');
      pauseBtn.setAttribute('aria-label', p ? 'Resume automatic scrolling' : 'Pause automatic scrolling');
    }
  }
  setPaused(userPaused);
  if (pauseBtn) pauseBtn.addEventListener('click', () => setPaused(!userPaused));

  const touchQuiet = () => { quietUntil = Date.now() + RESUME_AFTER; };
  ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach(ev => eventsTrack.addEventListener(ev, touchQuiet, { passive: true }));
  [eventsPrev, eventsNext, eventsFilters].forEach(n => n && n.addEventListener('click', touchQuiet));
  eventsTrack.addEventListener('mouseenter', () => { hovering = true; });
  eventsTrack.addEventListener('mouseleave', () => { hovering = false; });
  section.addEventListener('focusin',  () => { focused = true; });
  section.addEventListener('focusout', () => { focused = false; });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => { inView = es[0].isIntersecting; }, { threshold: 0.25 }).observe(section);
  }

  setInterval(() => {
    if (userPaused || hovering || focused || !inView || document.hidden || Date.now() < quietUntil) return;
    const cards = eventsTrack.querySelectorAll('.ev-card');
    if (cards.length < 2) return;
    const max = eventsTrack.scrollWidth - eventsTrack.clientWidth - 2;
    if (max <= 0) return;
    if (eventsTrack.scrollLeft >= max) {
      eventsTrack.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      const gap = parseFloat(getComputedStyle(eventsTrack).columnGap) || 16;
      eventsTrack.scrollBy({ left: cards[0].getBoundingClientRect().width + gap, behavior: 'smooth' });
    }
  }, DELAY);
})();
