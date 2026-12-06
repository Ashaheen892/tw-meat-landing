import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mt-fm { display: flex; flex-wrap: wrap; justify-content: center; gap: 22px; }
.mt-fm-stamp { display: grid; place-items: center; align-content: center; gap: 4px; width: 150px; aspect-ratio: 1; border-radius: 50%; border: 4px double var(--accent); color: var(--accent); text-align: center; rotate: var(--r); }
.mt-fm-stamp img { width: 64px; height: 64px; border-radius: 50%; object-fit: cover; filter: sepia(.4); }
.mt-fm-stamp b { font-weight: 800; font-size: .95rem; }
.mt-fm-stamp small { font-size: .7rem; letter-spacing: .1em; }`;

export default class MeatFarms extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mt-meat-farms", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const turns = ["-6deg", "4deg", "-3deg", "7deg", "-8deg", "3deg"];
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : nothing}${row.name ? html`<b>${row.name}</b>` : nothing}${row.note ? html`<small>${row.note}</small>` : nothing}`;
    return html`<section id="brands" class=${`mt-root mt-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mt-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="mt-fm">${items.map((row, at) => row.url
          ? html`<a class="mt-fm-stamp mt-rev" style=${`--i:${at % 6};--r:${turns[at % 6]}`} href=${row.url}>${inner(row)}</a>`
          : html`<div class="mt-fm-stamp mt-rev" style=${`--i:${at % 6};--r:${turns[at % 6]}`}>${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
