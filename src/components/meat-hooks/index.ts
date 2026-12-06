import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mt-hk { display: grid; gap: 24px; }
.mt-hk-rail { position: relative; display: flex; flex-wrap: wrap; justify-content: center; gap: 30px 18px; padding-top: 34px; }
.mt-hk-rail::before { content: ""; position: absolute; top: 0; inset-inline: 0; height: 8px; border-radius: 4px; background: linear-gradient(180deg, #c9c4bc, #8d867c); }
.mt-hk-tag { position: relative; display: grid; gap: 2px; min-width: 160px; padding: 26px 18px 16px; background: repeating-linear-gradient(90deg, rgba(0,0,0,.03) 0 2px, transparent 2px 7px), #c8a77e; color: #1d1715; text-align: center; clip-path: polygon(20px 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%, 0 20px); }
.mt-hk-tag::before { content: ""; position: absolute; top: 8px; left: 50%; width: 10px; height: 10px; margin-left: -5px; border-radius: 50%; background: var(--page); }
.mt-hk-tag::after { content: ""; position: absolute; top: -30px; left: 50%; width: 2px; height: 34px; background: #8d867c; }
.mt-hk-tag img { max-height: 30px; width: auto; margin-inline: auto; }
.mt-hk-tag small { color: #a3231a; font-weight: 700; font-size: .74rem; }`;

export default class MeatHooks extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mt-meat-hooks", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), role: localizedString(row.role), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<b>${row.name}</b>`}${row.role ? html`<small>${row.role}</small>` : nothing}`;
    return html`<section id="partners" class=${`mt-root mt-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mt-wrap mt-hk">
        <div class="mt-rev" style="text-align:center">
          ${localizedString(cfg.kicker) ? html`<p class="mt-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          ${localizedString(cfg.title) ? html`<h2 class="mt-h2">${localizedString(cfg.title)}</h2>` : nothing}
          ${localizedString(cfg.text) ? html`<p class="mt-lead">${localizedString(cfg.text)}</p>` : nothing}
        </div>
        ${items.length ? html`<div class="mt-hk-rail mt-rev" style="--i:1">${items.map((row) => row.url
          ? html`<a class="mt-hk-tag" href=${row.url}>${inner(row)}</a>`
          : html`<div class="mt-hk-tag">${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
