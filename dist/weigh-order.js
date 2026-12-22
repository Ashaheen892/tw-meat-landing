var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
function getConfig(raw) {
  return raw ? raw.component && typeof raw.component == "object" ? raw.component : raw : {};
}
__name(getConfig, "getConfig");
function getLocale() {
  var _a, _b, _c;
  const lang = ((_c = (_b = (_a = window.Salla) == null ? void 0 : _a.lang) == null ? void 0 : _b.getLocale) == null ? void 0 : _c.call(_b)) || document.documentElement.lang || "ar";
  return String(lang).toLowerCase().startsWith("en") ? "en" : "ar";
}
__name(getLocale, "getLocale");
function localizedString(value) {
  if (value == null || value === "") return "";
  if (typeof value == "string") return value;
  if (typeof value == "object") {
    const obj = value, text = obj[getLocale()] || obj.ar || obj.en;
    return typeof text == "string" ? text : "";
  }
  return String(value);
}
__name(localizedString, "localizedString");
function t(strings) {
  return getLocale() === "ar" ? strings.ar : strings.en;
}
__name(t, "t");
function unwrapValue(value) {
  var _a;
  return Array.isArray(value) ? unwrapValue(((_a = value[0]) == null ? void 0 : _a.value) ?? value[0] ?? "") : value && typeof value == "object" && "value" in value ? value.value : value ?? "";
}
__name(unwrapValue, "unwrapValue");
function getCollectionItems(items, prefix) {
  return Array.isArray(items) ? items.map((item) => {
    if (!item || typeof item != "object") return {};
    const normalized = {};
    for (const [key, val] of Object.entries(item))
      normalized[key.startsWith(`${prefix}.`) ? key.slice(prefix.length + 1) : key] = val;
    return normalized;
  }) : [];
}
__name(getCollectionItems, "getCollectionItems");
function watchLocale(host) {
  const update = /* @__PURE__ */ __name(() => host.requestUpdate(), "update");
  return window.addEventListener("language-changed", update), () => window.removeEventListener("language-changed", update);
}
__name(watchLocale, "watchLocale");
function salla() {
  return window.Salla;
}
__name(salla, "salla");
function landingSettings() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("theme.settings")) || {};
}
__name(landingSettings, "landingSettings");
function isLandingPage() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("page.is_landing_page")) === !0;
}
__name(isLandingPage, "isLandingPage");
function pageMode() {
  var _a;
  const value = landingSettings().page_for_product;
  return typeof value == "boolean" || value == null ? value === !1 ? "promotion" : "product" : typeof value == "string" ? value === "promotion" ? "promotion" : "product" : Array.isArray(value) && ((_a = value[0]) == null ? void 0 : _a.value) === "promotion" ? "promotion" : "product";
}
__name(pageMode, "pageMode");
function landingProductId() {
  var _a, _b;
  if (!isLandingPage() || pageMode() !== "product") return null;
  const id = (_b = (_a = landingSettings().product) == null ? void 0 : _a.value) == null ? void 0 : _b[0];
  return id ? String(id) : null;
}
__name(landingProductId, "landingProductId");
function mainButton() {
  const settings = landingSettings();
  return { text: String(settings.main_btn_text || ""), url: String(settings.main_btn_url || "") };
}
__name(mainButton, "mainButton");
function openCheckout() {
  const checkout = document.querySelector(".s-block--fast-checkout"), layout = checkout == null ? void 0 : checkout.getAttribute("data-layout");
  if (window.innerWidth < 1024 || layout === "side-drawer" || !checkout) {
    window.dispatchEvent(new CustomEvent("open-checkout-drawer"));
    return;
  }
  checkout.scrollIntoView({ behavior: "smooth", block: "center" });
}
__name(openCheckout, "openCheckout");
function renderCta(labelValue, fallbackUrl = "", tone = "solid") {
  const label = localizedString(labelValue).trim();
  if (!label) return nothing;
  const cls = tone === "ghost" ? "mt-btn ghost" : tone === "light" ? "mt-btn light" : "mt-btn", productPage = !!landingProductId(), demo = !isLandingPage();
  if (productPage || demo && !fallbackUrl)
    return html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
  const href = (isLandingPage() && pageMode() === "promotion" ? mainButton().url : "") || fallbackUrl;
  return href ? html`<a class=${cls} href=${href}>${label}</a>` : html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
}
__name(renderCta, "renderCta");
function schemeOf(cfg) {
  const scheme = String(unwrapValue(cfg.color_scheme) || "auto");
  return scheme === "dark" ? "mt-dark" : scheme === "light" ? "mt-light" : "mt-auto";
}
__name(schemeOf, "schemeOf");
function markEditing() {
  var _a, _b;
  const root = document.documentElement, read = /* @__PURE__ */ __name(() => {
    var _a2, _b2;
    let on = !0;
    try {
      const salla2 = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla2 == null ? void 0 : salla2.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
    } catch {
      on = !0;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  }, "read");
  if (!root.dataset.lpEditing) {
    read();
    try {
      (_b = (_a = window.Salla) == null ? void 0 : _a.onReady) == null || _b.call(_a, read);
    } catch {
    }
  }
}
__name(markEditing, "markEditing");
function injectStyles(id, css2) {
  markEditing();
  let style = document.getElementById(id);
  style || (style = document.createElement("style"), style.id = id, document.head.appendChild(style)), style.textContent !== css2 && (style.textContent = css2);
}
__name(injectStyles, "injectStyles");
const KIT_FONT = "https://fonts.googleapis.com/css2?family=Readex+Pro:wght@400;500;600;700;800&display=swap";
function setKitFont(on) {
  if (document.documentElement.classList.toggle("mt-kit-font", on), document.getElementById("mt-fonts")) return;
  const link = document.createElement("link");
  link.id = "mt-fonts", link.rel = "stylesheet", link.href = KIT_FONT, document.head.appendChild(link);
}
__name(setKitFont, "setKitFont");
function injectFonts() {
  document.documentElement.classList.contains("mt-kit-font") && setKitFont(!0);
}
__name(injectFonts, "injectFonts");
function sectionStyle(cfg) {
  return cfg.bg_color ? `--mt-section-bg:${cfg.bg_color}` : "";
}
__name(sectionStyle, "sectionStyle");
function watchReveal(host) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window))
    return host.querySelectorAll(".mt-rev").forEach((el) => el.classList.add("in")), () => {
    };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.isIntersecting && (entry.target.classList.add("in"), io.unobserve(entry.target));
    });
  }, { threshold: 0.12 }), scan = /* @__PURE__ */ __name(() => host.querySelectorAll(".mt-rev:not(.in)").forEach((el) => io.observe(el)), "scan"), mo = new MutationObserver(scan);
  return mo.observe(host, { childList: !0, subtree: !0 }), scan(), () => {
    io.disconnect(), mo.disconnect();
  };
}
__name(watchReveal, "watchReveal");
const LIGHT = "--ink:#1d1715; --ink-soft:#43372f; --muted:#86776a; --line:#e3d8ca; --page:#f6f1ea; --card:#fffdf8; --soft:#ece2d4; --soft-2:#dccdb9; --accent:#a3231a; --accent-2:#2e5d3b;", DARK = "--ink:#f2ebe2; --ink-soft:#d5c9bb; --muted:#a29384; --line:rgba(242,235,226,.12); --page:#141110; --card:#1e1917; --soft:#28211e; --soft-2:#332a26; --accent:#d9473c; --accent-2:#5a9a6a;", baseCss = `
html[data-lp-editing="0"] .mt-empty, html[data-lp-editing="0"] .mt-hint { display: none !important; }
.mt-host { display: block; width: 100%; min-width: 0; container-type: inline-size; }
body:has(.mt-host) { background: #f6f1ea; }
.component-card:has(> .mt-host:not(:empty)) { min-height: 0; }
.mt-root {
  ${LIGHT}
  --max:1200px; --pad:clamp(18px,4vw,44px);
  --display:inherit; --sans:inherit;
  display: block; box-sizing: border-box; color: var(--ink); background: var(--mt-section-bg, var(--page)); font-family: var(--font-main, inherit); line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}
.mt-root.mt-light { ${LIGHT} }
.mt-root.mt-dark { ${DARK} }
.mt-root *, .mt-root *::before, .mt-root *::after { box-sizing: border-box; }
.mt-root img { max-width: 100%; display: block; }
.mt-root :where(a) { color: inherit; text-decoration: none; }
.mt-root :where(h1, h2, h3, h4, p, ul, ol, figure, blockquote) { margin: 0; }
.mt-root :where(ul, ol) { padding: 0; list-style: none; }
.mt-root :where(button, a, input, select, textarea) { font: inherit; }
.mt-wrap { max-width: var(--max); margin-inline: auto; padding-inline: var(--pad); }
.mt-sec { padding-block: clamp(56px, 8vw, 112px); }
.mt-head { max-width: 680px; margin: 0 auto clamp(28px, 4vw, 52px); text-align: center; }
.mt-head.is-start { margin-inline: 0; text-align: start; }
.mt-lead { color: var(--muted); margin-top: 10px; }
.mt-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 3rem; padding: 12px 28px; font-weight: 600; cursor: pointer; text-decoration: none; transition: background .3s, color .3s, border-color .3s, transform .3s; border: 1px solid var(--color-primary, var(--accent)); background: var(--color-primary, var(--accent)); color: var(--color-primary-reverse, #fff); }
.mt-root a.mt-btn, .mt-root button.mt-btn { color: var(--color-primary-reverse, #fff); }
.mt-root a.mt-btn.ghost, .mt-root button.mt-btn.ghost { background: transparent; color: var(--ink); border-color: var(--line); }
.mt-root a.mt-btn.ghost:hover, .mt-root button.mt-btn.ghost:hover { border-color: var(--ink); }
.mt-root a.mt-btn.light, .mt-root button.mt-btn.light { background: #fff; border-color: #fff; color: #1a1a1a; }
.mt-btn:focus-visible, .mt-root a:focus-visible, .mt-root button:focus-visible, .mt-root input:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.mt-rev { opacity: 0; transform: translateY(22px); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); transition-delay: calc(var(--i, 0) * 90ms); }
.mt-rev.in { opacity: 1; transform: none; }
.mt-empty { padding: 1.2rem; border: 1px dashed var(--line); color: var(--muted); text-align: center; }
.mt-ph { display: block; width: 100%; height: 100%; min-height: 120px; background: linear-gradient(135deg, var(--soft), var(--soft-2)); }
.mt-hint { font-size: .72rem; color: var(--muted); }
.mt-kicker { display: inline-flex; align-items: center; gap: 8px; margin: 0 0 8px; color: var(--accent); font-size: .9rem; font-weight: 800; letter-spacing: .04em; }
.mt-kicker::before { content: ""; width: 22px; height: 12px; background: var(--accent); clip-path: polygon(0 0, 70% 0, 100% 50%, 70% 100%, 0 100%); }
.mt-bh .mt-kicker { color: #a3231a; }
.mt-h2 { font-family: var(--display); font-weight: 800; font-size: clamp(2rem, 5vw, 3.1rem); line-height: 1.25; }
.mt-btn { border-radius: 4px; padding-inline: 26px; font-weight: 800; }
.mt-btn:hover { transform: translateY(-2px); }
@media (prefers-reduced-motion: reduce) {
  .mt-rev { opacity: 1; transform: none; transition: none; }
  .mt-root *, .mt-root *::before, .mt-root *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
`;
function localDigits(value) {
  const text = String(value);
  return getLocale() === "en" ? text : text.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
}
__name(localDigits, "localDigits");
function emptyCopy() {
  return html`<p class="mt-empty">${t({ ar: "أضف عناصر هذا القسم من الإعدادات", en: "Add this section's items in the settings" })}</p>`;
}
__name(emptyCopy, "emptyCopy");
function numOf(value, fallback = 0) {
  const raw = unwrapValue(value), n = typeof raw == "number" ? raw : Number(String(raw ?? "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) && String(raw ?? "") !== "" ? n : fallback;
}
__name(numOf, "numOf");
function rows(cfg, key) {
  return getCollectionItems(cfg[key], key);
}
__name(rows, "rows");
function heading(cfg, extra = "") {
  const kicker = localizedString(cfg.kicker), title = localizedString(cfg.title), text = localizedString(cfg.text);
  return !kicker && !title && !text ? nothing : html`<header class="mt-head ${extra}">
    ${kicker ? html`<p class="mt-kicker">${kicker}</p>` : nothing}
    ${title ? html`<h2 class="mt-h2">${title}</h2>` : nothing}
    ${text ? html`<p class="mt-lead">${text}</p>` : nothing}
  </header>`;
}
__name(heading, "heading");
function priceText(amount) {
  const sar = `${localDigits(Math.round(amount).toLocaleString("en-US"))} ${t({ ar: "ر.س", en: "SAR" })}`, api = window.Salla;
  if (api != null && api.money)
    try {
      const formatted = String(api.money(amount)).trim();
      if (/(?:ر\.?\s?س|\bSAR\b|\bSR\b)/.test(formatted) && !/(?:ج\.?\s?م|EGP|USD|\$|AED|د\.?\s?إ)/.test(formatted)) return formatted;
    } catch {
    }
  return sar;
}
__name(priceText, "priceText");
function mount(host, id, css2) {
  host.classList.add("mt-host"), injectFonts(), injectStyles("mt-base", baseCss), injectStyles(id, css2);
  const stopLocale = watchLocale(host), stopReveal = watchReveal(host);
  return () => {
    stopLocale(), stopReveal();
  };
}
__name(mount, "mount");
var __defProp2 = Object.defineProperty, __decorateClass = /* @__PURE__ */ __name((decorators, target, key, kind) => {
  for (var result = void 0, i = decorators.length - 1, decorator; i >= 0; i--)
    (decorator = decorators[i]) && (result = decorator(target, key, result) || result);
  return result && __defProp2(target, key, result), result;
}, "__decorateClass");
const css = `.mt-wo { display: grid; gap: 22px; padding: clamp(22px, 4vw, 40px); background: var(--card); border: 2px solid var(--ink); }
@container (min-width: 860px) { .mt-wo { grid-template-columns: 1fr 260px; align-items: center; } }
.mt-wo-row { display: grid; gap: 8px; margin-bottom: 16px; }
.mt-wo-row > b { font-size: .9rem; color: var(--muted); }
.mt-wo-opts { display: flex; flex-wrap: wrap; gap: 6px; }
.mt-wo-opts button { padding: 8px 14px; border: 2px solid var(--ink); background: none; color: var(--ink); font: inherit; font-weight: 700; cursor: pointer; }
.mt-wo-opts button.is-on { background: var(--ink); color: var(--page); }
.mt-wo input { width: 100%; accent-color: var(--accent); }
.mt-wo-scale { display: grid; gap: 8px; justify-items: center; padding: 20px; background: #1d1715; color: #7dff8a; text-align: center; border-radius: 10px; box-shadow: inset 0 0 0 4px #3a2f2a; }
.mt-wo-scale b { font: 700 2.4rem/1 ui-monospace, monospace; letter-spacing: .06em; }
.mt-wo-scale small { color: #c8a77e; }
.mt-wo-scale strong { color: #fff; font-size: 1.4rem; }`, _WeighOrder = class _WeighOrder extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    }, this.cut = 0, this.grams = 1e3, this.prep = 0;
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "mt-weigh-order", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), cuts = rows(cfg, "cuts").map((row) => ({ name: localizedString(row.name), kg: numOf(row.kg, 60) })).filter((row) => row.name), preps = rows(cfg, "preps").map((row) => ({ name: localizedString(row.name), fee: numOf(row.fee) })).filter((row) => row.name), cut = cuts[Math.min(this.cut, Math.max(0, cuts.length - 1))], prep = preps[Math.min(this.prep, Math.max(0, preps.length - 1))], total = cut ? Math.round(cut.kg * this.grams / 1e3 + (prep ? prep.fee : 0)) : 0;
    return html`<section id="order" class=${`mt-root mt-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mt-wrap">
        ${heading(cfg)}
        ${cut ? html`<div class="mt-wo mt-rev">
          <div>
            <div class="mt-wo-row"><b>${t({ ar: "القطعة", en: "Cut" })}</b><div class="mt-wo-opts" role="radiogroup">${cuts.map((row, i) => html`<button type="button" role="radio" aria-checked=${row === cut ? "true" : "false"} class=${row === cut ? "is-on" : ""} @click=${() => {
      this.cut = i;
    }}>${row.name}</button>`)}</div></div>
            <div class="mt-wo-row"><b>${t({ ar: `الوزن: ${localDigits(this.grams)} غ`, en: `Weight: ${this.grams} g` })}</b><input type="range" min="250" max="5000" step="250" .value=${String(this.grams)} @input=${(e) => {
      this.grams = Number(e.target.value);
    }} /></div>
            ${preps.length ? html`<div class="mt-wo-row"><b>${t({ ar: "التقطيع", en: "Prep" })}</b><div class="mt-wo-opts" role="radiogroup">${preps.map((row, i) => html`<button type="button" role="radio" aria-checked=${row === prep ? "true" : "false"} class=${row === prep ? "is-on" : ""} @click=${() => {
      this.prep = i;
    }}>${row.name}</button>`)}</div></div>` : nothing}
          </div>
          <div class="mt-wo-scale" aria-live="polite"><small>${cut.name}${prep ? ` · ${prep.name}` : ""}</small><b>${localDigits((this.grams / 1e3).toFixed(2))}</b><small>${t({ ar: "كيلوغرام", en: "kilograms" })}</small><strong>${priceText(total)}</strong>${renderCta(cfg.button, String(cfg.url || ""), "light")}</div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
};
__name(_WeighOrder, "WeighOrder");
let WeighOrder = _WeighOrder;
__decorateClass([
  property({ type: Object })
], WeighOrder.prototype, "config");
__decorateClass([
  state()
], WeighOrder.prototype, "cut");
__decorateClass([
  state()
], WeighOrder.prototype, "grams");
__decorateClass([
  state()
], WeighOrder.prototype, "prep");
typeof WeighOrder < "u" && WeighOrder.registerSallaComponent("salla-weigh-order");
export {
  WeighOrder as default
};
