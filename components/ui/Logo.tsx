import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

/**
 * Wordmark + custom "connected nodes" mark (abstract, tech-forward).
 * `tone` controls the wordmark colour for light vs dark backgrounds.
 */
export function Logo({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-2.5", className)}
      aria-label={`${site.name}, home`}
    >
      <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 shadow-lg shadow-teal-500/25 transition-transform duration-200 group-hover:scale-105">
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 text-navy-950"
          fill="none"
          aria-hidden
        >
          <circle cx="6" cy="6" r="2.4" fill="currentColor" />
          <circle cx="18" cy="6" r="2.4" fill="currentColor" />
          <circle cx="12" cy="18" r="2.4" fill="currentColor" />
          <path
            d="M6 6 L18 6 M6 6 L12 18 M18 6 L12 18"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-lg font-bold tracking-tight",
            tone === "light" ? "text-white" : "text-navy-900"
          )}
        >
          Qubulashe
        </span>
        <span
          className={cn(
            "text-[0.65rem] font-medium uppercase tracking-[0.22em]",
            tone === "light" ? "text-teal-300" : "text-teal-600"
          )}
        >
          Tech Innovations
        </span>
      </span>
    </Link>
  );
}
