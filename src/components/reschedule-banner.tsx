"use client";

import * as React from "react";

/**
 * Temporary CAMM reschedule announcement.
 *
 * To hide in ~1 month: set `SHOW_RESCHEDULE_BANNER` to `false`.
 * To remove entirely: delete this file and its import/usage in `src/app/page.tsx`.
 */
export const SHOW_RESCHEDULE_BANNER = true;

export function RescheduleBanner() {
  if (!SHOW_RESCHEDULE_BANNER) return null;

  return (
    <div
      role="status"
      className="w-full max-w-[100vw] overflow-x-hidden border-b border-[rgba(251,191,36,0.38)] bg-[#1A1408]"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-3 sm:px-6 sm:py-3.5 lg:px-10">
        <p className="text-center text-[11px] font-extrabold tracking-[0.12em] text-amber-300 uppercase sm:text-xs sm:tracking-[0.16em]">
          🚨 IMPORTANT ANNOUNCEMENT 🚨
        </p>
        <p className="mx-auto mt-1.5 max-w-3xl text-center text-[13px] leading-relaxed break-words text-[#F3E6C8] sm:text-sm">
          The CAMM Conference has been rescheduled to{" "}
          <strong className="whitespace-nowrap font-bold text-[15px] sm:text-base">April 16–17</strong>,
          which are the new dates for the event. Please adjust your availability accordingly,
          and we look forward to seeing everyone in April!
        </p>
      </div>
    </div>
  );
}

/** In-flow spacer matching the fixed chrome so hero padding stays exact without JS. */
export function RescheduleBannerSpacer() {
  return (
    <div className="invisible pointer-events-none select-none" aria-hidden="true">
      <RescheduleBanner />
      <div className="h-[68px] sm:h-[76px]" />
    </div>
  );
}

export function useSiteHeaderOffset<T extends HTMLElement>() {
  const ref = React.useRef<T>(null);

  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const apply = () => {
      document.documentElement.style.setProperty(
        "--site-header-offset",
        `${el.offsetHeight}px`
      );
    };

    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(el);
    window.addEventListener("resize", apply);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", apply);
      document.documentElement.style.removeProperty("--site-header-offset");
    };
  }, []);

  return ref;
}
