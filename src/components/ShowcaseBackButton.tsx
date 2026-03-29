import React from "react";

interface ShowcaseBackButtonProps {
  onClick: () => void;
}

export function ShowcaseBackButton({ onClick }: ShowcaseBackButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="fixed right-[max(0.75rem,env(safe-area-inset-right))] top-[calc(env(safe-area-inset-top)+3.25rem)] z-[60] flex max-w-[calc(100vw-1.5rem)] items-center gap-1.5 rounded-full border border-gray-200/90 bg-white/95 px-3 py-2 text-xs font-semibold text-toss-gray shadow-lg backdrop-blur-md transition hover:border-toss/30 hover:bg-white hover:shadow-xl sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm md:top-14 md:right-6"
      aria-label="프로젝트 쇼케이스 이미지로 돌아가기"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="currentColor"
        className="h-4 w-4 shrink-0 text-toss sm:h-5 sm:w-5"
        aria-hidden
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
        />
      </svg>
      <span className="truncate">돌아가기</span>
    </button>
  );
}
