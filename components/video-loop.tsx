"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A client video's still with its short muted loop over it. The still is
 * what renders first; the loop loads only once the card nears the screen,
 * fades in when it is really playing, and pauses off screen. With reduced
 * motion the loop is never loaded and the still stays.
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
  const [on, setOn] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setOn(true);
        const v = video.current;
        if (!v) return;
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // the first play, once the video element exists
  useEffect(() => {
    if (on) video.current?.play().catch(() => {});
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
          onPlaying={() => setPlaying(true)}
          className={`absolute inset-0 block h-full w-full object-cover transition-opacity duration-[var(--duration-slow)] ease-[var(--ease-smooth-out)] ${
            playing ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}
