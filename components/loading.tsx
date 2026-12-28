"use client";

import { useEffect, useState } from "react";

export default function SiteLoader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setVisible(false);
      return;
    }

    let hideTimer: number | undefined;

    const finish = () => {
      setFading(true);
      hideTimer = window.setTimeout(() => {
        setVisible(false);
      }, 360);
    };

    const fallbackTimer = window.setTimeout(finish, 1100);

    if (document.readyState === "complete") {
      window.clearTimeout(fallbackTimer);
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }

    return () => {
      window.clearTimeout(fallbackTimer);
      if (hideTimer) window.clearTimeout(hideTimer);
      window.removeEventListener("load", finish);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Indus Dates"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#FBF9F5] transition-opacity duration-300 ease-out ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <style>{`
        @keyframes indus-load-bar {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(250%);
          }
        }
        .indus-load-bar {
          animation: indus-load-bar 1.15s ease-in-out infinite;
        }
      `}</style>

      <div className="flex flex-col items-center gap-6 px-6">
        <img
          src="/logo.png"
          alt="Indus Dates"
          className="h-28 w-auto max-w-[260px] sm:h-36 sm:max-w-[320px] object-contain"
        />

        <div className="h-[3px] w-48 sm:w-56 overflow-hidden rounded-full bg-[#EAE4D7]">
          <div className="indus-load-bar h-full w-2/5 rounded-full bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19]" />
        </div>
      </div>
    </div>
  );
}