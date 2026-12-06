import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy } from "../../utils/ui.js";
import { contactActions } from "../../utils/contact.js";
import { mount } from "../../utils/section.js";

const css = `.mt-ol { display: grid; gap: 22px; max-width: 900px; margin-inline: auto; padding: clamp(28px, 5vw, 46px); background: #fffdf8; color: #1d1715; background-image: repeating-linear-gradient(180deg, transparent 0 31px, #e6d6c3 31px 32px); border-top: 34px solid var(--accent); box-shadow: 0 20px 40px -26px rgba(0,0,0,.5); }
@container (min-width: 820px) { .mt-ol { grid-template-columns: 1.1fr 1fr; align-items: center; } }
.mt-ol .mt-h2 { color: inherit; }
.mt-ol-hours { margin-top: 8px; color: var(--accent); font-weight: 800; }
.mt-ol-acts { display: grid; gap: 8px; }
.mt-ol-acts a { display: grid; gap: 2px; padding: 14px 18px; border: 2px solid #1d1715; background: #fff; color: #1d1715; }
.mt-ol-acts a:hover { background: #1d1715; color: #fff; }
.mt-ol-acts small { color: var(--accent); font-weight: 700; font-size: .76rem; }
.mt-ol-acts b { overflow-wrap: anywhere; }`;

export default class MeatCall extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mt-meat-call", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const actions = contactActions(cfg);
    return html`<section id="contact" class=${`mt-root mt-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)} aria-label=${localizedString(cfg.title) || t({ ar: "تواصل", en: "Contact" })}>
      <div class="mt-wrap">
        <div class="mt-ol mt-rev">
          <div>
            ${localizedString(cfg.kicker) ? html`<p class="mt-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
            ${localizedString(cfg.title) ? html`<h2 class="mt-h2">${localizedString(cfg.title)}</h2>` : nothing}
            ${localizedString(cfg.text) ? html`<p>${localizedString(cfg.text)}</p>` : nothing}
            ${localizedString(cfg.hours) ? html`<p class="mt-ol-hours">${localizedString(cfg.hours)}</p>` : nothing}
          </div>
          ${actions.length ? html`<div class="mt-ol-acts">${actions.map((item) => html`<a href=${item.href} target=${item.kind === "wa" ? "_blank" : "_self"} rel="noopener"><small>${item.kicker}</small><b>${item.value}</b></a>`)}</div>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
}
