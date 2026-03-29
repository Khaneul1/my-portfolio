import React from "react";
import type { ProjectShowcaseItem } from "../data/portfolio";
import { FadeInOnMount } from "./ScrollReveal";
import { ProjectShowcaseCarousel } from "./ProjectShowcaseCarousel";

interface ProfileSectionProps {
  heroTitle?: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  github: string;
  blog: string;
  photoUrl: string;
  showcaseItems?: ProjectShowcaseItem[];
  onShowcaseNavigate?: (projectId: string) => void;
}

const titleClass = "mb-8 text-2xl font-bold text-toss sm:text-3xl";

export function ProfileSection({
  heroTitle,
  name,
  role,
  phone,
  email,
  github,
  blog,
  photoUrl,
  showcaseItems,
  onShowcaseNavigate,
}: ProfileSectionProps) {
  const showHeroHeading = Boolean(heroTitle?.trim());
  const showShowcase =
    (showcaseItems?.length ?? 0) > 0 &&
    typeof onShowcaseNavigate === "function";

  return (
    <section
      id="profile"
      className="scroll-mt-24 px-4 pb-8 sm:px-6 md:scroll-mt-8 lg:px-8"
    >
      <div className="mx-auto w-full max-w-3xl border-b border-toss/10 pb-10">
        {showHeroHeading && (
          <FadeInOnMount className="pt-8 sm:pt-12" delay={0.05}>
            <h1 className={titleClass}>{heroTitle!.trim()}</h1>
          </FadeInOnMount>
        )}

        <FadeInOnMount
          className={showHeroHeading ? "" : "pt-8 sm:pt-12"}
          delay={showHeroHeading ? 0.18 : 0.08}
        >
          <div className="w-full rounded-xl border border-gray-100/90 bg-white p-6 shadow-lg transition-shadow hover:shadow-2xl sm:p-8">
            <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start sm:gap-10">
              <img
                src={photoUrl}
                alt={`${name} 프로필`}
                className="aspect-[3/4] w-32 shrink-0 rounded-[8px] object-cover shadow-sm ring-1 ring-toss/15 sm:w-36"
              />
              <div className="w-full min-w-0 flex-1 text-center sm:text-left">
                <h2 className="text-2xl font-bold text-toss-gray sm:text-3xl">
                  {name}
                </h2>
                <p className="mt-1 text-lg font-semibold text-toss">{role}</p>
                <ul className="mt-5 space-y-2 text-sm text-toss-gray-muted sm:text-base">
                  <li>
                    <span className="font-medium text-toss-gray">연락처</span>{" "}
                    <a
                      href={`tel:${phone.replace(/-/g, "")}`}
                      className="text-toss transition hover:text-toss-deep"
                    >
                      {phone}
                    </a>
                  </li>
                  <li>
                    <span className="font-medium text-toss-gray">이메일</span>{" "}
                    <a
                      href={`mailto:${email}`}
                      className="text-toss transition hover:text-toss-deep"
                    >
                      {email}
                    </a>
                  </li>
                  <li>
                    <span className="font-medium text-toss-gray">Github</span>{" "}
                    <a
                      href={github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-toss transition hover:text-toss-deep"
                    >
                      {github.replace(/^https?:\/\//, "")}
                    </a>
                  </li>
                  <li>
                    <span className="font-medium text-toss-gray">Blog</span>{" "}
                    <a
                      href={blog}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-toss transition hover:text-toss-deep"
                    >
                      {blog.replace(/^https?:\/\//, "")}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {showShowcase && (
            <div id="project-showcase" className="scroll-mt-24 md:scroll-mt-8">
              <ProjectShowcaseCarousel
                items={showcaseItems!}
                onNavigate={onShowcaseNavigate!}
              />
            </div>
          )}
        </FadeInOnMount>
      </div>
    </section>
  );
}
