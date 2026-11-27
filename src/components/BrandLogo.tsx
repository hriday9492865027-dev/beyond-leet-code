import React from "react";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  showSubtitle?: boolean;
}

const ICON_SIZES = {
  sm: "h-7 w-7",
  md: "h-9 w-9",
  lg: "h-11 w-11",
};

export function BrandLogo({
  size = "md",
  showWordmark = true,
  showSubtitle = false,
}: BrandLogoProps) {
  return (
    <div className="group inline-flex items-center gap-3">
      <div
        className={`relative ${ICON_SIZES[size]} shrink-0 rounded-xl shadow-[0_0_16px_rgba(34,229,255,0.18)] ring-1 ring-white/10 transition-transform duration-200 group-hover:scale-105 group-hover:shadow-[0_0_22px_rgba(124,107,255,0.35)] overflow-hidden`}
      >
        <svg
          viewBox="330 80 870 860"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Beyond LeetCode logo"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="brand-gB" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#22e5ff" />
              <stop offset=".22" stopColor="#eaf0ff" />
              <stop offset="1" stopColor="#f3f3ff" />
            </linearGradient>
            <linearGradient id="brand-gS" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1fb8ff" />
              <stop offset=".5" stopColor="#4a8bff" />
              <stop offset="1" stopColor="#7c3aed" />
            </linearGradient>
            <linearGradient id="brand-gR" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#22e5ff" />
              <stop offset="1" stopColor="#4f46e5" />
            </linearGradient>
          </defs>
          <rect x="332" y="82" width="866" height="856" rx="190" fill="#0b0c1a" />
          <path d="M572 331H652L580 676L500 690C520 600 545 450 572 331Z" fill="url(#brand-gS)" />
          <path
            d="M542 243L572 331H795C830 331 848 355 846 378C844 402 828 428 795 428H686L636 508H820C870 508 900 545 900 590C900 640 870 672 820 672H740L488 770H820C920 770 992 690 992 600C992 545 960 490 900 466C922 448 938 418 938 378C938 300 890 243 800 243Z"
            fill="url(#brand-gB)"
          />
          <path
            d="M545 490C440 560 380 650 420 700C470 750 600 720 740 675"
            fill="none"
            stroke="url(#brand-gR)"
            strokeWidth="24"
            strokeLinecap="round"
          />
          <path
            d="M935 332C1050 318 1140 360 1130 430C1110 520 1040 570 992 602"
            fill="none"
            stroke="url(#brand-gR)"
            strokeWidth="24"
            strokeLinecap="round"
          />
          <path d="M712 548L666 580L710 614" fill="none" stroke="#f3f3ff" strokeWidth="16" strokeLinejoin="miter" />
          <path d="M778 534L732 648" fill="none" stroke="#f3f3ff" strokeWidth="16" />
          <path d="M796 546L842 580L790 614" fill="none" stroke="#f3f3ff" strokeWidth="16" strokeLinejoin="miter" />
          <path
            d="M1070 280Q1075 315 1105 325Q1075 335 1070 375Q1065 335 1035 325Q1065 315 1070 280Z"
            fill="#ffe08a"
          />
        </svg>
      </div>

      {showWordmark && (
        <div className="leading-tight">
          <span className="block text-base sm:text-lg font-bold tracking-tight bg-gradient-to-r from-[#22e5ff] via-[#8bb4ff] to-[#7c6bff] bg-clip-text text-transparent">
            Beyond LeetCode
          </span>
          {showSubtitle && (
            <span className="block text-[11px] tracking-widest text-[#8a93b8]">
              with Shinzo
            </span>
          )}
        </div>
      )}
    </div>
  );
}
