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
function flag(value) {
  const raw = unwrapValue(value);
  if (raw === !0 || raw === 1) return !0;
  if (typeof raw == "string") {
    const text = raw.trim().toLowerCase();
    return text === "true" || text === "1" || text === "on" || text === "yes";
  }
  return !1;
}
__name(flag, "flag");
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
function numOf(value, fallback = 0) {
  const raw = unwrapValue(value), n = typeof raw == "number" ? raw : Number(String(raw ?? "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) && String(raw ?? "") !== "" ? n : fallback;
}
__name(numOf, "numOf");
function img(src, alt, extra = "") {
  const url = String(src || "").trim();
  return url ? html`<img class=${extra} src=${url} alt=${alt} loading="lazy" decoding="async" />` : html`<span class="mt-ph ${extra}" aria-hidden="true"></span>`;
}
__name(img, "img");
function parseEnd(value) {
  const m = String(value ?? "").trim().replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T\s]+(\d{1,2}):(\d{2}))?/);
  if (!m) return null;
  const at = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), m[4] ? Number(m[4]) : 23, m[5] ? Number(m[5]) : 59).getTime();
  return Number.isFinite(at) ? at : null;
}
__name(parseEnd, "parseEnd");
function partsOf(end) {
  const left = Math.max(0, end - Date.now());
  return {
    d: Math.floor(left / 864e5),
    h: Math.floor(left % 864e5 / 36e5),
    m: Math.floor(left % 36e5 / 6e4),
    s: Math.floor(left % 6e4 / 1e3),
    over: left <= 0
  };
}
__name(partsOf, "partsOf");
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
const css = `.mt-of-pop { position: fixed; inset: 0; z-index: 130; display: grid; place-items: center; padding: 20px; background: rgba(10,10,14,.6); animation: mt-ofin .35s ease; }
@keyframes mt-ofin { from { opacity: 0; } }
.mt-of-popin { position: relative; width: min(94vw, 760px); max-height: 92vh; overflow: auto; }
.mt-of-x { position: absolute; z-index: 6; top: 10px; inset-inline-end: 10px; width: 38px; height: 38px; border: 0; border-radius: 50%; background: #fff; color: #222; font-size: 1rem; cursor: pointer; box-shadow: 0 6px 14px -8px rgba(0,0,0,.5); }
.mt-of-code { display: flex; flex-wrap: wrap; align-items: stretch; gap: 0; width: fit-content; max-width: 100%; }
.mt-of-code code { padding: 10px 18px; font: 800 1.15rem/1.4 ui-monospace, monospace; letter-spacing: .14em; }
.mt-of-code button { padding: 10px 16px; border: 0; font: inherit; font-weight: 700; cursor: pointer; }
.mt-of-time b { font-variant-numeric: tabular-nums; }
.mt-of-note { display: block; opacity: .75; font-size: .76rem; }
.mt-of-pic img, .mt-of-pic .mt-ph { width: 100%; height: 100%; object-fit: cover; }

.mt-of-card { position: relative; display: grid; gap: 22px; align-items: center; max-width: 900px; margin-inline: auto; padding: clamp(34px, 5vw, 50px) clamp(26px, 4vw, 46px); padding-inline-start: clamp(70px, 9vw, 100px); background: repeating-linear-gradient(90deg, rgba(0,0,0,.03) 0 2px, transparent 2px 7px), #c8a77e; color: #1d1715; clip-path: polygon(50px 0, 100% 0, 100% 100%, 50px 100%, 0 50%); }
html[dir="rtl"] .mt-of-card { clip-path: polygon(0 0, calc(100% - 50px) 0, 100% 50%, calc(100% - 50px) 100%, 0 100%); }
@container (min-width: 760px) { .mt-of-card { grid-template-columns: auto 1fr 180px; } }
.mt-of-hole { position: absolute; top: 50%; inset-inline-start: 34px; width: 22px; height: 22px; margin-top: -11px; border-radius: 50%; background: var(--page); box-shadow: inset 0 0 0 4px #8a6a44; }
.mt-of-big { font-size: clamp(3.6rem, 9vw, 5.4rem); font-weight: 800; line-height: 1; color: #a3231a; }
.mt-of-body { display: grid; gap: 10px; justify-items: start; }
.mt-of-kick { font-weight: 800; letter-spacing: .06em; color: #5a4430; }
.mt-of-title { font-weight: 800; font-size: clamp(1.8rem, 4vw, 2.5rem); line-height: 1.25; }
.mt-of-code { border: 2px dashed #1d1715; }
.mt-of-code code { color: #1d1715; }
.mt-of-code button { background: #1d1715; color: #c8a77e; }
.mt-of-pic { aspect-ratio: 1; overflow: hidden; border: 6px solid #fffdf8; transform: rotate(3deg); }`, _MeatOffer = class _MeatOffer extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    }, this.copied = !1, this.pop = !1, this.tick = 0, this.timers = [];
  }
  firstUpdated() {
    const cfg = getConfig(this.config), key = "mt-offer-seen";
    parseEnd(cfg.ends) && this.timers.push(window.setInterval(() => {
      if (!this.isConnected) return this.clear();
      this.tick++;
    }, 1e3));
    let editing = document.documentElement.dataset.lpEditing === "1";
    try {
      window.self !== window.top && (editing = !0);
    } catch {
      editing = !0;
    }
    let seen = !1;
    try {
      seen = sessionStorage.getItem(key) === "1";
    } catch {
      seen = !1;
    }
    flag(cfg.popup) && !editing && !seen && this.timers.push(window.setTimeout(() => {
      if (this.isConnected) {
        this.pop = !0;
        try {
          sessionStorage.setItem(key, "1");
        } catch {
        }
      }
    }, Math.max(1, numOf(cfg.delay, 8)) * 1e3));
  }
  clear() {
    this.timers.forEach((id) => {
      window.clearInterval(id), window.clearTimeout(id);
    }), this.timers = [];
  }
  async copy(code) {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const area = document.createElement("textarea");
      area.value = code, document.body.appendChild(area), area.select();
      try {
        document.execCommand("copy");
      } catch {
      }
      area.remove();
    }
    this.copied = !0, window.setTimeout(() => {
      this.copied = !1;
    }, 1800);
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "mt-meat-offer", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config);
    this.tick;
    const code = String(cfg.code || "").trim(), end = parseEnd(cfg.ends), p = end ? partsOf(end) : null, card = /* @__PURE__ */ __name((inPop) => html`<div class=${`mt-of-card ${inPop ? "is-pop" : "mt-rev"}`}>
      <span class="mt-of-hole" aria-hidden="true"></span>
      ${localizedString(cfg.percent) ? html`<p class="mt-of-big">${localizedString(cfg.percent)}</p>` : nothing}
      <div class="mt-of-body">
        ${localizedString(cfg.kicker) ? html`<p class="mt-of-kick">${localizedString(cfg.kicker)}</p>` : nothing}
        ${localizedString(cfg.title) ? html`<h2 class="mt-of-title">${localizedString(cfg.title)}</h2>` : nothing}
        ${localizedString(cfg.text) ? html`<p class="mt-of-text">${localizedString(cfg.text)}</p>` : nothing}
        ${code ? html`<div class="mt-of-code"><code>${code}</code><button type="button" @click=${() => this.copy(code)}>${this.copied ? t({ ar: "تم النسخ ✓", en: "Copied ✓" }) : t({ ar: "انسخ الكود", en: "Copy code" })}</button></div>` : nothing}
        ${p && !p.over ? html`<p class="mt-of-time" role="timer">${t({ ar: "ينتهي خلال", en: "Ends in" })} <b>${localDigits(p.d)}</b>${t({ ar: "ي", en: "d" })} <b>${localDigits(String(p.h).padStart(2, "0"))}</b>:<b>${localDigits(String(p.m).padStart(2, "0"))}</b>:<b>${localDigits(String(p.s).padStart(2, "0"))}</b></p>` : nothing}
        ${renderCta(cfg.button, String(cfg.url || ""))}
        ${localizedString(cfg.note) ? html`<small class="mt-of-note">${localizedString(cfg.note)}</small>` : nothing}
      </div>
      ${cfg.image ? html`<figure class="mt-of-pic">${img(cfg.image, localizedString(cfg.title))}</figure>` : nothing}
    </div>`, "card");
    return html`<section id="offer" class=${`mt-root mt-sec mt-of ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mt-wrap">${card(!1)}</div>
      ${this.pop ? html`<div class="mt-of-pop" role="dialog" aria-modal="true" aria-label=${localizedString(cfg.title)} @click=${(e) => {
      e.target === e.currentTarget && (this.pop = !1);
    }}>
        <div class="mt-of-popin"><button type="button" class="mt-of-x" aria-label=${t({ ar: "إغلاق", en: "Close" })} @click=${() => {
      this.pop = !1;
    }}>✕</button>${card(!0)}</div>
      </div>` : nothing}
    </section>`;
  }
};
__name(_MeatOffer, "MeatOffer");
let MeatOffer = _MeatOffer;
__decorateClass([
  property({ type: Object })
], MeatOffer.prototype, "config");
__decorateClass([
  state()
], MeatOffer.prototype, "copied");
__decorateClass([
  state()
], MeatOffer.prototype, "pop");
__decorateClass([
  state()
], MeatOffer.prototype, "tick");
typeof MeatOffer < "u" && MeatOffer.registerSallaComponent("salla-meat-offer");
export {
  MeatOffer as default
};
