"use client";

import { useEffect, useRef, useState } from "react";

type TouchCard = { el: HTMLElement; start: () => void; stop: () => void; playing: boolean };
const touchCards = new Set<TouchCard>();
let picking = 0;

/** Play the touch cards in the row nearest the middle of the screen, if most of it shows. */
function pickTouch() {
  if (picking) return;
  picking = requestAnimationFrame(() => {
    picking = 0;
    const mid = window.innerHeight / 2;
    let best: TouchCard | null = null;
    let bestD = Infinity;
    for (const c of touchCards) {
      const r = c.el.getBoundingClientRect();
      const seen = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
      if (r.height === 0 || seen / r.height < 0.6) continue;
      const d = Math.abs(r.top + r.height / 2 - mid);
      if (d < bestD) {
        bestD = d;
        best = c;
      }
    }
    // the whole row plays: cards side by side share a middle
    const row = best ? best.el.getBoundingClientRect() : null;
    for (const c of touchCards) {
      const r = c.el.getBoundingClientRect();
      const play = !!row && Math.abs(r.top - row.top) < 4 && Math.abs(r.bottom - row.bottom) < 4;
      if (play && !c.playing) c.start();
      if (!play && c.playing) c.stop();
      c.playing = play;
    }
  });
}

if (typeof window !== "undefined") {
  window.addEventListener("scroll", () => touchCards.size && pickTouch(), { passive: true });
  window.addEventListener("resize", () => touchCards.size && pickTouch());
}

/**
 * A client video's still, marked as video by a play box, with its short
 * muted loop over it. With a mouse the loop plays while the pointer is on
 * the card (or the card has keyboard focus); on a touch screen only the
 * row nearest the middle of the screen plays. It fades in only once it
 * is really playing, and back out to the still after. Reduced motion and Data Saver
 * keep the still and never load the loop.
 */
export function VideoLoop({
  still,
  loop,
  w,
  h,
  alt,
  eager,
}: {
  still: string;
  loop: string;
  w: number;
  h: number;
  alt: string;
  eager: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const want = useRef(false);
  const [on, setOn] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
    const el = box.current;
    if (!el) return;

    const start = () => {
      want.current = true;
      setOn(true);
      const v = video.current;
      if (!v) return;
      v.currentTime = 0;
      v.play().catch(() => {});
    };
    const stop = () => {
      want.current = false;
      setShown(false);
      video.current?.pause();
    };

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      // load just before it can be hovered, so the first hover is instant
      const near = new IntersectionObserver(
        ([e]) => {
          if (!e.isIntersecting) return;
          setOn(true);
          near.disconnect();
        },
        { rootMargin: "300px 0px" },
      );
      near.observe(el);
      const card = el.closest("a") ?? el;
      card.addEventListener("mouseenter", start);
      card.addEventListener("mouseleave", stop);
      card.addEventListener("focus", start);
      card.addEventListener("blur", stop);
      return () => {
        near.disconnect();
        card.removeEventListener("mouseenter", start);
        card.removeEventListener("mouseleave", stop);
        card.removeEventListener("focus", start);
        card.removeEventListener("blur", stop);
      };
    }

    // touch: of the cards mostly on screen, only the one nearest the middle plays
    const me = { el, start, stop, playing: false };
    touchCards.add(me);
    pickTouch();
    return () => {
      touchCards.delete(me);
      pickTouch();
    };
  }, []);

  // a start that came before the video element existed
  useEffect(() => {
    if (on && want.current) video.current?.play().catch(() => {});
  }, [on]);

  return (
    <div ref={box} className="relative">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={still}
        width={w}
        height={h}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="block h-auto w-full bg-black"
      />
      {on && (
        <video
          ref={video}
          src={loop}
          width={w}
          height={h}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => want.current && setShown(true)}
          className={`absolute inset-0 block h-full w-full object-cover transition-opacity duration-[var(--duration-slow)] ease-[var(--ease-smooth-out)] ${
            shown ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
      <span aria-hidden="true" className={`video-play ${shown ? "opacity-0" : "opacity-100"}`}>
        <svg viewBox="0 0 10 12" width="10" height="12">
          <path d="M0 0 L10 6 L0 12 Z" fill="currentColor" />
        </svg>
      </span>
    </div>
  );
}
