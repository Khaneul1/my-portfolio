import React from "react";
import type { Project } from "../data/portfolio";

interface AppSidebarProps {
  projects: Project[];
  activeId: string | null;
  onSelect: (id: string) => void;
}

export function AppSidebar({ projects, activeId, onSelect }: AppSidebarProps) {
  const btnBase =
    "w-full rounded-lg px-3 py-2.5 text-left text-sm transition focus:outline-none focus:ring-2 focus:ring-toss/30 focus:ring-offset-2";

  return (
    <aside className="fixed bottom-0 left-0 top-0 z-40 hidden w-64 flex-col border-r border-gray-200/80 bg-white shadow-sm md:flex">
      <div className="flex h-full flex-col">
        <div className="border-b border-gray-200 px-5 py-5">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-left text-lg font-bold leading-snug text-toss transition hover:text-toss-deep"
          >
            <span className="block">Toss</span>
            <span className="block text-[15px] font-semibold tracking-tight text-toss-gray sm:text-base">
              Portfolio
            </span>
          </button>
          <p className="mt-2 text-xs text-toss-gray-muted">
            Frontend Developer
          </p>
        </div>

        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
          <button
            type="button"
            onClick={() => onSelect("profile")}
            className={`${btnBase} font-bold text-toss-gray hover:bg-toss-soft/60`}
          >
            Profile
          </button>

          <div className="mt-5 px-1">
            <h2 className="text-sm font-bold tracking-tight text-toss-gray">
              Project
            </h2>
            <ul className="mt-3 space-y-1">
              {projects.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => onSelect(p.id)}
                    className={`${btnBase} ${
                      activeId === p.id
                        ? "bg-toss font-semibold text-white shadow-sm hover:bg-toss-deep"
                        : "text-toss-gray hover:bg-toss-soft/60"
                    }`}
                  >
                    {p.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-auto flex flex-col gap-1 border-t border-gray-200 px-1 pt-4">
            <button
              type="button"
              onClick={() => onSelect("skills")}
              className="rounded-lg px-3 py-2 text-left text-sm text-toss-gray-muted transition hover:bg-toss-soft/60 hover:text-toss-gray"
            >
              Skills
            </button>
            <button
              type="button"
              onClick={() => onSelect("awards")}
              className="rounded-lg px-3 py-2 text-left text-sm text-toss-gray-muted transition hover:bg-toss-soft/60 hover:text-toss-gray"
            >
              Awards
            </button>
            <button
              type="button"
              onClick={() => onSelect("contact")}
              className="rounded-lg px-3 py-2 text-left text-sm text-toss-gray-muted transition hover:bg-toss-soft/60 hover:text-toss-gray"
            >
              Contact
            </button>
          </div>
        </nav>
      </div>
    </aside>
  );
}
