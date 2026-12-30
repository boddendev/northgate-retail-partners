import { siteConfig } from "@/config/site";

type LogoProps = {
  variant?: "light" | "dark";
  size?: "sm" | "md";
  showSubtitle?: boolean;
};

export function Monogram({
  variant = "light",
  className = "h-9 w-9",
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const frameBg = variant === "dark" ? "#16231F" : "#111917";
  const outerStroke = variant === "dark" ? "#F5F2EB" : "#F5F2EB";
  const brass = variant === "dark" ? "#D49B54" : "#D49B54";
  const borderOpacity = variant === "dark" ? "0.55" : "0.4";

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="5" fill={frameBg} />
      <rect
        x="2.5"
        y="2.5"
        width="35"
        height="35"
        rx="3.5"
        stroke={brass}
        strokeOpacity={borderOpacity}
        strokeWidth="1"
      />
      {/* Architectural Outer Gateway Arch */}
      <path
        d="M11 31V18.5C11 13.5 15 9.5 20 9.5C25 9.5 29 13.5 29 18.5V31"
        stroke={outerStroke}
        strokeWidth="1.75"
        strokeLinecap="square"
      />
      {/* Inner Brass Portal Arch */}
      <path
        d="M15.5 31V20.5C15.5 17.7 17.5 15.5 20 15.5C22.5 15.5 24.5 17.7 24.5 20.5V31"
        stroke={brass}
        strokeWidth="1.45"
        strokeLinecap="square"
      />
      {/* Architectural Baseline */}
      <path
        d="M8.5 31H31.5"
        stroke={brass}
        strokeWidth="1.3"
        strokeLinecap="square"
      />
      {/* Keystone Accent */}
      <rect x="19" y="6.25" width="2" height="2" fill={brass} />
    </svg>
  );
}

export function Logo({
  variant = "light",
  size = "md",
  showSubtitle = true,
}: LogoProps) {
  const titleColor = variant === "dark" ? "text-[#F5F2EB]" : "text-[#121518]";
  const subColor = variant === "dark" ? "text-[#D49B54]" : "text-[#B87D3B]";
  const markSize = size === "sm" ? "h-8 w-8" : "h-9 w-9";

  return (
    <span className="inline-flex min-w-0 max-w-full items-center gap-2.5 select-none sm:gap-3">
      <Monogram variant={variant} className={`${markSize} shrink-0`} />
      <span className="flex flex-col leading-none">
        <span
          className={`whitespace-nowrap font-display text-[1.15rem] font-extrabold tracking-[-0.03em] ${titleColor}`}
        >
          {siteConfig.shortName}
        </span>
        {showSubtitle && (
          <span
            className={`mt-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] sm:tracking-[0.22em] ${subColor}`}
          >
            Retail Partners
          </span>
        )}
      </span>
    </span>
  );
}

export function BrandDivider({ dark = false }: { dark?: boolean }) {
  const line = dark ? "bg-[#F5F2EB]/12" : "bg-[#121518]/12";
  const accent = dark ? "#D49B54" : "#B87D3B";

  return (
    <div className="flex items-center gap-4" aria-hidden="true">
      <span className={`h-px flex-1 ${line}`} />
      <svg viewBox="0 0 24 14" fill="none" className="h-3.5 w-6 shrink-0">
        <path
          d="M5 13V7.5C5 4.2 8.1 1.5 12 1.5C15.9 1.5 19 4.2 19 7.5V13"
          stroke={accent}
          strokeWidth="1.25"
        />
        <path d="M1 13H23" stroke={accent} strokeOpacity="0.65" strokeWidth="1" />
      </svg>
      <span className={`h-px flex-1 ${line}`} />
    </div>
  );
}
