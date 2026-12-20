"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Link } from "next-view-transitions";
import { usePathname } from "next/navigation";
import { Wordmark } from "./wordmark/wordmark";
import { LetterLight } from "./letter-light";
import { useDict, useHref } from "./lang";
import { LangSwitch } from "./lang-switch";
import { enPathOf } from "@/lib/i18n";

/** how long a pointer rests on the button before the panel opens, and how
    long it may wander off before it closes */
const OPEN_AFTER = 120;
const CLOSE_AFTER = 220;

export function SiteNav() {
  const raw = usePathname();
  const pathname = enPathOf(raw);
  const t = useDict().common;
  const h = useHref();

  return (
    <header
      className="site-nav fixed inset-x-0 top-0 z-50"
      style={{
        // deep enough that the row stays legible where a photograph runs
        // under it (mobile set views, full-bleed frames)
        background:
          "linear-gradient(to bottom, rgb(8 9 10 / 0.9) 0%, rgb(8 9 10 / 0.9) 70%, rgb(8 9 10 / 0) 100%)",
      }}
    >
      <nav
        className="flex items-center justify-between px-[var(--margin)] py-3.5"
        aria-label={t.nav.siteLabel}
      >
        <Link
          href={h("/")}
          aria-label={t.nav.homeLabel}
          className="tap t-opacity relative z-20 block text-hi"
        >
          <Wordmark className="h-[1.05rem] w-auto" />
        </Link>
        <PhoneMenu pathname={pathname} />
        <div className="hidden items-center gap-4 whitespace-nowrap md:flex lg:gap-7">
          <Link
            href={h("/dev")}
            className={`tap t-color hover:text-hi ${
              pathname === "/dev" ? "text-hi" : "text-mid"
            }`}
          >
            {t.nav.development}
          </Link>
          <PhotoMenu pathname={pathname} />
          <Link
            href={h("/services")}
            className={`tap t-color hover:text-hi ${
              servicesOn(pathname) ? "text-hi" : "text-mid"
            }`}
          >
            {t.nav.services}
          </Link>
          <Link
            href={h("/about")}
            className={`tap t-color hover:text-hi ${
              pathname === "/about" ? "text-hi" : "text-mid"
            }`}
          >
            {t.nav.about}
          </Link>
          <InquireButton on={pathname === "/inquiry"} />
          <LangSwitch />
        </div>
      </nav>
    </header>
  );
}

/** the inquiry, as a button in the header row on every page */
function InquireButton({ on }: { on?: boolean }) {
  const t = useDict().common;
  const h = useHref();
  return (
    <Link href={h("/inquiry")} className="btn btn-sm relative z-20" aria-current={on ? "page" : undefined}>
      <span className="btn-label">{t.nav.inquire}</span>
      <span className="btn-arrow" aria-hidden="true">
        <span>→</span>
      </span>
    </Link>
  );
}

/**
 * Phone menu: below md the row is the wordmark and one button. Open, a
 * full-screen panel lists every page. It closes on a new
 * page, on the button and on Escape; the page does not scroll behind it;
 * focus goes in, and back to the button.
 */
function PhoneMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const id = useId();
  const t = useDict().common;
  const h = useHref();
  const rows = [
    { href: "/dev", label: t.nav.development, on: pathname === "/dev" },
    ...photoItems(t, pathname),
    { href: "/services", label: t.nav.services, on: servicesOn(pathname) },
    { href: "/about", label: t.nav.about, on: pathname === "/about" },
  ];

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    list.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    const was = btn.current;
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      was?.focus();
    };
  }, [open]);

  return (
    <div className="flex items-center gap-5 md:hidden">
      {!open && pathname !== "/inquiry" && <InquireButton />}
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        className="m-menu-btn t-color text-hi"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? t.nav.close : t.nav.menu}
      </button>
      <div id={id} hidden={!open} className="m-menu develop" aria-label={t.nav.menuLabel}>
        <ul ref={list} className="m-0 list-none p-0">
          {rows.map((r) => (
            <li key={r.href}>
              <Link
                href={h(r.href)}
                aria-current={r.on ? "page" : undefined}
                className={`m-menu-row t-color ${r.on ? "text-hi" : "text-mid"}`}
                onClick={() => setOpen(false)}
              >
                <LetterLight as="p" className="type-d3">{r.label}</LetterLight>
              </Link>
            </li>
          ))}
        </ul>
        <div className="px-[var(--margin)] pt-8">
          <Link
            href={h("/inquiry")}
            aria-current={pathname === "/inquiry" ? "page" : undefined}
            className="btn w-full"
            onClick={() => setOpen(false)}
          >
            <span className="btn-label flex-1">{t.nav.inquire}</span>
            <span className="btn-arrow" aria-hidden="true">
              <span>→</span>
            </span>
          </Link>
        </div>
        <div className="px-[var(--margin)] pt-6">
          <LangSwitch />
        </div>
      </div>
    </div>
  );
}

