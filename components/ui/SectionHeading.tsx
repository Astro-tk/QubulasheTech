import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

/** Eyebrow + heading + optional intro, used to open most sections. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "dark",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  /** "dark" = dark text on light bg; "light" = light text on dark bg */
  tone?: "dark" | "light";
  className?: string;
}) {
  const isCenter = align === "center";
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        isCenter && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-teal-600">
          <span className="h-px w-6 bg-teal-500" aria-hidden />
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "mt-4 text-3xl font-bold sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]",
          tone === "light" ? "text-white" : "text-navy-900"
        )}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            "mt-5 text-lg leading-relaxed",
            tone === "light" ? "text-mist/80" : "text-slate-soft"
          )}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}
