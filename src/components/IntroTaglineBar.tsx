import React, { useEffect, useState } from "react";

interface IntroTaglineBarProps {
  tagline: string;
}

export function IntroTaglineBar({ tagline }: IntroTaglineBarProps) {
  const [concealed, setConcealed] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 32) {
        setConcealed(false);
      } else if (y > lastY) {
        setConcealed(true);
      } else {
        setConcealed(false);
      }
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed left-0 right-0 z-40 border-b border-toss/10 bg-white/90 shadow-sm backdrop-blur-md transition-[transform,opacity] duration-300 ease-out md:left-64 ${
        concealed
          ? "pointer-events-none -translate-y-full opacity-0"
          : "translate-y-0 opacity-100"
      } top-14 md:top-0`}
      role="status"
      aria-live="polite"
    >
      <p className="mx-auto max-w-3xl px-4 py-2.5 text-center text-xs font-medium leading-snug text-toss-gray sm:px-6 sm:text-left sm:text-sm lg:px-8">
        {tagline}
      </p>
    </div>
  );
}
