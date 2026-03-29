import React, { useMemo } from 'react';
import type { AwardEntry } from '../data/portfolio';
import { ScrollReveal } from './ScrollReveal';

interface AwardsSectionProps {
  items: AwardEntry[];
}

function groupByYear(entries: AwardEntry[]): [string, AwardEntry[]][] {
  const map = new Map<string, AwardEntry[]>();
  for (const item of entries) {
    const y = item.year;
    const list = map.get(y) ?? [];
    list.push(item);
    map.set(y, list);
  }
  return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
}

export function AwardsSection({ items }: AwardsSectionProps) {
  const yearGroups = useMemo(() => groupByYear(items), [items]);

  return (
    <section
      className="scroll-mt-24 px-4 py-8 sm:px-6 md:scroll-mt-8 lg:px-8"
      id="awards"
    >
      <ScrollReveal className="mx-auto w-full max-w-3xl">
        <h2 className="mb-8 text-xl font-bold text-toss sm:text-2xl">
          Awards / Career Highlights
        </h2>

        <div className="space-y-10">
          {yearGroups.map(([year, entries]) => (
            <div key={year}>
              <h3 className="mb-4 text-lg font-bold tabular-nums text-toss-gray sm:text-xl">
                {year}
              </h3>

              <div className="relative">
                <div
                  className="absolute bottom-2 left-[7px] top-2 w-0.5 rounded-full bg-gradient-to-b from-toss/45 via-toss/30 to-toss/15"
                  aria-hidden
                />

                <ul className="relative m-0 list-none p-0">
                  {entries.map((item, index) => (
                    <li
                      key={`${year}-${index}-${item.detail.slice(0, 32)}`}
                      className="relative pb-6 pl-9 last:pb-0 sm:pl-10"
                    >
                      <span
                        className="absolute left-0 top-2 flex h-4 w-4 items-center justify-center sm:top-2.5"
                        aria-hidden
                      >
                        <span className="h-3 w-3 rounded-full bg-toss shadow-sm ring-4 ring-white/90" />
                      </span>

                      <div className="rounded-xl bg-white/70 px-3 py-2.5 backdrop-blur-sm sm:px-4 sm:py-3">
                        {item.dateNote ? (
                          <p className="text-xs font-medium text-toss/80">{item.dateNote}</p>
                        ) : null}
                        <p className="text-sm leading-relaxed text-toss-gray sm:text-base">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
