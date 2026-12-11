/* T-Roy's Peptides: demo ordering portal (static, client-side only). */
(function () {
  'use strict';

  // ---------- Data ----------
  const CATS = {
    recovery: { name: 'Recovery & repair', icon: '🩹', blurb: 'Tissue, joint and gut support' },
    longevity: { name: 'Longevity & energy', icon: '⚡', blurb: 'NAD⁺, mitochondria, aging' },
    gh: { name: 'Growth-hormone support', icon: '📈', blurb: 'GHRH and secretagogues' },
    weight: { name: 'Weight management', icon: '⚖️', blurb: 'GLP-1 programs' },
    skin: { name: 'Skin & hair', icon: '✨', blurb: 'Collagen, glow, follicles' },
    sexual: { name: 'Sexual wellness', icon: '❤️', blurb: 'Libido and performance' }
  };

  const PRODUCTS = [
    { id: 'bpc-157', name: 'BPC-157', cat: 'recovery', price: 149, format: 'Injection', alt: 'Oral capsule available', color: '#2f7d5b', tag: 'Popular',
      short: 'A peptide providers commonly use in recovery and gut-support protocols.',
      supply: '5 mg vial · 30-day supply', schedule: 'Daily subcutaneous injection' },
    { id: 'tb-500', name: 'TB-500', cat: 'recovery', price: 169, format: 'Injection', color: '#3c8d6e',
      short: 'Thymosin beta-4 fragment used in soft-tissue recovery protocols.',
      supply: '10 mg vial · 30-day supply', schedule: '2× weekly injection' },
    { id: 'wolverine', name: 'Wolverine Stack', cat: 'recovery', price: 279, format: 'Injection', color: '#1f6b4c', tag: 'Stack',
      short: 'BPC-157 + TB-500 paired in one recovery protocol.',
      supply: '2 vials · 30-day supply', schedule: 'Per provider protocol' },
    { id: 'nad-inj', name: 'NAD⁺ Injection', cat: 'longevity', price: 199, format: 'Injection', color: '#b5651d',
      short: 'Supports cellular energy as part of a longevity plan.',
      supply: '1000 mg vial · 30-day supply', schedule: '2–3× weekly injection' },
    { id: 'nad-nasal', name: 'NAD⁺ Nasal Spray', cat: 'longevity', price: 129, format: 'Nasal spray', color: '#c97b2c',
      short: 'Needle-free NAD⁺ in a daily nasal spray.',
      supply: '15 mL bottle · 30-day supply', schedule: '1–2 sprays daily' },
    { id: 'mots-c', name: 'MOTS-c', cat: 'longevity', price: 189, format: 'Injection', color: '#a35a17', tag: 'New',
      short: 'Mitochondrial peptide used in metabolic and energy protocols.',
      supply: '10 mg vial · 30-day supply', schedule: '3–5× weekly injection' },
    { id: 'glutathione', name: 'Glutathione', cat: 'longevity', price: 119, format: 'Injection', color: '#8f5a2a',
      short: 'Antioxidant support, often added to wellness protocols.',
      supply: '200 mg/mL vial · 30-day supply', schedule: '2–3× weekly injection' },
    { id: 'sermorelin', name: 'Sermorelin', cat: 'gh', price: 179, format: 'Injection', alt: 'Dissolving tablet available', color: '#2a4f7f', tag: 'Popular',
      short: 'A GHRH analog used to support natural growth-hormone release.',
      supply: '9 mg vial · 30-day supply', schedule: 'Nightly injection, 5 days/week' },
    { id: 'cjc-ipa', name: 'CJC-1295 / Ipamorelin', cat: 'gh', price: 229, format: 'Injection', color: '#1f3e66',
      short: 'Combined GHRH + secretagogue blend for sleep and recovery goals.',
      supply: '10 mg blend · 30-day supply', schedule: 'Nightly injection, 5 days/week' },
    { id: 'tesamorelin', name: 'Tesamorelin', cat: 'gh', price: 349, format: 'Injection', color: '#33608f',
      short: 'GHRH analog often used in body-composition programs.',
      supply: '2 mg/day · 30-day supply', schedule: 'Daily injection' },
    { id: 'semaglutide', name: 'Semaglutide', cat: 'weight', price: 199, format: 'Injection', color: '#6a3d8f',
      short: 'Compounded GLP-1 with one flat price at every dose.',
      supply: 'Dose-titrated · 4-week supply', schedule: 'Weekly injection' },
    { id: 'tirzepatide', name: 'Tirzepatide', cat: 'weight', price: 299, format: 'Injection', color: '#563178', tag: 'Popular',
      short: 'Compounded GLP-1/GIP with one flat price at every dose.',
      supply: 'Dose-titrated · 4-week supply', schedule: 'Weekly injection' },
    { id: 'ghk-cu', name: 'GHK-Cu', cat: 'skin', price: 139, format: 'Injection', alt: 'Topical serum available', color: '#2b7a8c',
      short: 'Copper peptide used for skin, collagen and hair goals.',
      supply: '50 mg vial · 30-day supply', schedule: 'Daily injection or topical' },
    { id: 'pt-141', name: 'PT-141', cat: 'sexual', price: 99, format: 'Injection', alt: 'Nasal spray available', color: '#a83a5a',
      short: 'Bremelanotide used on demand for libido support.',
      supply: '10 mg vial · 8–10 doses', schedule: 'As needed, before activity' }
  ];
  const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));

  const PLANS = [
    { id: 'once', label: 'One-time order', months: 1, disc: 0, note: 'Single 30-day supply' },
    { id: 'monthly', label: 'Monthly subscription', months: 1, disc: 0.10, note: 'Ships every 30 days · cancel anytime' },
    { id: 'quarter', label: '3-month plan', months: 3, disc: 0.18, note: 'Billed every 90 days, ships monthly' }
  ];
  const planById = Object.fromEntries(PLANS.map(p => [p.id, p]));
  const VISIT_FEE = 39; // provider consult, waived on subscriptions
  const PROMOS = { TROY50: { type: 'flat', amt: 50, label: '$50 off first order' }, STACK15: { type: 'pct', amt: 0.15, label: '15% off' } };
  const STATES = ['AL','AK','AZ','AR','CA','CO','CT','DE','DC','FL','GA','HI','ID','IL','IN','IA','KS','KY','LA','ME','MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA','RI','SC','SD','TN','TX','UT','VT','VA','WA','WV','WI','WY'];
  const UNAVAILABLE_STATES = ['AR', 'LA', 'MS']; // demo: shows the state-eligibility check

  // ---------- State (localStorage, safely) ----------
  const KEY = 'troys-peptides-demo-v1';
  const seed = () => ({
    cart: [],
    promo: null,
    user: null,
    intake: null,
    orders: seedOrders(),
    messages: [
      { from: 'them', who: 'Dr. A. Rivera · Provider', text: 'Welcome to T-Roy\'s! Once your intake is in, I\'ll review it, usually within 24 hours. Message me here anytime.', t: Date.now() - 864e5 }
    ],
    taken: []
  });
  function seedOrders() {
    const d = n => new Date(Date.now() - n * 864e5).toISOString();
    return [
      { id: 'TR-10421', patient: 'Marcus J.', state: 'TX', items: [{ id: 'sermorelin', plan: 'monthly', qty: 1 }], total: 161.10, status: 'review', created: d(0.2), demo: true },
      { id: 'TR-10419', patient: 'Dana K.', state: 'FL', items: [{ id: 'bpc-157', plan: 'once', qty: 1 }], total: 188, status: 'review', created: d(0.6), demo: true },
      { id: 'TR-10414', patient: 'Chris P.', state: 'NY', items: [{ id: 'tirzepatide', plan: 'quarter', qty: 1 }], total: 735.42, status: 'approved', created: d(1.4), demo: true },
      { id: 'TR-10408', patient: 'Alicia M.', state: 'CA', items: [{ id: 'nad-nasal', plan: 'monthly', qty: 1 }, { id: 'glutathione', plan: 'monthly', qty: 1 }], total: 223.20, status: 'shipped', created: d(3), demo: true },
      { id: 'TR-10397', patient: 'Ray T.', state: 'OH', items: [{ id: 'wolverine', plan: 'once', qty: 1 }], total: 318, status: 'delivered', created: d(6), demo: true },
      { id: 'TR-10391', patient: 'Kim L.', state: 'GA', items: [{ id: 'pt-141', plan: 'once', qty: 1 }], total: 138, status: 'denied', created: d(7), demo: true }
    ];
  }
  let S;
  try { S = JSON.parse(localStorage.getItem(KEY)) || seed(); } catch (e) { S = seed(); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage unavailable; keep in memory */ } updateCartCount(); }

  // ---------- Helpers ----------
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const money = n => '$' + (Math.round(n * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const app = $('#app');
  function toast(msg) { const t = $('.toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2400); }
  function updateCartCount() { const n = S.cart.reduce((a, i) => a + i.qty, 0); $$('.cart-count').forEach(el => el.textContent = n); }
  const linePrice = (item) => { const p = byId[item.id], pl = planById[item.plan]; return p.price * pl.months * (1 - pl.disc) * item.qty; };

  function vial(color, label) {
    return `<svg viewBox="0 0 100 180" aria-hidden="true">
      <rect x="30" y="6" width="40" height="22" rx="5" fill="#e9e4da"/>
      <rect x="34" y="26" width="32" height="12" fill="#cfc8bb"/>
      <rect x="18" y="36" width="64" height="136" rx="14" fill="rgba(255,255,255,.92)"/>
      <rect x="22" y="96" width="56" height="72" rx="10" fill="${color}" opacity=".18"/>
      <rect x="18" y="62" width="64" height="44" fill="${color}"/>
      <text x="50" y="82" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-size="11" font-weight="700" fill="#fff">T-ROY'S</text>
      <text x="50" y="97" text-anchor="middle" font-family="Inter,sans-serif" font-size="7.5" fill="#fff" opacity=".9">${esc(label).slice(0, 14)}</text>
    </svg>`;
  }
  const tint = c => `background:linear-gradient(160deg, ${c}22, ${c}0d)`;

  function productCard(p) {
    return `<article class="p-card">
      <a href="#/product/${p.id}" class="p-visual" style="${tint(p.color)}">${vial(p.color, p.name)}</a>
      <div class="p-body">
        <div class="p-meta"><span class="tag tag-rx">℞ Rx</span><span class="tag">${esc(p.format)}</span>${p.tag ? `<span class="tag tag-new">${p.tag}</span>` : ''}</div>
        <h3><a href="#/product/${p.id}" style="text-decoration:none">${esc(p.name)}</a></h3>
        <p class="p-desc">${esc(p.short)}</p>
        <div class="price-row"><div><div class="from">Starting at</div><div class="amt">${money(p.price * 0.82)}<span class="small muted">/mo</span></div></div><span class="small muted">${esc(CATS[p.cat].name)}</span></div>
        <div class="p-actions"><a class="btn btn-ghost" href="#/product/${p.id}">Learn more</a><button class="btn btn-primary" data-add="${p.id}">Get started</button></div>
      </div>
    </article>`;
  }

  function addToCart(id, plan = 'monthly') {
    const ex = S.cart.find(i => i.id === id && i.plan === plan);
    if (ex) ex.qty++; else S.cart.push({ id, plan, qty: 1 });
    save(); toast(`${byId[id].name} added to your cart`);
  }

  // ---------- Views ----------
  const views = {};

  views.home = () => `
    <section class="hero">
      <div class="wrap hero-grid">
        <div>
          <span class="eyebrow">Physician-guided · Cash pay · Shipped discreetly</span>
          <h1>Peptide therapy, <em style="font-style:italic;color:var(--accent)">prescribed for you.</em></h1>
          <p class="lead">Choose a peptide, complete a 3-minute health intake, and a licensed provider builds your protocol. Your medication ships from a licensed U.S. compounding pharmacy.</p>
          <div class="hero-actions"><a href="#/shop" class="btn btn-accent">Shop peptides →</a><a href="#/how" class="btn btn-ghost">How it works</a></div>
          <div class="trust-row"><span>Licensed U.S. providers</span><span>No insurance needed</span><span>One price at every dose</span><span>Card charged only if approved</span></div>
        </div>
        <div class="hero-visual">
          ${vial('#c9822f', 'BPC-157').replace('<svg', '<svg class="vial"')}
          <div class="hero-badge b1"><strong>24 hr</strong>typical provider review</div>
          <div class="hero-badge b2"><strong>14 peptides</strong>6 goal-based programs</div>
        </div>
      </div>
    </section>

    <section style="padding-top:0">
      <div class="wrap">
        <div class="section-head"><div><span class="eyebrow">Shop by goal</span><h2>What are you working on?</h2></div></div>
        <div class="cat-grid">
          ${Object.entries(CATS).map(([k, c]) => `<a class="cat-card" href="#/shop?cat=${k}"><div class="ic">${c.icon}</div><strong>${c.name}</strong><span>${c.blurb}</span></a>`).join('')}
        </div>
      </div>
    </section>

    <section style="padding-top:0">
      <div class="wrap">
        <div class="section-head"><div><span class="eyebrow">Most requested</span><h2>Popular protocols</h2></div><a href="#/shop" class="btn btn-ghost btn-sm">View all 14 →</a></div>
        <div class="grid-products">${['bpc-157', 'sermorelin', 'nad-inj', 'tirzepatide'].map(id => productCard(byId[id])).join('')}</div>
      </div>
    </section>

    <section class="band">
      <div class="wrap">
        <span class="eyebrow">The T-Roy's promise</span>
        <h2 style="max-width:640px">Straightforward pricing. Real medical oversight.</h2>
        <div class="promise-grid" style="margin-top:32px">
          <div class="promise"><h3>One price at every dose</h3><p>Your monthly price doesn't change when your provider adjusts your dose.</p></div>
          <div class="promise"><h3>Pay only if approved</h3><p>We hold your card at checkout and charge it only after a provider approves your prescription. Denied? You aren't charged.</p></div>
          <div class="promise"><h3>Care that continues</h3><p>Message your provider anytime, get dose check-ins, and pause, skip or cancel your plan from your dashboard.</p></div>
        </div>
      </div>
    </section>

    <section>
      <div class="wrap">
        <div class="section-head"><div><span class="eyebrow">How it works</span><h2>From cart to doorstep in four steps</h2></div></div>
        ${stepsHtml()}
      </div>
    </section>`;

  function stepsHtml() {
    return `<div class="steps">
      <div class="step"><h3>Choose your peptide</h3><p>Browse by goal and pick a one-time order, monthly plan or 3-month plan.</p></div>
      <div class="step"><h3>Complete your intake</h3><p>About 3 minutes: health history, medications, goals and ID. We'll confirm we serve your state.</p></div>
      <div class="step"><h3>Provider review</h3><p>A licensed provider reviews your intake, usually within 24 hours, and may message you with questions.</p></div>
      <div class="step"><h3>Ships to your door</h3><p>A licensed pharmacy compounds and ships your order cold-packed with supplies and dosing guides.</p></div>
    </div>`;
  }

  views.shop = (q) => {
    const cat = q.get('cat') || 'all';
    const term = (q.get('q') || '').toLowerCase();
    const list = PRODUCTS.filter(p => (cat === 'all' || p.cat === cat) && (!term || (p.name + p.short).toLowerCase().includes(term)));
    return `<div class="wrap page-head"><span class="eyebrow">Shop</span><h1>${cat === 'all' ? 'All peptides' : CATS[cat].name}</h1><p class="muted">Every product requires a provider consult. Starting prices reflect the 3-month plan.</p></div>
    <section style="padding-top:16px"><div class="wrap shop-layout">
      <aside class="filters">
        <input class="search" type="search" placeholder="Search peptides…" value="${esc(q.get('q') || '')}" id="shopSearch">
        <h4>Goal</h4>
        <button class="filter-btn ${cat === 'all' ? 'active' : ''}" data-cat="all">All <span>${PRODUCTS.length}</span></button>
        ${Object.entries(CATS).map(([k, c]) => `<button class="filter-btn ${cat === k ? 'active' : ''}" data-cat="${k}">${c.name} <span>${PRODUCTS.filter(p => p.cat === k).length}</span></button>`).join('')}
        <div class="callout callout-info" style="margin-top:18px">Use code <strong>STACK15</strong> for 15% off when you order two or more protocols.</div>
      </aside>
      <div>${list.length ? `<div class="grid-products">${list.map(productCard).join('')}</div>` : `<div class="empty"><div class="big">🔍</div>No peptides match that search.</div>`}</div>
    </div></section>`;
  };

  views.product = (q, id) => {
    const p = byId[id];
    if (!p) return views.notfound();
    const related = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 3);
    return `<section style="padding-top:40px"><div class="wrap pd-grid">
      <div class="pd-visual" style="${tint(p.color)}">${vial(p.color, p.name)}</div>
      <div>
        <a href="#/shop?cat=${p.cat}" class="small muted" style="text-decoration:none">← ${CATS[p.cat].name}</a>
        <div class="p-meta" style="margin-top:14px"><span class="tag tag-rx">℞ Prescription required</span><span class="tag">${esc(p.format)}</span>${p.alt ? `<span class="tag">${esc(p.alt)}</span>` : ''}</div>
        <h1 style="font-size:clamp(2rem,4vw,3rem)">${esc(p.name)}</h1>
        <p class="muted" style="font-size:1.08rem">${esc(p.short)}</p>
        <div class="plan-options" id="plans">
          ${PLANS.map((pl, i) => {
            const mo = p.price * (1 - pl.disc);
            return `<label class="plan ${i === 1 ? 'sel' : ''}"><span class="pl-left"><input type="radio" name="plan" value="${pl.id}" ${i === 1 ? 'checked' : ''}><span><strong>${pl.label}</strong><br><span class="small muted">${pl.note}</span></span></span>
            <span style="text-align:right"><strong>${money(mo)}</strong><span class="small muted">/mo</span>${pl.disc ? `<br><span class="save">Save ${Math.round(pl.disc * 100)}%</span>` : ''}</span></label>`;
          }).join('')}
        </div>
        <button class="btn btn-accent btn-block" id="pdAdd">Add to cart &amp; start intake</button>
        <div class="callout callout-ok">✓ Your card is only charged if a provider approves your prescription.</div>
        <ul class="pd-list">
          <li><span>What you get</span><span>${esc(p.supply)}</span></li>
          <li><span>Typical schedule</span><span>${esc(p.schedule)}</span></li>
          <li><span>Included</span><span>Provider consult, supplies, cold-pack shipping</span></li>
          <li><span>Ships in</span><span>3–5 business days after approval</span></li>
        </ul>
        <details class="acc"><summary>Who is this for?</summary><p>Adults 18+ whose provider decides ${esc(p.name)} fits their goals and health history. Your provider sets the final dose and schedule.</p></details>
        <details class="acc"><summary>Who should not use it?</summary><p>People who are pregnant or breastfeeding, have an active cancer or certain other conditions, or take medications that interact. The intake screens for these.</p></details>
        <details class="acc"><summary>Possible side effects</summary><p>Injection-site redness, headache, nausea or flushing are the most commonly reported. Your provider will review risks with you. Placeholder copy; final safety info comes from the pharmacy and legal review.</p></details>
        <details class="acc"><summary>Is this FDA-approved?</summary><p>Compounded medications are prepared by a licensed pharmacy for an individual patient and are not reviewed or approved by the FDA for safety or effectiveness.</p></details>
      </div>
    </div></section>
    ${related.length ? `<section style="padding-top:0"><div class="wrap"><h2>Often paired with</h2><div class="grid-products">${related.map(productCard).join('')}</div></div></section>` : ''}`;
  };

  function totals() {
    const sub = S.cart.reduce((a, i) => a + linePrice(i), 0);
    const anySub = S.cart.some(i => i.plan !== 'once');
    const visit = S.cart.length ? (anySub ? 0 : VISIT_FEE) : 0;
    let disc = 0;
    if (S.promo && PROMOS[S.promo]) { const pr = PROMOS[S.promo]; disc = pr.type === 'flat' ? Math.min(pr.amt, sub) : sub * pr.amt; }
    const ship = 0;
    return { sub, visit, disc, ship, total: Math.max(0, sub + visit - disc + ship) };
  }

  function summaryHtml(cta) {
    const t = totals();
    return `<aside class="summary"><h3>Order summary</h3>
      ${S.cart.map(i => `<div class="sum-line"><span>${esc(byId[i.id].name)} × ${i.qty}<br><span class="small muted">${planById[i.plan].label}</span></span><span>${money(linePrice(i))}</span></div>`).join('')}
      <div class="sum-line" style="margin-top:8px"><span>Provider consult</span><span>${t.visit ? money(t.visit) : '<span style="color:var(--ok)">Included</span>'}</span></div>
      <div class="sum-line"><span>Cold-pack shipping</span><span style="color:var(--ok)">Free</span></div>
      ${t.disc ? `<div class="sum-line" style="color:var(--ok)"><span>${esc(PROMOS[S.promo].label)} (${S.promo})</span><span>−${money(t.disc)}</span></div>` : ''}
      <div class="sum-line sum-total"><span>Due if approved</span><span>${money(t.total)}</span></div>
      <p class="small muted" style="margin:8px 0 16px">Nothing is charged until a provider approves your prescription.</p>
      ${cta || ''}</aside>`;
  }

  views.cart = () => {
    if (!S.cart.length) return `<div class="wrap page-head"><h1>Your cart</h1></div><div class="wrap"><div class="empty"><div class="big">🛒</div><p>Your cart is empty.</p><a href="#/shop" class="btn btn-accent">Shop peptides</a></div></div>`;
    return `<div class="wrap page-head"><h1>Your cart</h1></div>
    <section style="padding-top:12px"><div class="wrap two-col">
      <div>
        ${S.cart.map((i, idx) => { const p = byId[i.id]; return `<div class="cart-item">
          <div class="cart-thumb" style="${tint(p.color)}">${vial(p.color, p.name)}</div>
          <div><strong>${esc(p.name)}</strong> <span class="tag tag-rx" style="margin-left:4px">℞</span><br>
            <select data-plan="${idx}" style="margin:6px 0;padding:6px 8px;border-radius:8px;border:1px solid var(--line);font:inherit;font-size:.85rem">${PLANS.map(pl => `<option value="${pl.id}" ${pl.id === i.plan ? 'selected' : ''}>${pl.label}${pl.disc ? ` (save ${Math.round(pl.disc * 100)}%)` : ''}</option>`).join('')}</select><br>
            <span class="qty"><button data-dec="${idx}" aria-label="Decrease">−</button><span>${i.qty}</span><button data-inc="${idx}" aria-label="Increase">+</button></span>
            <button class="btn-link" data-rm="${idx}" style="margin-left:12px">Remove</button></div>
          <div style="text-align:right"><strong>${money(linePrice(i))}</strong><br><span class="small muted">${planById[i.plan].months > 1 ? 'per 3 months' : i.plan === 'once' ? 'one time' : 'per month'}</span></div>
        </div>`; }).join('')}
        <div class="promo-row"><input id="promoInput" placeholder="Promo code" value="${esc(S.promo || '')}"><button class="btn btn-ghost btn-sm" id="applyPromo">Apply</button></div>
        <p class="small muted">Try <strong>TROY50</strong> ($50 off first order) or <strong>STACK15</strong> (15% off).</p>
      </div>
      ${summaryHtml(`<a href="#/intake" class="btn btn-accent btn-block">Continue to health intake →</a>`)}
    </div></section>`;
  };

  // ----- Intake (multi-step) -----
  const INTAKE_STEPS = ['Account', 'Eligibility', 'Health history', 'Goals', 'ID & consent', 'Review'];
  let intakeStep = 0;
  let draft = {};
  function intakeView() {
    if (!S.cart.length) return `<div class="wrap"><div class="empty"><div class="big">📋</div><p>Add a peptide to your cart to start your intake.</p><a class="btn btn-accent" href="#/shop">Shop peptides</a></div></div>`;
    draft = Object.assign({ conditions: [], goals: [] }, S.intake || {}, draft);
    const st = intakeStep;
    const prog = INTAKE_STEPS.map((_, i) => `<span class="${i <= st ? 'on' : ''}"></span>`).join('');
    let body = '';
    if (st === 0) body = `
      <h2>Create your account</h2><p class="muted">This connects you with your licensed provider. About 3 minutes total.</p>
      <div class="row2"><div class="field"><label>First name</label><input name="first" value="${esc(draft.first || '')}" required></div><div class="field"><label>Last name</label><input name="last" value="${esc(draft.last || '')}" required></div></div>
      <div class="field"><label>Email</label><input type="email" name="email" value="${esc(draft.email || '')}" required></div>
      <div class="row2"><div class="field"><label>Mobile phone</label><input type="tel" name="phone" value="${esc(draft.phone || '')}" placeholder="(555) 555-5555" required></div><div class="field"><label>Password</label><input type="password" name="pw" placeholder="Demo: any value" required></div></div>
      <label class="check"><input type="checkbox" name="sms" ${draft.sms ? 'checked' : ''}> Text me order and dosing reminders</label>`;
    if (st === 1) body = `
      <h2>Let's confirm eligibility</h2><p class="muted">We need your date of birth and the state you'll receive your medication in.</p>
      <div class="row2"><div class="field"><label>Date of birth</label><input type="date" name="dob" value="${esc(draft.dob || '')}" required></div>
      <div class="field"><label>State</label><select name="state" required><option value="">Select…</option>${STATES.map(s => `<option ${draft.state === s ? 'selected' : ''}>${s}</option>`).join('')}</select><span class="hint">Demo: AR, LA and MS show the "not available" message.</span></div></div>
      <div class="row2"><div class="field"><label>Sex assigned at birth</label><select name="sex" required><option value="">Select…</option>${['Female', 'Male', 'Intersex'].map(s => `<option ${draft.sex === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
      <div class="field"><label>Height / weight</label><div style="display:flex;gap:8px"><input name="height" placeholder="5'10&quot;" value="${esc(draft.height || '')}" style="flex:1"><input name="weight" placeholder="lbs" value="${esc(draft.weight || '')}" style="flex:1"></div></div></div>
      <div id="eligMsg"></div>`;
    if (st === 2) {
      const conds = ['Active or past cancer', 'Heart disease', 'Diabetes', 'Kidney disease', 'Liver disease', 'Thyroid disorder', 'Pancreatitis', 'Pregnant or breastfeeding', 'None of these'];
      body = `<h2>Health history</h2><p class="muted">Your provider uses this to decide what's safe for you.</p>
      <span class="label">Do any of these apply to you?</span>
      <div class="chip-group" data-chips="conditions">${conds.map(c => `<button type="button" class="chip ${draft.conditions.includes(c) ? 'sel' : ''}" data-v="${c}">${c}</button>`).join('')}</div>
      <div class="field"><label>Current medications &amp; supplements</label><textarea name="meds" rows="3" placeholder="Include doses, or write 'none'">${esc(draft.meds || '')}</textarea></div>
      <div class="field"><label>Allergies</label><input name="allergies" value="${esc(draft.allergies || '')}" placeholder="Write 'none' if none"></div>
      <div class="row2"><div class="field"><label>Used peptides before?</label><select name="prior"><option value="">Select…</option>${['No', 'Yes, under a provider', 'Yes, on my own'].map(s => `<option ${draft.prior === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
      <div class="field"><label>Recent labs (last 12 months)?</label><select name="labs"><option value="">Select…</option>${['No', 'Yes, I can upload them', 'Order labs for me'].map(s => `<option ${draft.labs === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div></div>`;
    }
    if (st === 3) {
      const goals = ['Injury recovery', 'Joint comfort', 'Better sleep', 'More energy', 'Lean muscle', 'Fat loss', 'Skin & hair', 'Healthy aging', 'Libido', 'Focus'];
      body = `<h2>Your goals</h2><p class="muted">Pick everything that applies. Your provider tailors the protocol to these.</p>
      <div class="chip-group" data-chips="goals">${goals.map(c => `<button type="button" class="chip ${draft.goals.includes(c) ? 'sel' : ''}" data-v="${c}">${c}</button>`).join('')}</div>
      <div class="field"><label>Anything else your provider should know?</label><textarea name="notes" rows="4" placeholder="Training schedule, past injuries, what you've tried…">${esc(draft.notes || '')}</textarea></div>
      <div class="field"><label>Comfortable with self-injection?</label><select name="inject"><option value="">Select…</option>${['Yes', 'Not yet, send me a video guide', 'Prefer non-injectable options'].map(s => `<option ${draft.inject === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>`;
    }
    if (st === 4) body = `
      <h2>Verify your ID</h2><p class="muted">Licensed providers must confirm who they're treating.</p>
      <div class="upload ${draft.idUp ? 'done' : ''}" id="idUpload">${draft.idUp ? '✓ ID uploaded (demo)' : '📷 Tap to upload a photo of your driver\'s license or passport<br><span class="small muted">Demo: nothing is uploaded</span>'}</div>
      <div style="margin-top:20px">
        <label class="check"><input type="checkbox" name="c1" ${draft.c1 ? 'checked' : ''}> I consent to <a href="#/legal/telehealth" target="_blank">telehealth care</a> and confirm my answers are accurate.</label>
        <label class="check"><input type="checkbox" name="c2" ${draft.c2 ? 'checked' : ''}> I acknowledge the <a href="#/legal/privacy" target="_blank">Privacy &amp; HIPAA notice</a> and <a href="#/legal/terms" target="_blank">Terms</a>.</label>
        <label class="check"><input type="checkbox" name="c3" ${draft.c3 ? 'checked' : ''}> I understand compounded medications are not FDA-approved and my provider decides if a prescription is right for me.</label>
      </div>`;
    if (st === 5) body = `
      <h2>Review &amp; submit</h2><p class="muted">Check your details. Next you'll add shipping and payment, which is charged only if you're approved.</p>
      <ul class="pd-list">
        <li><span>Name</span><span>${esc((draft.first || '') + ' ' + (draft.last || ''))}</span></li>
        <li><span>Email</span><span>${esc(draft.email || '')}</span></li>
        <li><span>State</span><span>${esc(draft.state || '')}</span></li>
        <li><span>Conditions</span><span>${esc(draft.conditions.join(', ') || 'None')}</span></li>
        <li><span>Medications</span><span>${esc(draft.meds || '—')}</span></li>
        <li><span>Goals</span><span>${esc(draft.goals.join(', ') || '—')}</span></li>
        <li><span>Requesting</span><span>${S.cart.map(i => esc(byId[i.id].name)).join(', ')}</span></li>
      </ul>
      ${draft.conditions.some(c => /cancer|Pregnant/.test(c)) ? '<div class="callout callout-warn">Based on your answers, your provider may need more information or may decide a peptide isn\'t right for you. You won\'t be charged if you aren\'t approved.</div>' : ''}`;

    return `<section style="padding-top:40px"><div class="wrap intake-wrap">
      <div class="progress">${prog}</div>
      <div class="step-label"><span>Step ${st + 1} of ${INTAKE_STEPS.length}: ${INTAKE_STEPS[st]}</span><span>~${Math.max(1, 3 - Math.floor(st / 2))} min left</span></div>
      <form class="form-card" id="intakeForm" novalidate>${body}
        <div class="form-nav">${st ? '<button type="button" class="btn btn-ghost" id="iBack">← Back</button>' : '<a href="#/cart" class="btn btn-ghost">← Cart</a>'}
        <button class="btn btn-accent" type="submit">${st === INTAKE_STEPS.length - 1 ? 'Continue to checkout →' : 'Next →'}</button></div>
      </form></div></section>`;
  }
  views.intake = intakeView;

  function collectIntake(form) {
    $$('input,select,textarea', form).forEach(el => {
      if (!el.name || el.name === 'pw') return;
      draft[el.name] = el.type === 'checkbox' ? el.checked : el.value.trim();
    });
  }
  function validateIntake(form) {
    let ok = true;
    $$('.field', form).forEach(f => f.classList.remove('err'));
    $$('.errmsg', form).forEach(e => e.remove());
    const req = $$('[required]', form);
    req.forEach(el => {
      const bad = !el.value.trim() || (el.type === 'email' && !/^\S+@\S+\.\S+$/.test(el.value));
      if (bad) { ok = false; const f = el.closest('.field'); f.classList.add('err'); f.insertAdjacentHTML('beforeend', '<span class="errmsg">Required</span>'); }
    });
    if (intakeStep === 1 && ok) {
      const age = (Date.now() - new Date(draft.dob)) / 3.15576e10;
      const box = $('#eligMsg');
      if (age < 18) { box.innerHTML = '<div class="callout callout-warn">You must be 18 or older to use T-Roy\'s Peptides.</div>'; return false; }
      if (UNAVAILABLE_STATES.includes(draft.state)) { box.innerHTML = `<div class="callout callout-warn">We don't serve ${esc(draft.state)} yet. Leave your email and we'll let you know when we do.</div>`; return false; }
    }
    if (intakeStep === 2 && !draft.conditions.length) { toast('Select any conditions that apply, or "None of these"'); return false; }
    if (intakeStep === 4) {
      if (!draft.idUp) { toast('Upload your ID to continue'); return false; }
      if (!(draft.c1 && draft.c2 && draft.c3)) { toast('Please accept all three consents'); return false; }
    }
    return ok;
  }

  // ----- Checkout -----
  let payMethod = 'card';
  views.checkout = () => {
    if (!S.cart.length) { location.hash = '#/cart'; return ''; }
    if (!S.intake) { location.hash = '#/intake'; return ''; }
    const u = S.intake;
    return `<div class="wrap page-head"><span class="eyebrow">Final step</span><h1>Shipping &amp; payment</h1></div>
    <section style="padding-top:12px"><div class="wrap two-col">
      <form class="form-card" id="checkoutForm" novalidate>
        <h3>Shipping address</h3>
        <div class="field"><label>Street address</label><input name="addr1" required></div>
        <div class="field"><label>Apt, suite (optional)</label><input name="addr2"></div>
        <div class="row3"><div class="field"><label>City</label><input name="city" required></div><div class="field"><label>State</label><input name="st" value="${esc(u.state)}" readonly></div><div class="field"><label>ZIP</label><input name="zip" inputmode="numeric" maxlength="5" required></div></div>
        <p class="small muted">Must match the state you're licensed for. Cold-packed, ships 3–5 business days after approval. Signature not required.</p>
        <h3 style="margin-top:24px">Payment</h3>
        <div class="pay-tabs">${[['card', '💳 Card'], ['hsa', '🏥 HSA / FSA'], ['ach', '🏦 Bank (ACH)']].map(([k, l]) => `<button type="button" class="pay-tab ${payMethod === k ? 'sel' : ''}" data-pay="${k}">${l}</button>`).join('')}</div>
        <div class="callout callout-warn"><strong>Demo checkout.</strong> Don't enter real card or bank details. Use the test number below. Nothing is charged.</div>
        ${payMethod === 'ach'
          ? `<div class="row2"><div class="field"><label>Routing number</label><input value="000000000" readonly></div><div class="field"><label>Account number</label><input value="Demo account" readonly></div></div>`
          : `<div class="field"><label>Card number</label><input value="4242 4242 4242 4242" readonly></div>
             <div class="row2"><div class="field"><label>Expiry</label><input value="12 / 30" readonly></div><div class="field"><label>CVC</label><input value="123" readonly></div></div>
             ${payMethod === 'hsa' ? '<p class="small muted">We email an itemized receipt you can submit to your HSA/FSA administrator.</p>' : ''}`}
        <label class="check"><input type="checkbox" name="auth" required> I authorize T-Roy's Peptides to charge this payment method if my prescription is approved${S.cart.some(i => i.plan !== 'once') ? ', and on each renewal until I cancel' : ''}.</label>
        <button class="btn btn-accent btn-block" type="submit" style="margin-top:12px">Submit for provider review</button>
      </form>
      ${summaryHtml()}
    </div></section>`;
  };

  views.confirm = (q, id) => {
    const o = S.orders.find(x => x.id === id);
    if (!o) return views.notfound();
    return `<section><div class="wrap intake-wrap" style="text-align:center">
      <div style="font-size:3rem">✅</div>
      <h1>You're in the queue, ${esc(S.user ? S.user.first : '')}.</h1>
      <p class="muted" style="font-size:1.1rem">Order <strong>${o.id}</strong> went to a licensed provider for review. We'll email and text you when there's a decision, usually within 24 hours.</p>
      <div class="panel" style="text-align:left;margin-top:28px">${timelineHtml(o.status)}</div>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap"><a href="#/account" class="btn btn-primary">Go to my dashboard</a><a href="#/admin" class="btn btn-ghost">See it in the provider console →</a></div>
    </div></section>`;
  };

  const FLOW = ['review', 'approved', 'shipped', 'delivered'];
  function timelineHtml(status) {
    const labels = ['Provider review', 'Approved & charged', 'Shipped', 'Delivered'];
    if (status === 'denied') return `<div class="callout callout-warn"><strong>Not approved.</strong> Your provider decided this isn't right for you. Your card was not charged. See Messages for details.</div>`;
    const idx = FLOW.indexOf(status);
    return `<div class="timeline"><div class="tl done"><div class="dot"></div>Intake submitted</div>${labels.map((l, i) => `<div class="tl ${i < idx || (i === idx && status === 'delivered') ? 'done' : i === idx ? 'now' : ''}"><div class="dot"></div>${l}</div>`).join('')}</div>`;
  }
  const statusPill = s => `<span class="status s-${s}">${{ review: 'In review', approved: 'Approved', shipped: 'Shipped', delivered: 'Delivered', denied: 'Not approved', active: 'Active', paused: 'Paused', cancelled: 'Cancelled' }[s] || s}</span>`;

  // ----- Patient dashboard -----
  let dashTab = 'overview';
  views.account = () => {
    if (!S.user) return `<section><div class="wrap intake-wrap"><div class="form-card">
      <h2>Log in</h2><p class="muted">Demo: log in with any email to see a sample patient dashboard.</p>
      <form id="loginForm"><div class="field"><label>Email</label><input type="email" name="email" required placeholder="you@example.com"></div>
      <div class="field"><label>Password</label><input type="password" name="pw" required></div>
      <button class="btn btn-primary btn-block">Log in</button></form>
      <p class="small muted" style="margin-top:16px">New here? <a href="#/shop">Choose a peptide</a> to create your account during intake.</p></div></div></section>`;
    const mine = S.orders.filter(o => !o.demo);
    const subs = mine.flatMap(o => o.items.filter(i => i.plan !== 'once').map(i => ({ ...i, order: o.id, sstatus: i.sstatus || (o.status === 'denied' ? 'cancelled' : 'active') })));
    const tabs = [['overview', '🏠 Overview'], ['orders', '📦 Orders'], ['subs', '🔁 Subscriptions'], ['messages', '💬 Messages'], ['dosing', '📅 Dosing calendar'], ['docs', '📄 Receipts & documents'], ['profile', '👤 Profile']];
    let body = '';
    const latest = mine[0];
    if (dashTab === 'overview') body = `
      <div class="panel"><div class="panel-head"><h3>Hi ${esc(S.user.first)} 👋</h3>${latest ? statusPill(latest.status) : ''}</div>
      ${latest ? `<p class="muted">Latest order ${latest.id}: ${latest.items.map(i => esc(byId[i.id].name)).join(', ')}</p>${timelineHtml(latest.status)}` : '<p class="muted">No orders yet. <a href="#/shop">Shop peptides</a></p>'}</div>
      <div class="kpis" style="grid-template-columns:repeat(3,1fr)">
        <div class="kpi"><div class="k-label">Active plans</div><div class="k-val">${subs.filter(s => s.sstatus === 'active').length}</div></div>
        <div class="kpi"><div class="k-label">Next refill</div><div class="k-val" style="font-size:1.3rem">${subs.length ? new Date(Date.now() + 26 * 864e5).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '—'}</div></div>
        <div class="kpi"><div class="k-label">Doses logged</div><div class="k-val">${S.taken.length}</div></div>
      </div>
      <div class="panel"><h3>Quick actions</h3><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn-ghost btn-sm" data-tab="messages">Message my provider</button><button class="btn btn-ghost btn-sm" data-tab="dosing">Log today's dose</button><a href="#/shop" class="btn btn-ghost btn-sm">Add a protocol</a><button class="btn btn-ghost btn-sm" data-tab="subs">Manage plans</button></div></div>`;
    if (dashTab === 'orders') body = `<div class="panel"><div class="panel-head"><h3>Orders</h3></div>${mine.length ? mine.map(o => `<div style="border-bottom:1px solid var(--line);padding:16px 0"><div class="panel-head" style="margin:0"><strong>${o.id}</strong>${statusPill(o.status)}</div><p class="small muted" style="margin:4px 0">${new Date(o.created).toLocaleDateString()} · ${o.items.map(i => `${esc(byId[i.id].name)} (${planById[i.plan].label})`).join(', ')} · ${money(o.total)}</p>${timelineHtml(o.status)}${o.status === 'shipped' ? '<p class="small">Tracking: <a href="#/account">1Z999AA10123456784</a> (demo)</p>' : ''}</div>`).join('') : '<div class="empty">No orders yet.</div>'}</div>`;
    if (dashTab === 'subs') body = `<div class="panel"><div class="panel-head"><h3>Subscriptions</h3></div>${subs.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Protocol</th><th>Plan</th><th>Status</th><th>Next ship</th><th></th></tr></thead><tbody>${subs.map(s => `<tr><td><strong>${esc(byId[s.id].name)}</strong></td><td>${planById[s.plan].label}</td><td>${statusPill(s.sstatus)}</td><td>${s.sstatus === 'active' ? new Date(Date.now() + 26 * 864e5).toLocaleDateString() : '—'}</td><td style="white-space:nowrap">${s.sstatus === 'cancelled' ? '' : `<button class="btn-link" data-sub="${s.order}|${s.id}|skip">Skip</button> · <button class="btn-link" data-sub="${s.order}|${s.id}|${s.sstatus === 'paused' ? 'resume' : 'pause'}">${s.sstatus === 'paused' ? 'Resume' : 'Pause'}</button> · <button class="btn-link" style="color:var(--bad)" data-sub="${s.order}|${s.id}|cancel">Cancel</button>`}</td></tr>`).join('')}</tbody></table></div>` : '<div class="empty">No subscriptions. Choose a monthly or 3-month plan at checkout to save up to 18%.</div>'}</div>`;
    if (dashTab === 'messages') body = `<div class="panel"><div class="panel-head"><h3>Care team</h3><span class="small muted">Replies within 1 business day</span></div>
      <div class="msg-list" id="msgList">${S.messages.map(m => `<div class="msg ${m.from}"><div class="who">${esc(m.who)} · ${new Date(m.t).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</div>${esc(m.text)}</div>`).join('')}</div>
      <form class="msg-form" id="msgForm"><input name="m" placeholder="Write a message to your provider…" autocomplete="off"><button class="btn btn-primary btn-sm">Send</button></form></div>`;
    if (dashTab === 'dosing') {
      const now = new Date(), y = now.getFullYear(), m = now.getMonth();
      const first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
      let cells = ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => `<div class="hd">${d}</div>`).join('') + '<div style="visibility:hidden"></div>'.repeat(first);
      for (let d = 1; d <= days; d++) {
        const key = `${y}-${m + 1}-${d}`, dow = new Date(y, m, d).getDay();
        const isDose = dow >= 1 && dow <= 5;
        cells += `<div class="${isDose ? (S.taken.includes(key) ? 'taken' : 'dose') : ''} ${d === now.getDate() ? 'today' : ''}" ${isDose ? `data-day="${key}" style="cursor:pointer"` : ''}>${d}</div>`;
      }
      body = `<div class="panel"><div class="panel-head"><h3>${now.toLocaleString('en-US', { month: 'long', year: 'numeric' })}</h3><span class="small muted">💉 scheduled · ✓ logged (tap a day)</span></div><div class="cal">${cells}</div></div>
      <div class="panel"><h3>Dosing guides</h3><p class="muted">Step-by-step videos: reconstitution, drawing up a dose, injection-site rotation, storage. (Placeholder links.)</p><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn-ghost btn-sm">▶ Mixing your vial</button><button class="btn btn-ghost btn-sm">▶ Subcutaneous injection</button><button class="btn btn-ghost btn-sm">▶ Storage &amp; travel</button></div></div>`;
    }
    if (dashTab === 'docs') body = `<div class="panel"><h3>Receipts &amp; documents</h3>${mine.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Document</th><th>Date</th><th></th></tr></thead><tbody>${mine.map(o => `<tr><td>Itemized receipt, ${o.id} (HSA/FSA)</td><td>${new Date(o.created).toLocaleDateString()}</td><td><button class="btn-link" data-print="${o.id}">View / print</button></td></tr>`).join('')}<tr><td>Telehealth consent (signed)</td><td>${new Date(mine[mine.length - 1].created).toLocaleDateString()}</td><td><a class="btn-link" href="#/legal/telehealth">View</a></td></tr></tbody></table></div>` : '<div class="empty">Documents appear here after your first order.</div>'}</div>`;
    if (dashTab === 'profile') body = `<div class="panel"><h3>Profile</h3><ul class="pd-list"><li><span>Name</span><span>${esc(S.user.first + ' ' + (S.user.last || ''))}</span></li><li><span>Email</span><span>${esc(S.user.email)}</span></li><li><span>State</span><span>${esc(S.user.state || '—')}</span></li><li><span>Text reminders</span><span>${S.user.sms ? 'On' : 'Off'}</span></li><li><span>Payment method</span><span>Visa •••• 4242 (demo)</span></li></ul>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn-ghost btn-sm" id="logout">Log out</button><button class="btn btn-danger btn-sm" id="resetDemo">Reset demo data</button></div></div>`;
    return `<div class="wrap page-head"><span class="eyebrow">Patient portal</span><h1>My account</h1></div>
    <section style="padding-top:12px"><div class="wrap dash"><nav class="side-nav">${tabs.map(([k, l]) => `<button data-tab="${k}" class="${dashTab === k ? 'active' : ''}">${l}${k === 'messages' && S.messages.length ? ` <span class="cart-count" style="margin-left:auto">${S.messages.length}</span>` : ''}</button>`).join('')}</nav><div>${body}</div></div></section>`;
  };

  // ----- Admin / provider console -----
  let adminTab = 'queue';
  views.admin = () => {
    const o = S.orders;
    const approvedRev = o.filter(x => ['approved', 'shipped', 'delivered'].includes(x.status)).reduce((a, x) => a + x.total, 0);
    const decided = o.filter(x => x.status !== 'review');
    const rate = decided.length ? Math.round(100 * decided.filter(x => x.status !== 'denied').length / decided.length) : 0;
    const tabs = [['queue', '🩺 Provider queue'], ['orders', '📦 All orders'], ['catalog', '🧪 Products & pricing'], ['promos', '🏷️ Promo codes'], ['reports', '📊 Reports']];
    let body = '';
    if (adminTab === 'queue') {
      const q = o.filter(x => x.status === 'review');
      body = `<div class="panel"><div class="panel-head"><h3>Intakes awaiting review</h3><span class="small muted">${q.length} pending</span></div>
      ${q.length ? q.map(x => `<div style="border:1px solid var(--line);border-radius:12px;padding:16px;margin-bottom:12px">
        <div class="panel-head" style="margin-bottom:6px"><strong>${x.id} · ${esc(x.patient)} (${x.state})</strong><span class="small muted">${new Date(x.created).toLocaleString()}</span></div>
        <p class="small" style="margin:0 0 10px">${x.items.map(i => `${esc(byId[i.id].name)}, ${planById[i.plan].label}`).join(' · ')} · <strong>${money(x.total)}</strong> held on card</p>
        ${x.intake ? `<p class="small muted" style="margin:0 0 10px">Conditions: ${esc(x.intake.conditions.join(', '))} · Meds: ${esc(x.intake.meds || '—')} · Goals: ${esc(x.intake.goals.join(', ') || '—')}</p>` : '<p class="small muted" style="margin:0 0 10px">Conditions: None · Meds: none · Goals: recovery, sleep (sample data)</p>'}
        <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-ok btn-sm" data-decide="${x.id}|approved">Approve &amp; e-prescribe</button><button class="btn btn-ghost btn-sm" data-decide="${x.id}|info">Request info</button><button class="btn btn-danger btn-sm" data-decide="${x.id}|denied">Deny (release hold)</button></div></div>`).join('') : '<div class="empty"><div class="big">🎉</div>Queue is clear.</div>'}</div>`;
    }
    if (adminTab === 'orders') body = `<div class="panel"><div class="panel-head"><h3>All orders</h3><span class="small muted">Pharmacy sync: on (demo)</span></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Order</th><th>Patient</th><th>Items</th><th>Total</th><th>Status</th><th>Action</th></tr></thead><tbody>
      ${o.map(x => `<tr><td><strong>${x.id}</strong><br><span class="small muted">${new Date(x.created).toLocaleDateString()}</span></td><td>${esc(x.patient)}<br><span class="small muted">${x.state}</span></td><td class="small">${x.items.map(i => esc(byId[i.id].name)).join(', ')}</td><td>${money(x.total)}</td><td>${statusPill(x.status)}</td><td>${x.status === 'approved' ? `<button class="btn-link" data-decide="${x.id}|shipped">Mark shipped</button>` : x.status === 'shipped' ? `<button class="btn-link" data-decide="${x.id}|delivered">Mark delivered</button>` : x.status === 'review' ? `<button class="btn-link" data-atab="queue">Review</button>` : '—'}</td></tr>`).join('')}
      </tbody></table></div></div>`;
    if (adminTab === 'catalog') body = `<div class="panel"><div class="panel-head"><h3>Products &amp; pricing</h3><button class="btn btn-primary btn-sm" onclick="this.textContent='Demo only'">+ Add product</button></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Product</th><th>Category</th><th>Format</th><th>Base / mo</th><th>Monthly (−10%)</th><th>3-mo (−18%)</th><th>Live</th></tr></thead><tbody>
      ${PRODUCTS.map(p => `<tr><td><strong>${esc(p.name)}</strong></td><td>${CATS[p.cat].name}</td><td>${esc(p.format)}</td><td>${money(p.price)}</td><td>${money(p.price * 0.9)}</td><td>${money(p.price * 0.82 * 3)}</td><td><input type="checkbox" checked aria-label="Live"></td></tr>`).join('')}
      </tbody></table></div><p class="small muted" style="margin-top:12px">Turning a product off hides it from the store right away. Useful when a peptide's compounding status changes.</p></div>`;
    if (adminTab === 'promos') body = `<div class="panel"><h3>Promo codes</h3><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Code</th><th>Discount</th><th>Rules</th><th>Uses</th></tr></thead><tbody>
      <tr><td><strong>TROY50</strong></td><td>$50 off</td><td>First order only</td><td>212</td></tr><tr><td><strong>STACK15</strong></td><td>15% off</td><td>2+ protocols</td><td>87</td></tr><tr><td><strong>REFER25</strong></td><td>$25 credit</td><td>Referral, both sides</td><td>41</td></tr></tbody></table></div></div>`;
    if (adminTab === 'reports') {
      const byProd = {}; o.forEach(x => x.items.forEach(i => { byProd[i.id] = (byProd[i.id] || 0) + linePrice(i); }));
      const rows = Object.entries(byProd).sort((a, b) => b[1] - a[1]); const max = rows.length ? rows[0][1] : 1;
      body = `<div class="panel"><h3>Revenue by product (all orders)</h3>${rows.map(([id, v]) => `<div style="display:grid;grid-template-columns:170px 1fr 80px;gap:12px;align-items:center;margin:10px 0;font-size:.9rem"><span>${esc(byId[id].name)}</span><span style="height:12px;border-radius:6px;background:var(--sand);overflow:hidden"><span style="display:block;height:100%;width:${(100 * v / max).toFixed(0)}%;background:var(--accent)"></span></span><span style="text-align:right">${money(v)}</span></div>`).join('')}
      <p class="small muted" style="margin-top:16px">Production version: export to CSV, with QuickBooks sync for sales, refunds and fees.</p></div>`;
    }
    return `<div class="wrap page-head"><span class="eyebrow">Back office (demo, no login)</span><h1>Admin &amp; provider console</h1></div>
    <section style="padding-top:12px"><div class="wrap">
      <div class="kpis">
        <div class="kpi"><div class="k-label">Pending review</div><div class="k-val">${o.filter(x => x.status === 'review').length}</div><div class="k-sub">avg 6 hr to decision</div></div>
        <div class="kpi"><div class="k-label">Approved revenue</div><div class="k-val">${money(approvedRev)}</div><div class="k-sub">charged after approval</div></div>
        <div class="kpi"><div class="k-label">Approval rate</div><div class="k-val">${rate}%</div><div class="k-sub">${decided.length} decided</div></div>
        <div class="kpi"><div class="k-label">Orders</div><div class="k-val">${o.length}</div><div class="k-sub">${o.filter(x => x.items.some(i => i.plan !== 'once')).length} with subscriptions</div></div>
      </div>
      <div class="dash"><nav class="side-nav">${tabs.map(([k, l]) => `<button data-atab="${k}" class="${adminTab === k ? 'active' : ''}">${l}</button>`).join('')}</nav><div>${body}</div></div>
    </div></section>`;
  };

  views.how = () => `<div class="wrap page-head"><span class="eyebrow">How it works</span><h1>Simple, supervised, delivered.</h1><p class="muted" style="max-width:620px">T-Roy's connects you with independent licensed providers and licensed U.S. compounding pharmacies. Everything happens online, and you pay cash at one transparent price.</p></div>
    <section style="padding-top:20px"><div class="wrap">${stepsHtml()}
    <div class="two-col" style="margin-top:48px">
      <div><h2>What you pay</h2><ul class="pd-list">
        <li><span>Provider consult</span><span>$${VISIT_FEE} (free with any subscription)</span></li>
        <li><span>Medication</span><span>Flat monthly price at every dose</span></li>
        <li><span>Shipping &amp; supplies</span><span>Free, cold-packed</span></li>
        <li><span>Payment methods</span><span>Card, HSA/FSA, ACH</span></li>
        <li><span>If not approved</span><span>$0, card hold released</span></li></ul></div>
      <div class="panel"><h3>Ready?</h3><p class="muted">Pick a peptide and you'll be in front of a provider in about 3 minutes.</p><a href="#/shop" class="btn btn-accent btn-block">Shop peptides</a></div>
    </div></div></section>`;

  views.about = () => `<div class="wrap page-head"><span class="eyebrow">About</span><h1>Built by people who use this stuff.</h1><p class="muted" style="max-width:640px">T-Roy's Peptides started from one frustration: good peptide care was either buried in pricey clinics or sold in gray-market vials with no oversight. We built a cash-pay portal with real providers, licensed pharmacies and honest pricing.</p></div>
    <section style="padding-top:20px"><div class="wrap"><h2>Our providers</h2><p class="muted">Placeholder bios. Replace with your actual medical team.</p>
    <div class="providers">
      <div class="provider"><div class="avatar" style="background:#2a4f7f">TR</div><div><strong>T-Roy</strong><br><span class="small muted">Founder</span><p>Placeholder: founder story, background and why T-Roy's exists.</p></div></div>
      <div class="provider"><div class="avatar" style="background:#2f7d5b">AR</div><div><strong>Dr. A. Rivera, MD</strong><br><span class="small muted">Medical Director (placeholder)</span><p>Board-certified internal medicine. Oversees protocols and provider training.</p></div></div>
      <div class="provider"><div class="avatar" style="background:#c9822f">JN</div><div><strong>J. Nguyen, PharmD</strong><br><span class="small muted">Pharmacy partner lead (placeholder)</span><p>Manages the 503A pharmacy network, quality testing and cold-chain shipping.</p></div></div>
    </div></div></section>`;

  const FAQS = [
    ['Do I need a prescription?', 'Yes. Every product is prescription-only. You complete an online intake and an independent licensed provider decides whether a prescription is right for you.'],
    ['When is my card charged?', 'At checkout we hold your card for the order total. It\'s charged only after a provider approves. If you aren\'t approved, the hold is released and you pay nothing.'],
    ['Do you take insurance?', 'No. T-Roy\'s is cash pay. You can use an HSA or FSA card, and we provide itemized receipts.'],
    ['Where do the peptides come from?', 'From licensed U.S. 503A compounding pharmacies that prepare each order for the individual patient.'],
    ['How fast will it ship?', 'Most orders ship 3–5 business days after approval, cold-packed with supplies and dosing instructions.'],
    ['Can I pause or cancel?', 'Yes. Pause, skip or cancel any subscription from your dashboard at any time.'],
    ['Which states do you serve?', 'Most U.S. states. The intake checks your state before you pay.'],
    ['Are these FDA-approved?', 'Compounded medications are not reviewed or approved by the FDA for safety or effectiveness. Your provider will discuss benefits and risks with you.']
  ];
  views.faq = () => `<div class="wrap page-head"><span class="eyebrow">FAQ</span><h1>Questions, answered.</h1></div>
    <section style="padding-top:12px"><div class="wrap" style="max-width:820px">${FAQS.map(([q, a]) => `<details class="acc"><summary>${q}</summary><p>${a}</p></details>`).join('')}
    <div class="panel" style="margin-top:32px"><h3>Still have questions?</h3><p class="muted">support@troyspeptides.example · (555) 010-7697 · Mon–Fri 9–6 ET</p></div></div></section>`;

  const LEGAL = {
    telehealth: ['Consent to telehealth', 'Placeholder text pending legal review. This page will describe how telehealth works, its benefits and limits, how providers are licensed by state, emergency guidance (call 911), and the patient\'s right to decline or revoke consent.'],
    privacy: ['Privacy & HIPAA notice', 'Placeholder text pending legal review. This page will describe what health information is collected, how it\'s used and protected, who it\'s shared with (providers, pharmacies, payment processors), patient rights under HIPAA, and marketing opt-outs.'],
    terms: ['Terms & conditions', 'Placeholder text pending legal review. This page will cover eligibility (18+, served states), the independent-provider relationship, subscription and auto-renewal terms, acceptable use, disclaimers and limitation of liability.'],
    refunds: ['Refunds & cancellations', 'Placeholder text pending legal review. Typical terms: no charge if not approved; subscriptions can be cancelled anytime before the next renewal; compounded medications can\'t be returned once dispensed; damaged or lost shipments are replaced.']
  };
  views.legal = (q, k) => { const l = LEGAL[k]; if (!l) return views.notfound(); return `<div class="wrap page-head legal"><span class="eyebrow">Legal</span><h1>${l[0]}</h1><div class="callout callout-warn">Draft placeholder, not final legal language.</div><p>${l[1]}</p></div>`; };

  views.notfound = () => `<div class="wrap"><div class="empty"><div class="big">🧭</div><h2>Page not found</h2><a href="#/" class="btn btn-primary">Back home</a></div></div>`;

  // ---------- Router ----------
  function route() {
    const raw = location.hash.slice(1) || '/';
    const [path, qs] = raw.split('?');
    const q = new URLSearchParams(qs || '');
    const parts = path.split('/').filter(Boolean);
    const name = parts[0] || 'home';
    const fn = views[name] || views.notfound;
    if (name !== 'intake') { /* keep intake step when re-rendering intake only */ }
    app.innerHTML = fn(q, parts[1]);
    $$('.main-nav a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#/' + (parts[0] || '')));
    $('.main-nav').classList.remove('open');
    if (!route._keepScroll) window.scrollTo(0, 0);
    route._keepScroll = false;
    document.title = (name === 'home' ? '' : (name.charAt(0).toUpperCase() + name.slice(1)) + ' | ') + "T-Roy's Peptides";
  }
  function rerender() { route._keepScroll = true; route(); }

  // ---------- Events ----------
  document.addEventListener('click', e => {
    const t = e.target.closest('button, a, .plan, .upload, [data-day]');
    if (!t) return;
    if (t.dataset.copy) { try { navigator.clipboard.writeText(t.dataset.copy); } catch (err) {} S.promo = t.dataset.copy; save(); toast(`Code ${t.dataset.copy} copied and applied`); return; }
    if (t.dataset.add) { addToCart(t.dataset.add); return; }
    if (t.classList.contains('nav-toggle')) { const n = $('.main-nav'); n.classList.toggle('open'); t.setAttribute('aria-expanded', n.classList.contains('open')); return; }
    if (t.dataset.cat) { const s = $('#shopSearch'); location.hash = '#/shop?cat=' + t.dataset.cat + (s && s.value ? '&q=' + encodeURIComponent(s.value) : ''); return; }
    if (t.id === 'pdAdd') { const pl = $('input[name=plan]:checked').value; const id = location.hash.split('/')[2]; addToCart(id, pl); location.hash = '#/cart'; return; }
    if (t.dataset.inc) { S.cart[+t.dataset.inc].qty++; save(); rerender(); return; }
    if (t.dataset.dec) { const i = S.cart[+t.dataset.dec]; i.qty--; if (!i.qty) S.cart.splice(+t.dataset.dec, 1); save(); rerender(); return; }
    if (t.dataset.rm) { S.cart.splice(+t.dataset.rm, 1); save(); rerender(); return; }
    if (t.id === 'applyPromo') { const v = $('#promoInput').value.trim().toUpperCase(); if (PROMOS[v]) { S.promo = v; toast('Promo applied: ' + PROMOS[v].label); } else { S.promo = null; toast('That code isn\'t valid'); } save(); rerender(); return; }
    if (t.id === 'iBack') { collectIntake($('#intakeForm')); intakeStep--; rerender(); return; }
    if (t.classList.contains('chip')) { const g = t.closest('[data-chips]').dataset.chips; const v = t.dataset.v; let arr = draft[g] || []; if (v === 'None of these') arr = arr.includes(v) ? [] : [v]; else { arr = arr.filter(x => x !== 'None of these'); arr = arr.includes(v) ? arr.filter(x => x !== v) : arr.concat(v); } draft[g] = arr; $$('.chip', t.parentNode).forEach(c => c.classList.toggle('sel', arr.includes(c.dataset.v))); return; }
    if (t.id === 'idUpload') { draft.idUp = true; t.classList.add('done'); t.innerHTML = '✓ ID uploaded (demo)'; return; }
    if (t.dataset.pay) { const f = $('#checkoutForm'); const saved = {}; $$('input[name]', f).forEach(i => saved[i.name] = i.type === 'checkbox' ? i.checked : i.value); payMethod = t.dataset.pay; rerender(); const f2 = $('#checkoutForm'); $$('input[name]', f2).forEach(i => { if (i.name in saved && !i.readOnly) { if (i.type === 'checkbox') i.checked = saved[i.name]; else i.value = saved[i.name]; } }); return; }
    if (t.dataset.tab) { dashTab = t.dataset.tab; if (location.hash !== '#/account') location.hash = '#/account'; else rerender(); return; }
    if (t.dataset.atab) { adminTab = t.dataset.atab; rerender(); return; }
    if (t.dataset.day) { const k = t.dataset.day; S.taken = S.taken.includes(k) ? S.taken.filter(x => x !== k) : S.taken.concat(k); save(); rerender(); return; }
    if (t.dataset.sub) {
      const [oid, pid, act] = t.dataset.sub.split('|'); const o = S.orders.find(x => x.id === oid); const it = o && o.items.find(i => i.id === pid); if (!it) return;
      if (act === 'skip') toast('Next shipment skipped (demo)');
      else { it.sstatus = { pause: 'paused', resume: 'active', cancel: 'cancelled' }[act]; save(); toast(`Plan ${it.sstatus}`); rerender(); }
      return;
    }
    if (t.dataset.decide) {
      const [oid, st] = t.dataset.decide.split('|'); const o = S.orders.find(x => x.id === oid); if (!o) return;
      if (st === 'info') { if (!o.demo) S.messages.push({ from: 'them', who: 'Dr. A. Rivera · Provider', text: 'Thanks for your intake! Before I approve, could you share any recent lab work (CBC, CMP, IGF-1) or tell me more about your current medications?', t: Date.now() }); save(); toast('Info request sent to patient'); return; }
      o.status = st;
      if (!o.demo) {
        const note = { approved: 'Good news: you\'re approved! I\'ve sent your prescription to our partner pharmacy. Your card has now been charged, and you\'ll get tracking when it ships. Start low and follow the dosing guide in your dashboard.', denied: 'After reviewing your intake, I don\'t think this protocol is right for you right now. Your card was not charged. Happy to talk through other options here.', shipped: 'Your order has shipped. Tracking 1Z999AA10123456784 (demo). Refrigerate on arrival.', delivered: 'Your order shows as delivered. Message me with any questions as you start.' }[st];
        if (note) S.messages.push({ from: 'them', who: 'Dr. A. Rivera · Provider', text: note, t: Date.now() });
      }
      save(); toast(`${oid} → ${st}`); rerender(); return;
    }
    if (t.dataset.print) { const o = S.orders.find(x => x.id === t.dataset.print); const w = window.open('', '_blank'); if (w) { w.document.write(`<title>Receipt ${o.id}</title><body style="font-family:sans-serif;padding:40px;max-width:600px"><h2>T-Roy's Peptides: Itemized Receipt</h2><p>Order ${o.id} · ${new Date(o.created).toLocaleDateString()}</p><p>Patient: ${esc(o.patient)}</p><table width="100%" style="border-collapse:collapse">${o.items.map(i => `<tr><td style="padding:6px 0;border-bottom:1px solid #ddd">${esc(byId[i.id].name)}, ${planById[i.plan].label} ×${i.qty}</td><td align="right">${money(linePrice(i))}</td></tr>`).join('')}<tr><td style="padding:8px 0"><strong>Total</strong></td><td align="right"><strong>${money(o.total)}</strong></td></tr></table><p style="color:#888;font-size:12px">Prescription medication dispensed by a licensed pharmacy. Demo receipt.</p></body>`); w.document.close(); } return; }
    if (t.id === 'logout') { S.user = null; save(); location.hash = '#/'; return; }
    if (t.id === 'resetDemo') { S = seed(); draft = {}; intakeStep = 0; save(); toast('Demo data reset'); location.hash = '#/'; return; }
  });

  document.addEventListener('change', e => {
    const t = e.target;
    if (t.name === 'plan') { $$('.plan').forEach(p => p.classList.toggle('sel', p.contains(t) )); }
    if (t.dataset.plan) { S.cart[+t.dataset.plan].plan = t.value; save(); rerender(); }
  });
  document.addEventListener('input', e => {
    if (e.target.id === 'shopSearch') { clearTimeout(route._s); route._s = setTimeout(() => { const cat = new URLSearchParams(location.hash.split('?')[1] || '').get('cat') || 'all'; history.replaceState(null, '', '#/shop?cat=' + cat + '&q=' + encodeURIComponent(e.target.value)); rerender(); const s = $('#shopSearch'); s.focus(); s.setSelectionRange(s.value.length, s.value.length); }, 250); }
  });

  document.addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target;
    if (f.id === 'intakeForm') {
      collectIntake(f);
      if (!validateIntake(f)) return;
      if (intakeStep < INTAKE_STEPS.length - 1) { intakeStep++; rerender(); window.scrollTo(0, 0); return; }
      S.intake = { ...draft };
      S.user = { first: draft.first, last: draft.last, email: draft.email, state: draft.state, sms: draft.sms };
      save(); location.hash = '#/checkout';
    }
    if (f.id === 'checkoutForm') {
      let ok = true;
      $$('[required]', f).forEach(el => { const bad = el.type === 'checkbox' ? !el.checked : !el.value.trim(); const fld = el.closest('.field'); if (fld) fld.classList.toggle('err', bad); if (bad) ok = false; });
      if (!ok) { toast('Please complete the highlighted fields and authorization'); return; }
      const t = totals();
      const id = 'TR-' + (10422 + S.orders.filter(o => !o.demo).length);
      S.orders.unshift({ id, patient: `${S.user.first} ${(S.user.last || '').charAt(0)}.`, state: S.user.state, items: S.cart.map(i => ({ ...i })), total: Math.round(t.total * 100) / 100, status: 'review', created: new Date().toISOString(), intake: { conditions: S.intake.conditions, meds: S.intake.meds, goals: S.intake.goals } });
      S.messages.push({ from: 'them', who: 'Care team', text: `We received order ${id}. A provider will review your intake shortly. You'll get an email and text with the decision.`, t: Date.now() });
      S.cart = []; S.promo = null; intakeStep = 0; draft = {};
      save(); location.hash = '#/confirm/' + id;
    }
    if (f.id === 'msgForm') {
      const v = f.m.value.trim(); if (!v) return;
      S.messages.push({ from: 'me', who: 'You', text: v, t: Date.now() });
      save(); rerender();
      setTimeout(() => { S.messages.push({ from: 'them', who: 'Dr. A. Rivera · Provider', text: 'Thanks for the message! I\'ll take a look and get back to you shortly. (Automated demo reply)', t: Date.now() }); save(); if (location.hash === '#/account' && dashTab === 'messages') rerender(); }, 1500);
    }
    if (f.id === 'loginForm') {
      const email = f.email.value.trim(); if (!email) return;
      S.user = { first: email.split('@')[0].replace(/[^a-z]/gi, ' ').trim().split(' ')[0] || 'there', email, state: 'TX' };
      S.user.first = S.user.first.charAt(0).toUpperCase() + S.user.first.slice(1);
      if (!S.orders.some(o => !o.demo)) S.orders.unshift({ id: 'TR-10400', patient: S.user.first + '.', state: 'TX', items: [{ id: 'sermorelin', plan: 'monthly', qty: 1 }, { id: 'bpc-157', plan: 'monthly', qty: 1 }], total: 295.20, status: 'shipped', created: new Date(Date.now() - 4 * 864e5).toISOString(), intake: { conditions: ['None of these'], meds: 'none', goals: ['Better sleep', 'Injury recovery'] } });
      save(); rerender();
    }
  });

  window.addEventListener('hashchange', () => { if (!location.hash.startsWith('#/intake')) { /* leaving intake keeps draft */ } route(); });
  updateCartCount();
  route();
})();
