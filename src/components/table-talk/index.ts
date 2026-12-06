import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mt-tt { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 18px; }
.mt-tt-card { display: grid; gap: 12px; padding: 26px 22px; background: radial-gradient(ellipse at 30% 20%, rgba(255,255,255,.06), transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(255,255,255,.04), transparent 50%), #24302a; color: #eef0ea; border: 8px solid #8a6a44; }
.mt-tt-card p { font-family: var(--display); font-size: 1.1rem; line-height: 1.8; }
.mt-tt-card cite { font-style: normal; color: #e7b04a; font-weight: 700; }
.mt-tt-card cite small { display: block; color: rgba(238,240,234,.6); font-weight: 400; }`;

export default class TableTalk extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mt-table-talk", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ text: localizedString(row.text), name: localizedString(row.name), dish: localizedString(row.dish) })).filter((row) => row.text);
    return html`<section id="reviews" class=${`mt-root mt-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mt-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="mt-tt">${items.map((row, i) => html`<blockquote class="mt-tt-card mt-rev" style=${`--i:${i % 3}`}><p>${row.text}</p><cite>${row.name}${row.dish ? html`<small>${row.dish}</small>` : nothing}</cite></blockquote>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
