import React from "react";
import {
  projectAnchor,
  type Project,
  type SolutionSentence,
} from "../data/portfolio";

interface ProjectCardProps {
  project: Project;
}

function SolutionSentenceInline({ sentence }: { sentence: SolutionSentence }) {
  if (typeof sentence === "string") {
    return <>{sentence}</>;
  }
  return (
    <>
      {sentence.parts.map((p, i) => (
        <span
          key={i}
          className={p.bold ? "portfolio-solution-emphasis" : undefined}
        >
          {p.text}
        </span>
      ))}
    </>
  );
}

export function ProjectCard({ project }: ProjectCardProps) {
  const showProblem = project.problem.trim().length > 0;
  const solutionLines = project.solutionSentences ?? [];
  const hasSolutionList = solutionLines.length > 0;
  const hasSolutionLegacy = (project.solution ?? "").trim().length > 0;
  const showSolution = hasSolutionList || hasSolutionLegacy;
  const hasTechWhy = (project.techWhyItems?.length ?? 0) > 0;
  const hasMainWork = (project.mainWork ?? "").trim().length > 0;
  const hasTroubleshooting = project.troubleshootingItems.length > 0;
  const hasDevLog = project.devLogItems.length > 0;
  const learnedList = project.learnedItems ?? [];
  const learnedParagraph = (project.learned ?? "").trim();
  const showLearned = learnedList.length > 0 || learnedParagraph.length > 0;

  const troubleId = projectAnchor(project.id, "troubleshooting");
  const devLogId = projectAnchor(project.id, "devlog");

  const scrollTo = (elementId: string) => {
    document
      .getElementById(elementId)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const subNavBtn =
    "rounded-lg border border-toss/25 bg-white px-3 py-1.5 text-sm font-medium text-toss shadow-sm transition hover:border-toss/40 hover:bg-toss-soft";

  const proseProblemClass =
    "mt-2 max-w-[min(100%,52ch)] whitespace-pre-line text-[0.9375rem] leading-[1.85] tracking-[-0.01em] text-toss-gray-muted sm:max-w-[56ch] sm:text-base";

  const solutionLineClass =
    "min-w-0 flex-1 whitespace-pre-line text-[0.9375rem] leading-[1.85] tracking-[-0.01em] text-toss-gray-muted sm:text-base";

  return (
    <article
      id={project.id}
      className="scroll-mt-24 w-full rounded-xl bg-white p-6 shadow-lg transition-shadow hover:shadow-2xl sm:p-8 md:scroll-mt-8"
    >
      <h2 className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-xl font-bold text-toss-gray sm:text-2xl">
        <span>{project.name}</span>
        {project.period && (
          <span className="text-base font-normal text-toss-gray-muted sm:text-lg">
            {project.period}
          </span>
        )}
      </h2>
      <p className="mt-2 text-toss-gray-muted">
        <span>{project.teamAndRole}</span>
        {" · "}
        <span className="font-semibold text-toss">{project.roleHighlight}</span>
      </p>

      {(showProblem || showSolution) && (
        <div className="mt-6 space-y-4 rounded-xl border border-gray-100/90 bg-gradient-to-br from-toss-surface/95 via-white/90 to-toss-soft/25 p-4 sm:p-5">
          {showProblem && (
            <div className="rounded-xl border border-gray-100/90 bg-white/95 px-4 py-4 shadow-sm sm:px-5 sm:py-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-toss">
                Problem · 배경
              </p>
              <p className={proseProblemClass}>{project.problem}</p>
            </div>
          )}
          {showSolution && (
            <div className="rounded-xl border border-gray-100/90 bg-white/95 px-4 py-4 shadow-sm sm:px-5 sm:py-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-toss">
                Solution · 지향점
              </p>
              {hasSolutionList ? (
                <div className="mt-2 space-y-2.5">
                  {solutionLines.map((sent, i) => (
                    <div
                      key={`${project.id}-sol-${i}`}
                      className="flex gap-2.5 sm:gap-3"
                    >
                      <span
                        className="mt-[0.4em] shrink-0 select-none text-xs text-toss-gray-muted/80 sm:text-sm"
                        aria-hidden
                      >
                        ·
                      </span>
                      <p className={solutionLineClass}>
                        <SolutionSentenceInline sentence={sent} />
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className={proseProblemClass}>{project.solution}</p>
              )}
            </div>
          )}
        </div>
      )}

      {(hasTechWhy || project.devEnvironment || hasMainWork) && (
        <div className="mt-6 space-y-4 rounded-lg border border-gray-100 bg-white p-4">
          {hasTechWhy && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-toss">
                기술 선택 이유
              </p>
              <ul className="mt-2 ml-5 list-disc space-y-2 text-sm text-toss-gray-muted sm:text-base">
                {project.techWhyItems!.map((item, i) => (
                  <li key={`${project.id}-why-${i}`}>
                    <span className="font-semibold text-toss-gray">
                      {item.tech}
                    </span>
                    <span>{" : "}</span>
                    <span>{item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {project.devEnvironment && (
            <p className="text-sm text-toss-gray-muted sm:text-base">
              <span className="font-semibold text-toss-gray">개발 환경</span>
              {" · "}
              {project.devEnvironment}
            </p>
          )}
          {hasMainWork && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-toss">
                주요 업무
              </p>
              <p className="mt-1 text-sm text-toss-gray-muted sm:text-base">
                {project.mainWork}
              </p>
            </div>
          )}
        </div>
      )}

      {(hasTroubleshooting || hasDevLog) && (
        <div className="mt-6 flex flex-wrap gap-2">
          {hasTroubleshooting && (
            <button
              type="button"
              className={subNavBtn}
              onClick={() => scrollTo(troubleId)}
            >
              트러블슈팅
            </button>
          )}
          {hasDevLog && (
            <button
              type="button"
              className={subNavBtn}
              onClick={() => scrollTo(devLogId)}
            >
              개발 로그
            </button>
          )}
        </div>
      )}

      {hasTroubleshooting && (
        <section id={troubleId} className="scroll-mt-24 md:scroll-mt-8">
          <div className="mt-6 border-l-4 border-toss bg-toss-soft p-4">
            <h3 className="text-base font-semibold text-toss-gray">
              트러블슈팅
            </h3>
            <ul className="mt-3 ml-5 list-disc space-y-2 text-sm text-toss-gray-muted sm:text-base">
              {project.troubleshootingItems.map((line, i) => (
                <li key={`${project.id}-ts-${i}`}>{line}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {hasDevLog && (
        <section id={devLogId} className="scroll-mt-24 md:scroll-mt-8">
          <div className="mt-8 border-l-4 border-toss-muted bg-toss-surface p-4">
            <h3 className="text-base font-semibold text-toss-gray">
              개발 로그
            </h3>
            <ul className="mt-3 ml-5 list-disc space-y-2 text-sm text-toss-gray-muted sm:text-base">
              {project.devLogItems.map((line, i) => (
                <li key={`${project.id}-dl-${i}`}>{line}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {showLearned && (
        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-toss">
            배운 점
          </p>
          {learnedList.length > 0 ? (
            <ul className="mt-2 ml-5 list-disc space-y-2 text-sm text-toss-gray-muted sm:text-base">
              {learnedList.map((line, i) => (
                <li key={`${project.id}-learned-${i}`}>{line}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 italic text-toss-gray-muted">
              {learnedParagraph}
            </p>
          )}
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-2">
        {project.links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded bg-toss px-3 py-1 text-sm font-medium text-white transition hover:bg-toss-deep"
          >
            {link.label}
          </a>
        ))}
      </div>
    </article>
  );
}