/**
 * Photo & film — the ways into the photographs and the films, behind one
 * word.
 *
 * A disclosure, not an application menu: a button and a short list of
 * links. It opens on a resting pointer, on click or tap, and from the
 * keyboard; arrows walk the list, Escape hands focus back to the button,
 * and leaving it in any direction closes it.
 */
function PhotoMenu({
  pathname,
}: {
  pathname: string;
}) {
  const [open, setOpen] = useState(false);
  // opened by a resting pointer: leaving closes it, a click keeps it
  const byHover = useRef(false);
  const [focusTo, setFocusTo] = useState<"first" | "last" | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const id = useId();
  const t = useDict().common;
  const h = useHref();

  const items = photoItems(t, pathname);
  const here = items.some((i) => i.on);

  const clear = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  const close = useCallback((refocus = false) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    byHover.current = false;
    setOpen(false);
    if (refocus) buttonRef.current?.focus();
  }, []);

  const links = () => Array.from(listRef.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []);

  // a new page closes it
  useEffect(() => close(), [pathname, close]);

  // keyboard opening lands on an item once the list is on screen
  useEffect(() => {
    if (!open || !focusTo) return;
    const all = links();
    (focusTo === "first" ? all[0] : all[all.length - 1])?.focus();
    setFocusTo(null);
  }, [open, focusTo]);

  // a press anywhere else closes it
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open, close]);

  useEffect(() => clear, []);

  return (
    <div
      ref={wrapRef}
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType === "touch") return;
        clear();
        if (open) return;
        timer.current = setTimeout(() => {
          byHover.current = true;
          setOpen(true);
        }, OPEN_AFTER);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "touch") return;
        clear();
        if (!open || !byHover.current) return;
        timer.current = setTimeout(() => close(), CLOSE_AFTER);
      }}
      onBlur={(e) => {
        // tabbing out of the button or the last item closes it
        if (open && !wrapRef.current?.contains(e.relatedTarget as Node | null)) close();
      }}
      onKeyDown={(e) => {
        if (!open) return;
        if (e.key === "Escape") {
          e.preventDefault();
          close(true);
          return;
        }
        const all = links();
        const at = all.indexOf(document.activeElement as HTMLAnchorElement);
        let to: number | null = null;
        if (e.key === "ArrowDown") to = at < 0 ? 0 : (at + 1) % all.length;
        else if (e.key === "ArrowUp") to = at < 0 ? all.length - 1 : (at - 1 + all.length) % all.length;
        else if (e.key === "Home") to = 0;
        else if (e.key === "End") to = all.length - 1;
        if (to === null) return;
        e.preventDefault();
        all[to]?.focus();
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        className={`tap t-color hover:text-hi ${here || open ? "text-hi" : "text-mid"}`}
        onClick={(e) => {
          clear();
          // Enter or Space: a click with no pointer behind it
          const fromKeys = e.detail === 0;
          if (open && byHover.current && !fromKeys) {
            // the pointer opened it on the way to clicking: keep it open
            byHover.current = false;
            return;
          }
          if (open) return close();
          byHover.current = false;
          setOpen(true);
          if (fromKeys) setFocusTo("first");
        }}
        onKeyDown={(e) => {
          if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
          if (open) return; // the list's own handler walks it
          e.preventDefault();
          clear();
          byHover.current = false;
          setOpen(true);
          setFocusTo(e.key === "ArrowDown" ? "first" : "last");
        }}
      >
        {t.nav.photoAndFilm}
        <span aria-hidden="true" className="nav-menu-caret">
          ▾
        </span>
      </button>

      <div id={id} hidden={!open} className="nav-menu develop">
        <ul ref={listRef} className="m-0 list-none p-0">
          {items.map((i) => (
            <li key={i.href}>
              <Link
                href={h(i.href)}
                aria-current={pathname === i.href ? "page" : undefined}
                className={`nav-menu-item t-color hover:text-hi ${i.on ? "text-hi" : "text-mid"}`}
                onClick={() => close()}
              >
                <span>{i.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** the photo and video pages, in one order for the header menu and the phone menu */
function photoItems(t: ReturnType<typeof useDict>["common"], pathname: string) {
  return [
    { href: "/video-production", label: t.nav.videoProduction, on: pathname === "/video-production" },
    { href: "/film", label: t.nav.film, on: pathname === "/film" },
    { href: "/sets", label: t.nav.sets, on: pathname === "/sets" || pathname.startsWith("/sets/") },
    { href: "/gallery", label: t.nav.gallery, on: pathname === "/gallery" },
  ];
}

/** the services hub and the service pages listed on it */
const SERVICE_PAGES = ["/services", "/website-maintenance", "/celebration-photographer", "/wedding-photographer"];
const servicesOn = (pathname: string) => SERVICE_PAGES.includes(pathname);
