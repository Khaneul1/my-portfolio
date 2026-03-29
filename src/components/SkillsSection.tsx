import React from 'react';
import type { SkillGroup } from '../data/portfolio';
import { ScrollReveal } from './ScrollReveal';

interface SkillsSectionProps {
  groups: SkillGroup[];
}

const chipClass =
  'rounded-md bg-white px-3 py-1.5 text-sm text-toss-gray shadow-sm ring-1 ring-toss/10';

export function SkillsSection({ groups }: SkillsSectionProps) {
  return (
    <section
      className="scroll-mt-24 px-4 py-8 sm:px-6 md:scroll-mt-8 lg:px-8"
      id="skills"
    >
      <ScrollReveal className="mx-auto w-full max-w-3xl">
        <h2 className="mb-6 text-xl font-bold text-toss sm:text-2xl">
          Skills / Tech Stack
        </h2>
        <div className="space-y-8 rounded-lg bg-white/50 p-4 text-sm text-toss-gray backdrop-blur-sm sm:p-6">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-toss">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={`${group.title}-${item}`} className={chipClass}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
