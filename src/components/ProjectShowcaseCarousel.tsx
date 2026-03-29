import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { ProjectShowcaseItem } from "../data/portfolio";

/** 이상 움직이면 드래그로 간주 (미세 움직임은 탭으로 처리) */
const DRAG_THRESHOLD_PX = 12;

interface ProjectShowcaseCarouselProps {
  items: ProjectShowcaseItem[];
  /** 해당 프로젝트 섹션으로 스크롤 */
  onNavigate: (projectId: string) => void;
}

/**
 * 프로필 카드 하단 가로 스크롤 — 드래그로만 이동!
 */
export function ProjectShowcaseCarousel({
  items,
  onNavigate,
}: ProjectShowcaseCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  /** 드래그 직후 발생하는 click 한 번 무시하기 */
  const suppressClickRef = useRef(false);

  const dragRef = useRef({
    down: false,
    startX: 0,
    scroll: 0,
    moved: false,
  });

  const updateActiveFromScroll = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const children = el.querySelectorAll<HTMLElement>("[data-showcase-slide]");
    let best = 0;
    let bestDist = Infinity;
    children.forEach((c, i) => {
      const r = c.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const dist = Math.abs(cx - centerX);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    setActiveIndex(best);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return undefined;
    el.addEventListener("scroll", updateActiveFromScroll, { passive: true });
    updateActiveFromScroll();
    const ro = new ResizeObserver(updateActiveFromScroll);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", updateActiveFromScroll);
      ro.disconnect();
    };
  }, [updateActiveFromScroll]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return undefined;

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return;
      if (Math.abs(e.deltaX) > 0) {
        e.preventDefault();
        return;
      }
      if (e.shiftKey && Math.abs(e.deltaY) > 0) {
        e.preventDefault();
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    const el = scrollerRef.current;
    if (!el) return;
    setIsDragging(true);
    dragRef.current = {
      down: true,
      startX: e.clientX,
      scroll: el.scrollLeft,
      moved: false,
    };
    el.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d.down) return;
    const el = scrollerRef.current;
    if (!el) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > DRAG_THRESHOLD_PX) d.moved = true;
    el.scrollLeft = d.scroll - dx;
  };

  const endDrag = (e: React.PointerEvent) => {
    const d = dragRef.current;
    const el = scrollerRef.current;
    if (!d.down) return;

    const moved = d.moved;
    /** capture 중에는 target이 스크롤 루트로 잡힐 수 있어 좌표로 카드 식별 */
    let tapProjectId: string | null = null;
    if (!moved) {
      const top = document.elementFromPoint(e.clientX, e.clientY);
      const card = top?.closest("[data-showcase-card]");
      tapProjectId = card?.getAttribute("data-project-id") ?? null;
    }

    if (moved) {
      suppressClickRef.current = true;
    }

    dragRef.current = { down: false, startX: 0, scroll: 0, moved: false };
    setIsDragging(false);
    try {
      el?.releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }

    if (!moved && tapProjectId) {
      suppressClickRef.current = true;
      onNavigate(tapProjectId);
    }

    requestAnimationFrame(() => updateActiveFromScroll());
  };

  const handleCardClick = (projectId: string) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    onNavigate(projectId);
  };

  return (
    <div className="mt-10 w-full">
      <div
        ref={scrollerRef}
        className={`-mx-4 flex cursor-grab select-none gap-5 overflow-x-auto overscroll-x-contain overscroll-y-auto px-4 pb-2 pt-1 [scrollbar-width:none] active:cursor-grabbing sm:-mx-0 sm:gap-6 sm:px-0 [&::-webkit-scrollbar]:hidden ${
          isDragging
            ? "snap-none touch-pan-x"
            : "snap-x snap-mandatory touch-pan-x"
        }`}
        style={{
          scrollPaddingInline: "max(1rem, calc(50% - min(44vw, 11rem)))",
        }}
        role="region"
        aria-label="프로젝트 썸네일 가로 스크롤"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {items.map((item, i) => {
          const focused = i === activeIndex;
          return (
            <motion.div
              key={item.projectId}
              data-showcase-slide
              data-showcase-card
              data-project-id={item.projectId}
              className="w-[min(88vw,340px)] shrink-0 snap-center sm:w-[min(82vw,380px)]"
              animate={
                focused
                  ? { scale: 1.03, x: [0, 5, -5, 0], opacity: 1 }
                  : { scale: 0.94, x: 0, opacity: 0.88 }
              }
              transition={
                focused
                  ? {
                      scale: { type: "spring", stiffness: 420, damping: 30 },
                      x: { repeat: Infinity, duration: 5, ease: "easeInOut" },
                      opacity: { duration: 0.2 },
                    }
                  : {
                      scale: { duration: 0.25 },
                      opacity: { duration: 0.2 },
                    }
              }
            >
              <button
                type="button"
                onClick={() => handleCardClick(item.projectId)}
                className={`group w-full overflow-hidden rounded-2xl border border-gray-100/90 bg-white text-left transition-[box-shadow,transform] duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-toss/40 focus-visible:ring-offset-2 ${
                  focused
                    ? "shadow-[0_16px_40px_-12px_rgba(0,0,0,0.35),0_6px_20px_-6px_rgba(0,0,0,0.2)]"
                    : "shadow-md shadow-black/10 hover:shadow-lg hover:shadow-black/15"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-toss-surface/80">
                  <img
                    src={item.imageSrc}
                    alt=""
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                    draggable={false}
                  />
                </div>
                <p className="px-3 py-2.5 text-center text-sm font-semibold text-toss-gray">
                  {item.label}
                </p>
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
