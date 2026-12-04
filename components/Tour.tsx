"use client";

import { useEffect, useRef, useState } from "react";
import manifest from "@/content/tour.json";
import { chapters, site } from "@/content/site";

/**
 * The scroll tour: a pinned canvas that plays a frame sequence as the page scrolls,
 * with one line of text per chapter.
 *
 * Without JavaScript, or with reduced motion, it renders as plain stacked sections,
 * each with its own still. The pinned version switches on after mount.
 */

const COUNT = manifest.count;
const frameSrc = (set: "l" | "p", i: number) => `/tour/${set}/${String(i + 1).padStart(4, "0")}.webp`;

// One text chapter per clip. If the counts differ, the shorter list wins and the last
// chapter keeps whatever footage is left.
const SHOWN = Math.min(chapters.length, manifest.chapters.length);
const shown = chapters.slice(0, SHOWN);
const clips = manifest.chapters.slice(0, SHOWN).map((c, i) => ({
  start: c.start,
  end: i === SHOWN - 1 ? COUNT : c.end,
}));

// Slide 0 is the title. It shares the first chapter's footage, then hands over to it.
const TITLE_SHARE = 0.42;
const slides = [
  { from: 0, to: clips[0].end * TITLE_SHARE },
  ...clips.map((c, i) => ({
    from: i === 0 ? c.end * TITLE_SHARE : c.start,
    to: c.end,
  })),
].map((s) => ({ from: s.from / COUNT, to: s.to / COUNT }));

/** Frame order for loading: a coarse pass first, so scrubbing works before everything is in. */
function loadOrder(count: number, step0: number) {
  const seen = new Set<number>();
  const order: number[] = [];
  for (let step = step0; step >= 1; step = Math.floor(step / 2)) {
    for (let i = 0; i < count; i += step) {
      if (!seen.has(i)) {
        seen.add(i);
        order.push(i);
      }
    }
    if (step === 1) break;
  }
  return order;
}

