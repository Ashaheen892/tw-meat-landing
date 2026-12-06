import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, numOf, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mt-mc { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 18px; }
.mt-mc-item { display: grid; gap: 0; background: var(--card); box-shadow: 0 14px 24px -20px rgba(0,0,0,.5); }
.mt-mc-item figure { aspect-ratio: 4 / 3; overflow: hidden; background: var(--soft); }
.mt-mc-item img { width: 100%; height: 100%; object-fit: cover; }
.mt-mc-label { display: grid; grid-template-columns: 1fr auto; gap: 4px 10px; align-items: end; padding: 14px 16px; border-top: 4px solid var(--accent); }
.mt-mc-label b { font-family: var(--display); font-size: 1.2rem; font-weight: 800; }
.mt-mc-label small { grid-column: 1; color: var(--muted); }
.mt-mc-label strong { grid-row: 1 / 3; grid-column: 2; display: grid; place-items: center; min-width: 76px; padding: 8px; background: #1d1715; color: #fff; font-size: 1rem; text-align: center; }
.mt-mc-label strong em { display: block; font-style: normal; font-size: .7rem; color: #c8a77e; }`;

export default class MeatCounter extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mt-meat-counter", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), origin: localizedString(row.origin), kg: numOf(row.kg), image: row.image })).filter((row) => row.name);
    return html`<section id="counter" class=${`mt-root mt-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mt-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="mt-mc">${items.map((row, i) => html`<article class="mt-mc-item mt-rev" style=${`--i:${i % 4}`}><figure>${img(row.image, row.name)}</figure><div class="mt-mc-label"><b>${row.name}</b>${row.origin ? html`<small>${row.origin}</small>` : nothing}${row.kg ? html`<strong>${priceText(row.kg)}<em>${t({ ar: "للكيلو", en: "per kg" })}</em></strong>` : nothing}</div></article>`)}</div>
        <div style="text-align:center;margin-top:24px">${renderCta(cfg.button, String(cfg.url || ""))}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
