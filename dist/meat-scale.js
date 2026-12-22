var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement } from "lit";
import { property } from "lit/decorators.js";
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
      const salla = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla == null ? void 0 : salla.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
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
function emptyCopy() {
  return html`<p class="mt-empty">${t({ ar: "أضف عناصر هذا القسم من الإعدادات", en: "Add this section's items in the settings" })}</p>`;
}
__name(emptyCopy, "emptyCopy");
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
const AR = "٠١٢٣٤٥٦٧٨٩", NUM = /[+-]?[\d٠-٩]+(?:[.,٫٬][\d٠-٩]+)*/;
function parse(text) {
  const match = text.match(NUM);
  if (!match || match.index === void 0) return null;
  const raw = match[0], arabic = /[٠-٩]/.test(raw), latin = raw.replace(/[٠-٩]/g, (d) => String(AR.indexOf(d))), decimalMark = /[.٫](\d+)$/.exec(latin), decimals = decimalMark && decimalMark[1].length < 3 ? decimalMark[1].length : 0, grouped = /[,٬]/.test(latin) || !decimals && /[.٫]\d{3}/.test(latin), clean = decimals ? latin.replace(/[,٬]/g, "").replace(/[٫]/, ".") : latin.replace(/[.,٫٬]/g, ""), value = Number(clean);
  return !Number.isFinite(value) || value === 0 ? null : { before: text.slice(0, match.index), after: text.slice(match.index + raw.length), value, decimals, arabic, grouped };
}
__name(parse, "parse");
function format(n, p) {
  let out = p.decimals ? n.toFixed(p.decimals) : String(Math.round(n));
  return p.grouped && (out = out.replace(/\B(?=(\d{3})+(?!\d))/g, p.arabic ? "٬" : ",")), p.arabic && (out = out.replace(/\d/g, (d) => AR[Number(d)]).replace(".", "٫")), p.before + out + p.after;
}
__name(format, "format");
const done = /* @__PURE__ */ new WeakSet();
function countUp(root, selector, duration = 1400) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches, nodes = Array.from(root.querySelectorAll(selector)).filter((el) => !done.has(el));
  if (reduced || !nodes.length || !("IntersectionObserver" in window)) return () => {
  };
  const frames = /* @__PURE__ */ new Set(), io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      io.unobserve(el);
      const final = el.dataset.countFinal || el.textContent || "", parsed = parse(final);
      if (!parsed) return;
      el.dataset.countFinal = final, done.add(el);
      const start = performance.now(), tick = /* @__PURE__ */ __name((now) => {
        const k = Math.min(1, (now - start) / duration), eased = 1 - Math.pow(1 - k, 3);
        el.textContent = k < 1 ? format(parsed.value * eased, parsed) : final, k < 1 && frames.add(requestAnimationFrame(tick));
      }, "tick");
      el.textContent = format(0, parsed), frames.add(requestAnimationFrame(tick));
    });
  }, { threshold: 0.4 });
  return nodes.forEach((el) => io.observe(el)), () => {
    io.disconnect(), frames.forEach((id) => cancelAnimationFrame(id));
  };
}
__name(countUp, "countUp");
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
const css = `.mt-sc { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; }
.mt-sc-led { display: grid; gap: 10px; padding: 16px; border-radius: 14px; background: #d9d4cc; box-shadow: inset 0 -6px 0 #b9b2a6; }
.mt-sc-led b { padding: 10px 14px; border-radius: 6px; background: #1d1715; color: #7dff8a; font: 700 2rem/1 ui-monospace, monospace; text-align: end; letter-spacing: .06em; }
.mt-sc-led span { color: #3a2f2a; font-weight: 700; font-size: .88rem; }`, _MeatScale = class _MeatScale extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    }, this.stopCount = () => {
    };
  }
  updated() {
    const cfg = getConfig(this.config);
    cfg.count_up !== void 0 && cfg.count_up !== "" && !flag(cfg.count_up) || (this.stopCount(), this.stopCount = countUp(this, ".mt-sc-led b"));
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "mt-meat-scale", css);
  }
  disconnectedCallback() {
    this.stop(), this.stopCount(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), items = rows(cfg, "items").map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) })).filter((row) => row.value);
    return html`<section id="stats" class=${`mt-root mt-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mt-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="mt-sc">${items.map((row, at) => html`<div class="mt-sc-led mt-rev" style=${`--i:${at}`}><b .textContent=${row.value}></b><span>${row.label}</span></div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
};
__name(_MeatScale, "MeatScale");
let MeatScale = _MeatScale;
__decorateClass([
  property({ type: Object })
], MeatScale.prototype, "config");
typeof MeatScale < "u" && MeatScale.registerSallaComponent("salla-meat-scale");
export {
  MeatScale as default
};
