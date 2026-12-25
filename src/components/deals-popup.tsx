"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export function DealsPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if user has closed the popup in this session (page load)
    const wasClosedThisSession = sessionStorage.getItem("dealsPopupClosedThisSession");
    
    // Show popup only if it hasn't been closed in this session
    if (!wasClosedThisSession) {
      // Let visitors read first: open after 10 seconds or half a page of scrolling.
      const stop = () => {
        clearTimeout(timer);
        window.removeEventListener("scroll", onScroll);
      };
      const open = () => {
        stop();
        setIsOpen(true);
      };
      const onScroll = () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollable > 0 && window.scrollY > scrollable / 2) open();
      };
      const timer = setTimeout(open, 10_000);
      window.addEventListener("scroll", onScroll, { passive: true });
      return stop;
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        sessionStorage.setItem("dealsPopupClosedThisSession", "true");
        window.dispatchEvent(new Event("hodophile:deals-popup-closed"));
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    // Mark popup as closed for this session only
    sessionStorage.setItem("dealsPopupClosedThisSession", "true");
    window.dispatchEvent(new Event("hodophile:deals-popup-closed"));
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[100] hidden bg-black/50 backdrop-blur-sm sm:block"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="fixed inset-x-0 bottom-0 z-[101] flex items-center justify-center p-3 sm:inset-0 sm:overflow-y-auto sm:p-4">
        <div
          role="dialog"
          aria-label="Hodophile special tour deals"
          className="relative my-2 flex max-h-[calc(100svh-1.5rem)] w-[min(92vw,32rem)] flex-col overflow-visible rounded-[15px] shadow-2xl animate-in fade-in zoom-in-95 duration-300 sm:my-8 sm:max-h-[calc(100vh-4rem)] sm:w-full sm:max-w-lg"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button - On Top of Image */}
          <button
            onClick={handleClose}
            className="absolute right-3 top-3 z-30 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/95 p-0 text-stone-900 shadow-lg transition-transform duration-200 hover:scale-110 hover:bg-white"
            aria-label="Close popup"
          >
            <svg
              className="h-5 w-5 sm:h-6 sm:w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          <div className="min-h-0 max-h-full overflow-x-hidden overflow-y-auto rounded-[15px]">
            <div className="bg-[#111] px-6 pb-4 pt-6 text-center text-white sm:px-8 sm:py-8">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#FCC000]">Plan with Hodophile</p>
              <h2 className="mt-2 text-lg font-semibold sm:mt-3 sm:text-3xl">Build a trip around your dates and budget.</h2>
              <p className="mx-auto mt-3 hidden max-w-md sm:block text-sm leading-6 text-white/70">
                Request a written itinerary and confirm availability, hotels, transport, and the final price before booking.
              </p>
            </div>

            {/* Call-to-action button overlay */}
            <div className="flex justify-center bg-[#111] px-4 pb-5 pt-1 sm:px-6 sm:pb-8">
              <Link
                href="/make-my-trip"
                onClick={handleClose}
                className="rounded-[15px] bg-[#FCC000] px-6 py-2.5 text-sm font-bold text-black transition-all duration-200 hover:scale-105 hover:bg-[#ffd700] hover:shadow-lg sm:px-8 sm:py-3 sm:text-base"
              >
                Book Your Tour Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
