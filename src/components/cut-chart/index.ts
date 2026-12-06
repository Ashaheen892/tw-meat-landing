import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mt-cc { display: grid; gap: 24px; }
@container (min-width: 880px) { .mt-cc { grid-template-columns: 1.1fr 1fr; align-items: start; } }
.mt-cc-map { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; padding: 16px; border-radius: 40% 30% 30% 40% / 40% 40% 30% 30%; background: #e6d6c3; }
.mt-cc-map button { min-height: 70px; padding: 8px 4px; border: 0; border-radius: 10px; background: color-mix(in srgb, #a3231a calc(30% + var(--k) * 8%), #f6f1ea); color: #fff; font: inherit; font-weight: 800; font-size: .88rem; cursor: pointer; text-shadow: 0 1px 2px rgba(0,0,0,.4); }
.mt-cc-map button.is-on { outline: 3px solid #1d1715; outline-offset: 2px; }
.mt-cc-card { display: grid; gap: 12px; padding: 24px; background: var(--card); border-top: 6px solid var(--accent); }
.mt-cc-card h3 { font-family: var(--display); font-size: 1.8rem; font-weight: 800; }
.mt-cc-card dl { display: grid; gap: 8px; }
.mt-cc-card dl div { display: grid; grid-template-columns: 110px 1fr; gap: 10px; }
.mt-cc-card dt { color: var(--muted); font-weight: 700; }
.mt-cc-card dd { margin: 0; }
.mt-cc-card strong { font-size: 1.5rem; color: var(--accent); }`;

export default class CutChart extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private at = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mt-cut-chart", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), best: localizedString(row.best), cook: localizedString(row.cook), kg: numOf(row.kg) })).filter((row) => row.name);
    const at = Math.min(this.at, Math.max(0, items.length - 1));
    const item = items[at];
    return html`<section id="cuts" class=${`mt-root mt-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mt-wrap">
        ${heading(cfg)}
        ${item ? html`<div class="mt-cc">
          <div class="mt-cc-map mt-rev" role="tablist">${items.map((row, i) => html`<button type="button" role="tab" aria-selected=${i === at ? "true" : "false"} class=${i === at ? "is-on" : ""} style=${`--k:${i % 6}`} @click=${() => { this.at = i; }}>${row.name}</button>`)}</div>
          <div class="mt-cc-card mt-rev" style="--i:1" role="tabpanel" aria-live="polite">
            <h3>${item.name}</h3>
            <dl>${item.best ? html`<div><dt>${t({ ar: "مناسبة لـ", en: "Best for" })}</dt><dd>${item.best}</dd></div>` : nothing}${item.cook ? html`<div><dt>${t({ ar: "الطهي", en: "Cooking" })}</dt><dd>${item.cook}</dd></div>` : nothing}</dl>
            ${item.kg ? html`<strong>${t({ ar: `${priceText(item.kg)} / كغ`, en: `${priceText(item.kg)} / kg` })}</strong>` : nothing}
            ${renderCta(cfg.button, String(cfg.url || ""))}
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
