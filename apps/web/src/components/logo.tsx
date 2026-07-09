import { cn } from "@/lib/utils";

export function Logo({ className, showText = true }: { className?: string; showText?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div className="relative grid h-9 w-9 place-items-center rounded-xl bg-brand-gradient shadow-glow">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-white">
          <path
            d="M12 2L3 7v10l9 5 9-5V7l-9-5z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
            opacity="0.4"
          />
          <path d="M8 10l-2 2 2 2M16 10l2 2-2 2M13 8l-2 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      {showText && (
        <span className="font-display text-lg font-bold tracking-tight text-white">
          Dev<span className="text-gradient-brand">Pilot</span>
        </span>
      )}
    </div>
  );
}
