import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mt-gp { display: grid; gap: 22px; padding: clamp(22px, 4vw, 40px); background: radial-gradient(ellipse at 30% 20%, rgba(255,255,255,.06), transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(255,255,255,.04), transparent 50%), #24302a; color: #eef0ea; border: 10px solid #8a6a44; }
.mt-gp label { display: grid; gap: 10px; font-weight: 700; }
.mt-gp input { accent-color: #e7b04a; }
.mt-gp-n { font-family: var(--display); font-size: 2.6rem; font-weight: 800; }
.mt-gp-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 10px; }
.mt-gp-list div { display: grid; gap: 4px; padding: 14px; border: 2px dashed rgba(238,240,234,.35); }
.mt-gp-list b { font-size: 1.5rem; color: #e7b04a; }
.mt-gp-sum { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; padding-top: 14px; border-top: 2px solid rgba(238,240,234,.25); }
.mt-gp-sum strong { font-size: 1.6rem; }`;

export default class GrillParty extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private guests = 10;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mt-grill-party", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), grams: numOf(row.grams, 100), kg: numOf(row.kg, 60) })).filter((row) => row.name);
    const lines = items.map((row) => ({ ...row, total: (row.grams * this.guests) / 1000 }));
    const sum = Math.round(lines.reduce((s, row) => s + row.total * row.kg, 0));
    return html`<section id="party" class=${`mt-root mt-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mt-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="mt-gp mt-rev" aria-live="polite">
          <label>${t({ ar: "عدد الضيوف", en: "Guests" })}<span class="mt-gp-n">${localDigits(this.guests)}</span><input type="range" min="2" max="60" .value=${String(this.guests)} @input=${(e: Event) => { this.guests = Number((e.target as HTMLInputElement).value); }} /></label>
          <div class="mt-gp-list">${lines.map((row) => html`<div><span>${row.name}</span><b>${localDigits(row.total.toFixed(1))} ${t({ ar: "كغ", en: "kg" })}</b></div>`)}</div>
          <div class="mt-gp-sum"><span>${t({ ar: "تكلفة الطلب تقريباً", en: "Approximate cost" })} · <strong>${priceText(sum)}</strong></span>${renderCta(cfg.button, String(cfg.url || ""), "light")}</div>
        </div>
        ${localizedString(cfg.note) ? html`<p class="mt-hint" style="margin-top:12px">${localizedString(cfg.note)}</p>` : nothing}` : emptyCopy()}
      </div>
    </section>`;
  }
}
