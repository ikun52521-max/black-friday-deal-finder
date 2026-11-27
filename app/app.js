// Lantern Row — renders the deal finder: search, category chips, store and
// discount filters, sorting, cross-store comparisons and the stats bar.
import { DEALS, VERDICTS, CATEGORIES, STORES, COMPARISONS, CHECKED_AT, CHECKED_NOTE } from "./deals.js";

const grid = document.getElementById("grid");
const empty = document.getElementById("empty");
const resultLine = document.getElementById("result-line");
const searchInput = document.getElementById("search");
const storeFilter = document.getElementById("store-filter");
const discountFilter = document.getElementById("discount-filter");
const sortSelect = document.getElementById("sort");
const chipsBox = document.getElementById("category-chips");

const state = { query: "", category: "All", store: "All", minDiscount: 0, sort: "discount" };

// A filter can be shared as a link: ?cat=Electronics&store=Amazon&min=40&q=dyson&sort=saving
const params = new URLSearchParams(location.search);
if (CATEGORIES.includes(params.get("cat") ?? "")) state.category = params.get("cat");
if (STORES.includes(params.get("store") ?? "")) state.store = params.get("store");
if (["0", "20", "30", "40", "50"].includes(params.get("min") ?? "")) state.minDiscount = Number(params.get("min"));
if (["discount", "saving", "price-asc", "price-desc"].includes(params.get("sort") ?? "")) state.sort = params.get("sort");
if (params.get("q")) state.query = params.get("q");

function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}

function discountPct(d) {
  return Math.round(((d.was - d.sale) / d.was) * 100);
}

function dollarsSaved(d) {
  return d.was - d.sale;
}

function renderStats() {
  const total = DEALS.length;
  const stores = new Set(DEALS.map((d) => d.store)).size;
  const avg = Math.round(DEALS.reduce((s, d) => s + discountPct(d), 0) / total);
  const best = DEALS.reduce((a, b) => (discountPct(b) > discountPct(a) ? b : a));
  const saved = DEALS.reduce((s, d) => s + dollarsSaved(d), 0);
  document.getElementById("stats").innerHTML = [
    [`<b>${total}</b>`, "deals checked"],
    [`<b>${stores}</b>`, "stores"],
    [`<b>${avg}%</b>`, "average discount"],
    [`<b>${discountPct(best)}%</b>`, `biggest cut — ${best.name}`],
    [`<b>${money(Math.round(saved))}</b>`, "total savings if you bought one of each"]
  ].map(([v, l]) => `<span class="stat">${v}${l}</span>`).join("");
}

function renderComparisons() {
  document.getElementById("compare").innerHTML = COMPARISONS.map((c) => {
    const rows = c.entries.map((e) => {
      const best = e.sale === Math.min(...c.entries.map((x) => x.sale));
      return `<div class="compare-row"><span>${e.store} — <b>${money(e.sale)}</b> <span style="text-decoration:line-through;color:var(--muted)">${money(e.was)}</span></span><span class="win">${best ? "Best price" : ""}</span></div>`;
    }).join("");
    return `<article class="compare-card"><h2>Same product, two stores <span>— ${c.name}</span></h2>${rows}<p class="compare-verdict">${c.winner}</p></article>`;
  }).join("");
}

function renderChips() {
  chipsBox.innerHTML = CATEGORIES.map((c) =>
    `<button type="button" class="chip" data-cat="${c}" aria-pressed="${c === state.category}">${c}</button>`
  ).join("");
  chipsBox.querySelectorAll(".chip").forEach((b) =>
    b.addEventListener("click", () => {
      state.category = b.dataset.cat;
      renderChips();
      renderDeals();
    })
  );
}

function renderStoreOptions() {
  storeFilter.innerHTML = STORES.map((s) => `<option value="${s}">${s === "All" ? "All stores" : s}</option>`).join("");
}

function filteredDeals() {
  const q = state.query.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (discountPct(d) < state.minDiscount) return false;
    if (q && !(d.name + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  const by = {
    discount: (a, b) => discountPct(b) - discountPct(a),
    saving: (a, b) => dollarsSaved(b) - dollarsSaved(a),
    "price-asc": (a, b) => a.sale - b.sale,
    "price-desc": (a, b) => b.sale - a.sale
  };
  return list.sort(by[state.sort]);
}

function dealCard(d) {
  const v = VERDICTS[d.verdict];
  const pct = discountPct(d);
  return `<article class="card">
    <div class="card-top"><span class="store">${d.store}</span><span class="cat">${d.category}</span></div>
    <h3>${d.name}</h3>
    <div class="prices">
      <span class="sale">${money(d.sale)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="pct">${pct}% off</span>
      <span class="saved">Save ${money(dollarsSaved(d))}</span>
    </div>
    <span class="verdict ${d.verdict}">${v.label} — ${v.hint}</span>
    <p class="note">${d.note}</p>
    <p class="meta">Checked ${CHECKED_AT}. Source: ${d.source}.</p>
    <a class="shop" href="${d.url}" target="_blank" rel="noopener">View at ${d.store} &rarr;</a>
  </article>`;
}

function renderDeals() {
  const list = filteredDeals();
  grid.innerHTML = list.map(dealCard).join("");
  empty.hidden = list.length > 0;
  const parts = [`${list.length} of ${DEALS.length} deals`];
  if (state.category !== "All") parts.push(state.category);
  if (state.store !== "All") parts.push(state.store);
  if (state.minDiscount) parts.push(`${state.minDiscount}% off or more`);
  if (state.query.trim()) parts.push(`matching “${state.query.trim()}”`);
  resultLine.textContent = parts.join(" · ") + `. Prices checked ${CHECKED_AT}.`;
}

searchInput.addEventListener("input", () => { state.query = searchInput.value; renderDeals(); });
storeFilter.addEventListener("change", () => { state.store = storeFilter.value; renderDeals(); });
discountFilter.addEventListener("change", () => { state.minDiscount = Number(discountFilter.value); renderDeals(); });
sortSelect.addEventListener("change", () => { state.sort = sortSelect.value; renderDeals(); });

// Apply any filter shared in the URL, then render once with it in effect.
document.getElementById("method").textContent = CHECKED_NOTE;

renderStats();
renderComparisons();
renderChips();
renderStoreOptions();
searchInput.value = state.query;
storeFilter.value = state.store;
discountFilter.value = String(state.minDiscount);
sortSelect.value = state.sort;
renderDeals();
