import React from "react";
import type { Project } from "../data/portfolio";

interface MobileCategoryNavProps {
  projects: Project[];
  activeId: string | null;
  onSelect: (id: string) => void;
}

export function MobileCategoryNav({
  projects,
  activeId,
  onSelect,
}: MobileCategoryNavProps) {
  const chip = (isActive: boolean) =>
    `shrink-0 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition focus:outline-none focus:ring-2 focus:ring-toss/30 ${
      isActive
        ? "bg-toss text-white"
        : "border border-white/60 bg-white/70 text-toss-gray backdrop-blur-sm hover:bg-white/90"
    }`;

  return (
    <nav
      className="sticky top-0 z-50 bg-white/50 py-3 pl-3 backdrop-blur-md md:hidden"
      aria-label="페이지 섹션"
    >
      <div className="flex gap-2 overflow-x-auto pb-1 pr-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <button
          type="button"
          onClick={() => onSelect("profile")}
          className={chip(false)}
        >
          프로필
        </button>
        {projects.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => onSelect(p.id)}
            className={chip(activeId === p.id)}
          >
            {p.name}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onSelect("skills")}
          className={chip(false)}
        >
          Skills
        </button>
        <button
          type="button"
          onClick={() => onSelect("awards")}
          className={chip(false)}
        >
          Awards
        </button>
        <button
          type="button"
          onClick={() => onSelect("contact")}
          className={chip(false)}
        >
          Contact
        </button>
      </div>
    </nav>
  );
}
