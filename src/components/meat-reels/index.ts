import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, localDigits, emptyCopy } from "../../utils/ui.js";
import { watchReels } from "../../utils/reels.js";
import { clipUrl, isFileClip, frameSrc } from "../../utils/video.js";
import { mount } from "../../utils/section.js";

const css = `.mt-rl-media { position: relative; overflow: hidden; background: #111; }
.mt-rl-media > video, .mt-rl-media > img, .mt-rl-media > iframe, .mt-rl-media > .mt-ph { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border: 0; }
.mt-rl-tap { position: absolute; z-index: 2; inset: 0; border: 0; background: transparent; cursor: pointer; }
.mt-rl-snd { position: absolute; z-index: 3; top: 10px; inset-inline-end: 10px; padding: 3px 10px; border-radius: 999px; background: rgba(0,0,0,.55); color: #fff; font-size: .7rem; pointer-events: none; }

.mt-rl-tl { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; }
@container (min-width: 820px) { .mt-rl-tl { grid-template-columns: repeat(4, 1fr); grid-auto-rows: 1fr; } .mt-rl-tl article:first-child { grid-column: span 2; grid-row: span 2; } }
.mt-rl-tl article { position: relative; }
.mt-rl-tl .mt-rl-media { aspect-ratio: 3 / 4; height: 100%; }
.mt-rl-tl article:first-child .mt-rl-media { aspect-ratio: auto; min-height: 100%; }
.mt-rl-tl-cap { position: absolute; z-index: 3; inset: auto 0 0; display: grid; gap: 4px; padding: 40px 14px 14px; background: linear-gradient(0deg, rgba(0,0,0,.85), transparent); color: #fff; pointer-events: none; }
.mt-rl-tl-cap .mt-btn { pointer-events: auto; justify-self: start; }
.mt-rl-tl-n { position: absolute; z-index: 3; top: 10px; inset-inline-start: 10px; display: grid; place-items: center; width: 34px; height: 34px; background: var(--accent); color: #fff; font-weight: 900; pointer-events: none; }`;

export default class MeatReels extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private active = -1;
  @state() private opened: number[] = [];
  @state() private at = 0;
  private stopReels = () => {};
  protected updated() {
    this.stopReels();
    this.stopReels = watchReels(this);
  }
  private tap(index: number, video: string) {
    this.at = index;
    if (!video) return;
    if (!isFileClip(video)) {
      if (!this.opened.includes(index)) this.opened = [...this.opened, index];
      return;
    }
    this.active = this.active === index ? -1 : index;
    this.querySelectorAll<HTMLVideoElement>("video[data-reel]").forEach((el) => {
      const mine = Number(el.dataset.reel) === this.active;
      el.muted = !mine;
      if (mine) void el.play().catch(() => undefined);
    });
  }
  private media(clip: { video: string; poster: string; name: string }, index: number) {
    const file = clip.video && isFileClip(clip.video);
    const frame = clip.video && !file && this.opened.includes(index);
    return html`${file
      ? html`<video data-reel=${index} src=${clip.video} poster=${clip.poster || nothing} muted loop playsinline preload="metadata" aria-label=${clip.name}></video>`
      : frame
        ? html`<iframe src=${frameSrc(clip.video)} title=${clip.name} allow="autoplay; encrypted-media; picture-in-picture"></iframe>`
        : clip.poster ? html`<img src=${clip.poster} alt=${clip.name} loading="lazy" />` : html`<span class="mt-ph"></span>`}
      ${frame ? nothing : html`<button type="button" class="mt-rl-tap" aria-label=${file ? (this.active === index ? t({ ar: "كتم الصوت", en: "Mute" }) : t({ ar: "تشغيل بالصوت", en: "Play with sound" })) : t({ ar: "تشغيل الفيديو", en: "Play video" })} @click=${() => this.tap(index, clip.video)}></button>`}
      ${clip.video && !frame ? html`<span class="mt-rl-snd" aria-hidden="true">${file && this.active === index ? t({ ar: "بالصوت", en: "Sound on" }) : t({ ar: "▶ اضغط للصوت", en: "▶ Tap for sound" })}</span>` : nothing}`;
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mt-meat-reels", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopReels();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const clips = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ video: clipUrl(row.video), poster: String(row.poster || "").trim(), name: localizedString(row.name), detail: localizedString(row.detail), button: localizedString(row.button), url: String(row.url || "").trim() }))
      .filter((row) => row.video || row.poster);
    const at = Math.min(this.at, Math.max(0, clips.length - 1));
    void at;
    return html`<section id="reels" class=${`mt-root mt-sec  ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mt-wrap">
        ${heading(cfg)}
        ${clips.length ? html`<div class="mt-rl-tl mt-rev">${clips.map((clip, i) => html`<article>
          <div class="mt-rl-media">${this.media(clip, i)}</div>
          <span class="mt-rl-tl-n">${localDigits(i + 1)}</span>
          <div class="mt-rl-tl-cap"><b>${clip.name}</b>${clip.detail ? html`<small>${clip.detail}</small>` : nothing}${clip.button ? renderCta(clip.button, clip.url, "light") : nothing}</div>
        </article>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
