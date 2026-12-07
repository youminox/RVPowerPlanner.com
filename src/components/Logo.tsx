export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#08131A" />
      <circle cx="32" cy="32" r="22" stroke="#0E7C7B" strokeWidth="2.5" strokeDasharray="4 4" />
      <path d="M35 14L20 35h11l-2 15 15-21H33l2-15Z" fill="#F59E0B" />
    </svg>
  );
}

export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight">
      <LogoMark className="h-9 w-9" />
      <span className={dark ? "text-white" : "text-rvink"}>
        RVPower<span className="text-rvsolar">Planner</span>
      </span>
    </span>
  );
}
