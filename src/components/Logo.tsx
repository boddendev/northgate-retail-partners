type LogoProps = {
  variant?: "dark" | "light";
  className?: string;
};

export function LogoMark({
  variant = "dark",
  className = "h-9 w-9",
}: LogoProps) {
  const field = variant === "light" ? "#F8FAFC" : "#0F1E36";
  const gate = variant === "light" ? "#0F1E36" : "#F8FAFC";
  const accent = "#0F766E";

  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="9" fill={field} />
      <path
        d="M20 7.5 23.2 12H16.8L20 7.5Z"
        fill={accent}
      />
      <path
        d="M11.5 30.5V18.2C11.5 14.4 15.1 11.8 20 11.8C24.9 11.8 28.5 14.4 28.5 18.2V30.5"
        stroke={gate}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M11.5 18.4H28.5"
        stroke={accent}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M16.2 30.5V22.2C16.2 20.3 17.8 19.1 20 19.1C22.2 19.1 23.8 20.3 23.8 22.2V30.5"
        stroke={gate}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({
  variant = "dark",
  name = "Northgate Retail Partners",
}: {
  variant?: "dark" | "light";
  name?: string;
}) {
  const text = variant === "light" ? "text-white" : "text-navy";
  const sub = variant === "light" ? "text-slate-300" : "text-muted";

  return (
    <span className="flex items-center gap-3">
      <LogoMark variant={variant} />
      <span className="flex min-w-0 flex-col leading-none">
        <span className={`text-[0.92rem] font-semibold tracking-[-0.03em] sm:text-[0.98rem] ${text}`}>
          <span className="sm:hidden">Northgate</span>
          <span className="hidden sm:inline">Northgate Retail Partners</span>
        </span>
        <span className={`mt-1 text-[0.66rem] font-medium tracking-[0.08em] uppercase sm:hidden ${sub}`}>
          Retail Partners
        </span>
        <span className="sr-only">{name}</span>
      </span>
    </span>
  );
}
