import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, img, numOf, priceText } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mt-bh { position: relative; padding: 0; overflow: hidden; }
.mt-bh-pic { position: relative; min-height: 560px; background: var(--soft); }
@container (min-width: 940px) { .mt-bh-pic { min-height: 660px; } }
.mt-bh-pic img, .mt-bh-pic .mt-ph { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.mt-bh-pic::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, rgba(29,23,21,.75), rgba(29,23,21,.15) 70%); }
html[dir="rtl"] .mt-bh-pic::after { background: linear-gradient(270deg, rgba(29,23,21,.75), rgba(29,23,21,.15) 70%); }
.mt-bh-tag { position: absolute; z-index: 1; top: 50%; inset-inline-start: clamp(20px, 6vw, 80px); display: grid; gap: 14px; justify-items: start; width: min(88%, 480px); padding: 46px 30px 30px; background: repeating-linear-gradient(90deg, rgba(0,0,0,.03) 0 2px, transparent 2px 7px), #c8a77e; color: #1d1715; translate: 0 -50%; rotate: -2deg; clip-path: polygon(30px 0, calc(100% - 30px) 0, 100% 30px, 100% 100%, 0 100%, 0 30px); box-shadow: 0 30px 40px -20px rgba(0,0,0,.5); }
.mt-bh-tag::before { content: ""; position: absolute; top: 14px; left: 50%; width: 16px; height: 16px; margin-left: -8px; border-radius: 50%; background: #1d1715; box-shadow: inset 0 0 0 4px #f6f1ea; }
.mt-bh-title { font-family: var(--display); font-weight: 800; font-size: clamp(2.2rem, 5.4vw, 3.8rem); line-height: 1.2; }
.mt-bh-title em { font-style: normal; color: #a3231a; }
.mt-bh-text { max-width: 40ch; }
.mt-bh-stamps { display: flex; flex-wrap: wrap; gap: 6px; }
.mt-bh-stamps span { padding: 4px 10px; border: 2px solid #a3231a; color: #a3231a; font-weight: 800; font-size: .8rem; transform: rotate(-2deg); }
.mt-bh-buy { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; }
.mt-bh-buy strong { font-size: 1.6rem; font-weight: 800; }`;

export default class ButcherHero extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mt-butcher-hero", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const title = localizedString(cfg.title);
    const price = numOf(cfg.price);
    const stamps = rows<Record<string, any>>(cfg, "stamps").map((row) => localizedString(row.label)).filter(Boolean);
    return html`<section class=${`mt-root mt-bh ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <figure class="mt-bh-pic">${img(cfg.image, title)}</figure>
      <div class="mt-bh-tag mt-rev">
        ${localizedString(cfg.kicker) ? html`<p class="mt-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
        <h1 class="mt-bh-title">${title} ${localizedString(cfg.title_accent) ? html`<em>${localizedString(cfg.title_accent)}</em>` : nothing}</h1>
        ${localizedString(cfg.text) ? html`<p class="mt-bh-text">${localizedString(cfg.text)}</p>` : nothing}
        ${stamps.length ? html`<div class="mt-bh-stamps">${stamps.map((stamp) => html`<span>${stamp}</span>`)}</div>` : nothing}
        <div class="mt-bh-buy">${price ? html`<strong>${t({ ar: `${priceText(price)} / كغ`, en: `${priceText(price)} / kg` })}</strong>` : nothing}${renderCta(cfg.button, String(cfg.url || ""))}</div>
      </div>
    </section>`;
  }
}
