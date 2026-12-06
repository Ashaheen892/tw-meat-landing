import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, flag, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { img, numOf, localDigits } from "../../utils/ui.js";
import { partsOf, parseEnd } from "../../utils/clock.js";
import { mount } from "../../utils/section.js";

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
.mt-of-pic { aspect-ratio: 1; overflow: hidden; border: 6px solid #fffdf8; transform: rotate(3deg); }`;

export default class MeatOffer extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private copied = false;
  @state() private pop = false;
  @state() private tick = 0;
  private timers: number[] = [];
  protected firstUpdated() {
    const cfg = getConfig(this.config);
    const key = "mt-offer-seen";
    if (parseEnd(cfg.ends)) this.timers.push(window.setInterval(() => { if (!this.isConnected) return this.clear(); this.tick++; }, 1000));
    let editing = document.documentElement.dataset.lpEditing === "1";
    try { if (window.self !== window.top) editing = true; } catch { editing = true; }
    let seen = false;
    try { seen = sessionStorage.getItem(key) === "1"; } catch { seen = false; }
    if (flag(cfg.popup) && !editing && !seen) {
      this.timers.push(window.setTimeout(() => {
        if (!this.isConnected) return;
        this.pop = true;
        try { sessionStorage.setItem(key, "1"); } catch { /* storage blocked */ }
      }, Math.max(1, numOf(cfg.delay, 8)) * 1000));
    }
  }
  private clear() {
    this.timers.forEach((id) => { window.clearInterval(id); window.clearTimeout(id); });
    this.timers = [];
  }
  private async copy(code: string) {
    try { await navigator.clipboard.writeText(code); } catch {
      const area = document.createElement("textarea");
      area.value = code; document.body.appendChild(area); area.select();
      try { document.execCommand("copy"); } catch { /* ignore */ }
      area.remove();
    }
    this.copied = true;
    window.setTimeout(() => { this.copied = false; }, 1800);
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mt-meat-offer", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    void this.tick;
    const code = String(cfg.code || "").trim();
    const end = parseEnd(cfg.ends);
    const p = end ? partsOf(end) : null;
    const card = (inPop: boolean) => html`<div class=${`mt-of-card ${inPop ? "is-pop" : "mt-rev"}`}>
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
    </div>`;
    return html`<section id="offer" class=${`mt-root mt-sec mt-of ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mt-wrap">${card(false)}</div>
      ${this.pop ? html`<div class="mt-of-pop" role="dialog" aria-modal="true" aria-label=${localizedString(cfg.title)} @click=${(e: Event) => { if (e.target === e.currentTarget) this.pop = false; }}>
        <div class="mt-of-popin"><button type="button" class="mt-of-x" aria-label=${t({ ar: "إغلاق", en: "Close" })} @click=${() => { this.pop = false; }}>✕</button>${card(true)}</div>
      </div>` : nothing}
    </section>`;
  }
}
