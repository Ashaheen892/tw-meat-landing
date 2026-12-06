import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mt-fq { max-width: 860px; margin-inline: auto; display: grid; gap: 8px; }
.mt-fq details { background: var(--card); border-inline-start: 6px solid var(--soft-2); }
.mt-fq details[open] { border-color: var(--accent); }
.mt-fq summary { list-style: none; display: flex; justify-content: space-between; gap: 14px; padding: 16px 20px; cursor: pointer; font-weight: 800; }
.mt-fq summary::-webkit-details-marker { display: none; }
.mt-fq summary::after { content: "▾"; color: var(--accent); transition: transform .3s; }
.mt-fq details[open] summary::after { transform: rotate(180deg); }
.mt-fq p { padding: 0 20px 18px; color: var(--ink-soft); }`;

export default class MeatFaq extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mt-meat-faq", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ q: localizedString(row.q), a: localizedString(row.a) }))
      .filter((row) => row.q);
    return html`<section id="faq" class=${`mt-root mt-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mt-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="mt-fq">${items.map((row, at) => html`<details class="mt-rev" style=${`--i:${at % 4}`} ?open=${at === 0}>
          <summary>${row.q}</summary>
          <p>${row.a}</p>
        </details>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