export default function Tour() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  useEffect(() => {
    const el = root.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    const ctx = cv.getContext("2d", { alpha: false });
    if (!ctx) return;

    setLive(true);

    const portrait = window.matchMedia("(max-aspect-ratio: 4/5)");
    let set: "l" | "p" = portrait.matches ? "p" : "l";
    let frames: (HTMLImageElement | undefined)[] = new Array(COUNT);
    let generation = 0;
    let drawn = -1;
    let current = 0; // eased position, in frames
    let target = 0;
    let raf = 0;
    let visible = true;

    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

    function nearest(i: number) {
      if (frames[i]) return i;
      for (let d = 1; d < COUNT; d++) {
        if (i - d >= 0 && frames[i - d]) return i - d;
        if (i + d < COUNT && frames[i + d]) return i + d;
      }
      return -1;
    }

    function draw(force = false) {
      const i = nearest(Math.round(current));
      if (i < 0 || (i === drawn && !force)) return;
      const img = frames[i]!;
      const cw = cv!.width;
      const ch = cv!.height;
      const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * s;
      const h = img.naturalHeight * s;
      ctx!.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
      drawn = i;
      cv!.dataset.ready = "true";
    }

    function load() {
      const mine = ++generation;
      frames = new Array(COUNT);
      drawn = -1;
      const order = loadOrder(COUNT, 8);
      const queue = saveData ? order.filter((i) => i % 4 === 0) : order;
      let next = 0;
      const pump = () => {
        if (mine !== generation || next >= queue.length) return;
        const i = queue[next++];
        const img = new Image();
        img.decoding = "async";
        img.onload = img.onerror = () => {
          if (mine !== generation) return;
          if (img.naturalWidth) {
            frames[i] = img;
            if (Math.abs(i - current) < 6) draw(true);
          }
          pump();
        };
        img.src = frameSrc(set, i);
      };
      for (let k = 0; k < 6; k++) pump();
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = cv!.getBoundingClientRect();
      const w = Math.round(r.width * dpr);
      const h = Math.round(r.height * dpr);
      if (cv!.width !== w || cv!.height !== h) {
        cv!.width = w;
        cv!.height = h;
        draw(true);
      }
    }

    function measure() {
      const r = el!.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      target = p * (COUNT - 1);
      let a = slides.length - 1;
      for (let i = 0; i < slides.length; i++) {
        if (p < slides[i].to) {
          a = i;
          break;
        }
      }
      if (a !== activeRef.current) {
        activeRef.current = a;
        setActive(a);
      }
      el!.style.setProperty("--tour-p", p.toFixed(4));
    }

    function tick() {
      raf = 0;
      current += (target - current) * 0.2;
      if (Math.abs(target - current) < 0.02) current = target;
      draw();
      if (current !== target && visible) raf = requestAnimationFrame(tick);
    }

    function onScroll() {
      measure();
      if (!raf && visible) raf = requestAnimationFrame(tick);
    }

    function onSetChange() {
      set = portrait.matches ? "p" : "l";
      load();
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) onScroll();
    });
    io.observe(el);

    const ro = new ResizeObserver(() => {
      resize();
      onScroll();
    });
    ro.observe(cv);

    window.addEventListener("scroll", onScroll, { passive: true });
    portrait.addEventListener("change", onSetChange);
    const onReduce = () => {
      if (reduce.matches) window.location.reload();
    };
    reduce.addEventListener("change", onReduce);

    resize();
    measure();
    current = target;
    load();

    return () => {
      generation++;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      portrait.removeEventListener("change", onSetChange);
      reduce.removeEventListener("change", onReduce);
    };
  }, []);

  /** Scroll so that slide i is on screen. Used by the chapter rail and by keyboard focus. */
  function goTo(i: number) {
    const el = root.current;
    if (!el) return;
    const span = el.offsetHeight - window.innerHeight;
    const s = slides[i];
    const p = i === 0 ? 0 : s.from + (s.to - s.from) * 0.35;
    const top = el.getBoundingClientRect().top + window.scrollY + span * p;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  }

  function onFocus(i: number) {
    if (live && activeRef.current !== i) goTo(i);
  }

  const still = (chapter: number) => {
    const c = clips[chapter];
    return Math.round(c.start + (c.end - c.start) * 0.6);
  };

  return (
    <section
      ref={root}
      className="tour"
      data-live={live}
      aria-label="A walk through the hotel, from the gate to the table"
      style={{ ["--tour-screens" as string]: slides.length + 0.6 }}
    >
      <div className="tour__stage">
        <picture className="tour__poster">
          <source media="(max-aspect-ratio: 4/5)" srcSet={frameSrc("p", 0)} />
          <img src={frameSrc("l", 0)} alt="" width={1440} height={810} fetchPriority="high" />
        </picture>
        <canvas ref={canvas} className="tour__canvas" aria-hidden="true" />
        <div className="tour__shade" aria-hidden="true" />

        <div className="tour__slides wrap">
          <div className="tour__slide tour__slide--title" data-on={active === 0} onFocus={() => onFocus(0)}>
            <picture className="tour__still">
              <source media="(max-aspect-ratio: 4/5)" srcSet={frameSrc("p", 0)} />
              <img src={frameSrc("l", 0)} alt="" width={1440} height={810} />
            </picture>
            <div className="tour__text">
              <p className="tour__mark" lang="mr" aria-hidden="true">
                {site.nameMr}
              </p>
              <h1>{site.tagline}</h1>
              <p className="tour__fact">On the Katraj Bypass at Handewadi. Lunch from 12:30, dinner from 7:30.</p>
              <div className="actions">
                <a className="btn" href={site.mapsUrl} target="_blank" rel="noopener">
                  Get directions
                </a>
                <a className="link" href={site.phoneHref}>
                  Call {site.phone}
                </a>
              </div>
            </div>
          </div>

          {shown.map((c, i) => (
            <div
              key={c.id}
              className="tour__slide"
              data-on={active === i + 1}
              onFocus={() => onFocus(i + 1)}
            >
              <picture className="tour__still">
                <source media="(max-aspect-ratio: 4/5)" srcSet={frameSrc("p", still(i))} />
                <img src={frameSrc("l", still(i))} alt="" width={1440} height={810} loading="lazy" />
              </picture>
              <div className="tour__text">
                <p className="tour__chapter">
                  <span lang="mr">{c.mr}</span>
                  <span className="tour__count">
                    {i + 1} of {shown.length}
                  </span>
                </p>
                <h2>{c.title}</h2>
                <p className="tour__body">{c.body}</p>
                {i === shown.length - 1 && (
                  <div className="actions">
                    <a className="btn" href="#menu">
                      See the menu
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <nav className="tour__rail" aria-label="Tour chapters">
          <ol>
            {shown.map((c, i) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => goTo(i + 1)}
                  aria-current={active === i + 1 ? "step" : undefined}
                >
                  <span className="tour__tick" aria-hidden="true" />
                  <span className="tour__rail-name">{c.en}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
