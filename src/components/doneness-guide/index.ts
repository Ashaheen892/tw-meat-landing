import { html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mt-dg { display: grid; gap: 18px; max-width: 900px; margin-inline: auto; }
.mt-dg-strip { display: grid; grid-template-columns: repeat(var(--n), 1fr); border-radius: 14px; overflow: hidden; }
.mt-dg-strip button { display: grid; place-items: center; gap: 4px; min-height: 120px; padding: 10px 4px; border: 0; background: var(--c); color: #fff; font: inherit; font-weight: 800; font-size: .9rem; cursor: pointer; text-shadow: 0 1px 2px rgba(0,0,0,.4); }
.mt-dg-strip button.is-on { box-shadow: inset 0 0 0 4px #1d1715; }
.mt-dg-strip small { font: 700 .8rem/1 ui-monospace, monospace; }
.mt-dg-card { display: grid; grid-template-columns: 90px 1fr; gap: 18px; align-items: center; padding: 20px; background: var(--card); }
.mt-dg-card i { width: 90px; aspect-ratio: 1; border-radius: 50%; background: radial-gradient(circle, var(--c) 0 45%, #6b3a24 47% 60%, #3a1f14 62%); }
.mt-dg-card b { font-family: var(--display); font-size: 1.4rem; }`;

export default class DonenessGuide extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private at = 2;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mt-doneness-guide", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), temp: numOf(row.temp, 55), color: String(row.color || "#c0392b"), text: localizedString(row.text) })).filter((row) => row.name);
    const at = Math.min(this.at, Math.max(0, items.length - 1));
    const item = items[at];
    return html`<section id="doneness" class=${`mt-root mt-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mt-wrap">
        ${heading(cfg)}
        ${item ? html`<div class="mt-dg mt-rev">
          <div class="mt-dg-strip" style=${`--n:${items.length}`} role="radiogroup">${items.map((row, i) => html`<button type="button" role="radio" aria-checked=${i === at ? "true" : "false"} class=${i === at ? "is-on" : ""} style=${`--c:${row.color}`} @click=${() => { this.at = i; }}>${row.name}<small>${localDigits(row.temp)}°</small></button>`)}</div>
          <div class="mt-dg-card" aria-live="polite"><i style=${`--c:${item.color}`} aria-hidden="true"></i><div><b>${item.name} · ${localDigits(item.temp)}°${t({ ar: "م", en: "C" })}</b><p>${item.text}</p></div></div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
