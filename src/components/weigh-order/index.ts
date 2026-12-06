import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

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
.mt-wo-scale strong { color: #fff; font-size: 1.4rem; }`;

export default class WeighOrder extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private cut = 0;
  @state() private grams = 1000;
  @state() private prep = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mt-weigh-order", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const cuts = rows<Record<string, any>>(cfg, "cuts").map((row) => ({ name: localizedString(row.name), kg: numOf(row.kg, 60) })).filter((row) => row.name);
    const preps = rows<Record<string, any>>(cfg, "preps").map((row) => ({ name: localizedString(row.name), fee: numOf(row.fee) })).filter((row) => row.name);
    const cut = cuts[Math.min(this.cut, Math.max(0, cuts.length - 1))];
    const prep = preps[Math.min(this.prep, Math.max(0, preps.length - 1))];
    const total = cut ? Math.round(cut.kg * this.grams / 1000 + (prep ? prep.fee : 0)) : 0;
    return html`<section id="order" class=${`mt-root mt-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mt-wrap">
        ${heading(cfg)}
        ${cut ? html`<div class="mt-wo mt-rev">
          <div>
            <div class="mt-wo-row"><b>${t({ ar: "القطعة", en: "Cut" })}</b><div class="mt-wo-opts" role="radiogroup">${cuts.map((row, i) => html`<button type="button" role="radio" aria-checked=${row === cut ? "true" : "false"} class=${row === cut ? "is-on" : ""} @click=${() => { this.cut = i; }}>${row.name}</button>`)}</div></div>
            <div class="mt-wo-row"><b>${t({ ar: `الوزن: ${localDigits(this.grams)} غ`, en: `Weight: ${this.grams} g` })}</b><input type="range" min="250" max="5000" step="250" .value=${String(this.grams)} @input=${(e: Event) => { this.grams = Number((e.target as HTMLInputElement).value); }} /></div>
            ${preps.length ? html`<div class="mt-wo-row"><b>${t({ ar: "التقطيع", en: "Prep" })}</b><div class="mt-wo-opts" role="radiogroup">${preps.map((row, i) => html`<button type="button" role="radio" aria-checked=${row === prep ? "true" : "false"} class=${row === prep ? "is-on" : ""} @click=${() => { this.prep = i; }}>${row.name}</button>`)}</div></div>` : nothing}
          </div>
          <div class="mt-wo-scale" aria-live="polite"><small>${cut.name}${prep ? ` · ${prep.name}` : ""}</small><b>${localDigits((this.grams / 1000).toFixed(2))}</b><small>${t({ ar: "كيلوغرام", en: "kilograms" })}</small><strong>${priceText(total)}</strong>${renderCta(cfg.button, String(cfg.url || ""), "light")}</div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
