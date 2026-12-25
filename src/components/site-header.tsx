"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";

import { mainNavigation, tourMenu, tourMenuExtras, whatsappUrl } from "@/lib/site";

const mobileTopLinks = [
  { href: "/umrah-packages", label: "Umrah" },
  { href: "/honeymoon-packages", label: "Honeymoon" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileToursOpen, setMobileToursOpen] = useState(false);
  const [toursOpen, setToursOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const toursButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobileMenuButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const menu = mobileMenuRef.current;
    menu?.querySelector<HTMLElement>("a[href], button")?.focus();
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        requestAnimationFrame(() => mobileMenuButtonRef.current?.focus());
        return;
      }

      // Read the list on every press because opening Tours adds more links.
      const focusable = menu?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (event.key !== "Tab" || !focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!toursOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setToursOpen(false);
      toursButtonRef.current?.focus();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [toursOpen]);

  // Publish the header height so pages can size themselves to the space below it.
  useEffect(() => {
    const setHeaderHeight = () => {
      if (mobileOpen) return;
      const h = headerRef.current?.offsetHeight ?? 72;
      document.documentElement.style.setProperty("--site-header-height", `${h}px`);
    };

    setHeaderHeight();
    const observer = new ResizeObserver(setHeaderHeight);
    if (headerRef.current) observer.observe(headerRef.current);
    return () => observer.disconnect();
  }, [mobileOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const openTours = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setToursOpen(true);
  };
  const closeToursSoon = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setToursOpen(false), 160);
  };
  const closeTours = () => setToursOpen(false);
  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      ref={headerRef}
      className={`site-header fixed inset-x-0 top-0 z-50 border-b border-stone-200 bg-white transition-shadow duration-300 ${
        scrolled || mobileOpen ? "shadow-[0_6px_20px_rgba(25,22,16,0.08)]" : ""
      }`}
    >
      <div className="site-container-wide mx-auto flex items-center justify-between gap-6 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex shrink-0 items-center" aria-label="Hodophile Adventures home" onClick={closeMobile}>
          <Image src="/images/logo-header.webp" alt="Hodophile Adventures" width={694} height={132} loading="eager" className="h-9 w-auto object-contain sm:h-10" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {mainNavigation.map((item) =>
            item.href === "/tours" ? (
              <div
                key={item.href}
                className="flex items-center"
                onMouseEnter={openTours}
                onMouseLeave={closeToursSoon}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) closeTours();
                }}
              >
                <Link href={item.href} onClick={closeTours} className={`site-nav-link !pr-1 ${isActive(item.href) ? "is-active" : ""}`}>
                  {item.label}
                </Link>
                <button
                  ref={toursButtonRef}
                  type="button"
                  aria-expanded={toursOpen}
                  aria-controls="tours-menu"
                  aria-label="Show tours menu"
                  onClick={() => setToursOpen((open) => !open)}
                  className="inline-flex h-11 w-7 items-center justify-center text-stone-900"
                >
                  <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform ${toursOpen ? "rotate-180" : ""}`} />
                </button>

                <div
                  id="tours-menu"
                  className={`absolute left-1/2 top-full z-[80] w-[min(46rem,calc(100vw-2rem))] -translate-x-1/2 pt-2 ${toursOpen ? "block" : "hidden"}`}
                >
                  <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-[0_20px_50px_rgba(20,18,12,0.14)]">
                    <div className="grid grid-cols-2 gap-8">
                      {tourMenu.map((group) => (
                        <div key={group.href}>
                          <Link href={group.href} onClick={closeTours} className="block px-3 pb-2 text-base font-bold text-stone-950 hover:underline">
                            {group.label}
                          </Link>
                          <ul>
                            {group.items.map((tour) => (
                              <li key={tour.href}>
                                <Link href={tour.href} onClick={closeTours} className="block rounded-xl px-3 py-1.5 text-sm font-medium text-stone-700 transition hover:bg-[#fdf0c0] hover:text-stone-950">
                                  {tour.label.replace(/ (Tour )?Packages$/, "")}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-x-8 border-t border-stone-200 pt-4">
                      {tourMenuExtras.map((extra) => (
                        <Link key={extra.href} href={extra.href} onClick={closeTours} className="rounded-xl px-3 py-1.5 text-sm font-semibold text-stone-950 transition hover:bg-[#fdf0c0]">
                          {extra.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href} className={`site-nav-link ${isActive(item.href) ? "is-active" : ""}`}>
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <Link href="/make-my-trip" className="site-button-primary hidden shrink-0 lg:inline-flex">
          Custom Trip
        </Link>

        <button
          ref={mobileMenuButtonRef}
          type="button"
          onClick={() => {
            setMobileToursOpen(false);
            setMobileOpen((open) => !open);
          }}
          className="inline-flex h-11 w-11 items-center justify-center text-black lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X aria-hidden="true" className="h-7 w-7" /> : <Menu aria-hidden="true" className="h-7 w-7" />}
        </button>
      </div>

      {mobileOpen ? (
        <div
          ref={mobileMenuRef}
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="max-h-[calc(100svh-4.25rem)] overflow-y-auto border-t border-stone-200 bg-white px-4 pb-8 pt-4 lg:hidden"
        >
          <nav className="mx-auto max-w-xl" aria-label="Mobile navigation">
            <div className="grid grid-cols-2 gap-3">
              {mobileTopLinks.map((item) => (
                <Link key={item.href} href={item.href} onClick={closeMobile} className="flex min-h-12 items-center justify-center rounded-2xl bg-[#fdf0c0] px-3 text-base font-bold text-stone-950">
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="mt-3 divide-y divide-stone-200">
              {mainNavigation
                .filter((item) => item.href !== "/umrah-packages")
                .map((item) =>
                  item.href === "/tours" ? (
                    <div key={item.href}>
                      <button
                        type="button"
                        aria-expanded={mobileToursOpen}
                        aria-controls="mobile-tours"
                        onClick={() => setMobileToursOpen((open) => !open)}
                        className="flex min-h-12 w-full items-center justify-between text-base font-semibold text-stone-950"
                      >
                        Tours
                        <ChevronDown aria-hidden="true" className={`h-5 w-5 transition-transform ${mobileToursOpen ? "rotate-180" : ""}`} />
                      </button>
                      {mobileToursOpen ? (
                        <div id="mobile-tours" className="pb-4">
                          <Link href="/tours" onClick={closeMobile} className="block py-2 text-base font-semibold text-stone-950 underline decoration-[#fcc000] decoration-2 underline-offset-4">
                            All tours
                          </Link>
                          {tourMenu.map((group) => (
                            <div key={group.href} className="mt-3">
                              <Link href={group.href} onClick={closeMobile} className="block py-1 text-sm font-bold text-stone-950">
                                {group.label}
                              </Link>
                              <div className="grid grid-cols-2 gap-x-4">
                                {group.items.map((tour) => (
                                  <Link key={tour.href} href={tour.href} onClick={closeMobile} className="flex min-h-11 items-center text-sm text-stone-700">
                                    {tour.label.replace(/ (Tour )?Packages$/, "")}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ))}
                          <div className="mt-3 grid grid-cols-2 gap-x-4 border-t border-stone-200 pt-2">
                            {tourMenuExtras
                              .filter((extra) => extra.href !== "/honeymoon-packages")
                              .map((extra) => (
                                <Link key={extra.href} href={extra.href} onClick={closeMobile} className="flex min-h-11 items-center text-sm font-semibold text-stone-950">
                                  {extra.label}
                                </Link>
                              ))}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  ) : (
                    <Link key={item.href} href={item.href} onClick={closeMobile} className="flex min-h-12 items-center text-base font-semibold text-stone-950">
                      {item.label}
                    </Link>
                  ),
                )}
            </div>
          </nav>

          <div className="mx-auto mt-5 grid max-w-xl gap-3">
            <Link href="/make-my-trip" onClick={closeMobile} className="site-button-primary w-full">
              Custom Trip
            </Link>
            <a
              href={whatsappUrl("Hi Hodophile, I would like to speak with a travel expert.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobile}
              className="site-button-secondary w-full"
            >
              WhatsApp Hodophile
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
