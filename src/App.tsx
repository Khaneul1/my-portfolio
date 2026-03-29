import React, { useCallback, useEffect, useState } from "react";
import { AppSidebar } from "./components/AppSidebar";
import { AwardsSection } from "./components/AwardsSection";
import { ContactCTA } from "./components/ContactCTA";
import { MobileCategoryNav } from "./components/MobileCategoryNav";
import { IntroTaglineBar } from "./components/IntroTaglineBar";
import { ProfileSection } from "./components/ProfileSection";
import { ProjectCard } from "./components/ProjectCard";
import { SkillsSection } from "./components/SkillsSection";
import { ScrollReveal } from "./components/ScrollReveal";
import { ShowcaseBackButton } from "./components/ShowcaseBackButton";
import {
  awards,
  profile,
  projectShowcaseItems,
  projects,
  skillGroups,
} from "./data/portfolio";

const PAGE_GRADIENT =
  "bg-[linear-gradient(180deg,#FFFFFF_0%,#F8FAFF_18%,#EEF4FF_38%,#E0EEFF_52%,#F2F7FF_72%,#FFFFFF_100%)]";

function App() {
  const [activeId, setActiveId] = useState<string | null>(
    projects[0]?.id ?? null,
  );
  const [showShowcaseBack, setShowShowcaseBack] = useState(false);

  const scrollToId = useCallback((id: string) => {
    if (
      id === "profile" ||
      id === "skills" ||
      id === "awards" ||
      id === "contact"
    ) {
      setShowShowcaseBack(false);
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    const isProject = projects.some((p) => p.id === id);
    setActiveId(isProject ? id : null);
  }, []);

  const navigateFromShowcase = useCallback(
    (id: string) => {
      setShowShowcaseBack(true);
      scrollToId(id);
    },
    [scrollToId],
  );

  const scrollToProjectShowcase = useCallback(() => {
    document.getElementById("profile")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    setShowShowcaseBack(false);
    setActiveId(null);
  }, []);

  useEffect(() => {
    const elements = projects
      .map((p) => document.getElementById(p.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { threshold: [0.2, 0.35, 0.5, 0.65], rootMargin: "-12% 0px -45% 0px" },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen text-toss-gray">
      <AppSidebar
        projects={projects}
        activeId={activeId}
        onSelect={scrollToId}
      />

      <div className="md:pl-64">
        <MobileCategoryNav
          projects={projects}
          activeId={activeId}
          onSelect={scrollToId}
        />

        <div className={`relative min-h-screen ${PAGE_GRADIENT}`}>
          {profile.intro?.taglineOneLine && (
            <>
              <div className="h-24 shrink-0 md:h-11" aria-hidden />
              <IntroTaglineBar tagline={profile.intro.taglineOneLine} />
            </>
          )}

          {showShowcaseBack && (
            <ShowcaseBackButton onClick={scrollToProjectShowcase} />
          )}

          <main>
            <ProfileSection
              heroTitle={profile.heroTitle}
              name={profile.name}
              role={profile.role}
              phone={profile.phone}
              email={profile.email}
              github={profile.github}
              blog={profile.blog}
              photoUrl={profile.photoUrl}
              showcaseItems={projectShowcaseItems}
              onShowcaseNavigate={navigateFromShowcase}
            />

            <section
              id="projects-section"
              className="scroll-mt-24 px-4 py-8 sm:px-6 md:scroll-mt-8 lg:px-8"
            >
              <div className="mx-auto w-full max-w-3xl">
                <ScrollReveal>
                  <h2 className="mb-8 text-2xl font-bold text-toss sm:text-3xl">
                    Projects
                  </h2>
                </ScrollReveal>
                <div className="flex flex-col gap-10 sm:gap-12">
                  {projects.map((p, i) => (
                    <ScrollReveal key={p.id} delay={i * 0.07}>
                      <ProjectCard project={p} />
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            </section>

            <SkillsSection groups={skillGroups} />
            <AwardsSection items={awards} />
            <ContactCTA email={profile.email} />
          </main>

          <footer className="py-10 text-center text-sm text-toss-gray-muted">
            © {new Date().getFullYear()} {profile.name}. Frontend Developer
            Portfolio.
          </footer>
        </div>
      </div>
    </div>
  );
}

export default App;
