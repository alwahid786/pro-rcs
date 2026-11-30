import { readinessReport, type ReadinessStatus } from "./data";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<ReadinessStatus, { label: string; className: string }> = {
  ready: { label: "✓ Ready", className: "bg-ink text-white" },
  "needs-work": { label: "Needs work", className: "border border-primary/40 bg-primary/15 text-[#8a5a00]" },
  missing: { label: "Missing", className: "border border-border text-text-secondary" },
};

// score ring geometry
const RADIUS = 22;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const ReadinessCard = () => {
  const { eyebrow, title, subtitle, score, rows, footer } = readinessReport;

  return (
    <article className="w-full max-w-md rounded-2xl bg-white p-5 xl:max-w-xl xl:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:p-6">
      <header className="flex items-start justify-between gap-4 pb-4">
        <div className="min-w-0">
          <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-text-secondary">{eyebrow}</p>
          <h2 className="mt-1 font-display text-lg font-extrabold tracking-[-0.02em] text-ink">{title}</h2>
          <p className="mt-0.5 font-sans text-xs text-text-secondary">{subtitle}</p>
        </div>

        <div className="relative size-14 shrink-0" role="img" aria-label={`Readiness score ${score} out of 100`}>
          <svg viewBox="0 0 56 56" className="size-full -rotate-90">
            <circle cx="28" cy="28" r={RADIUS} fill="none" stroke="var(--cream)" strokeWidth="5" />
            <circle
              cx="28"
              cy="28"
              r={RADIUS}
              fill="none"
              stroke="var(--primary)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={CIRCUMFERENCE * (1 - score / 100)}
            />
          </svg>
          <span className="absolute inset-0 flex flex-col items-center justify-center leading-none">
            <span className="font-display text-lg font-extrabold text-ink">{score}</span>
            <span className="font-sans text-[8px] text-text-secondary">/ 100</span>
          </span>
        </div>
      </header>

      <ul className="divide-y divide-border border-y border-border">
        {rows.map((row) => {
          const status = STATUS_STYLES[row.status];
          return (
            <li key={row.label} className="flex items-center justify-between gap-3 py-3">
              <span className="min-w-0 truncate font-sans text-[13px] text-ink">{row.label}</span>
              <span className={cn("shrink-0 rounded-full px-2 py-0.5 font-sans text-[10px] font-semibold", status.className)}>{status.label}</span>
            </li>
          );
        })}
      </ul>

      <footer className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-ink px-4 py-3">
        <span className="font-sans text-[13px] font-semibold text-white">{footer.text}</span>
        <span className="shrink-0 font-sans text-xs font-semibold text-primary">{footer.meta}</span>
      </footer>
    </article>
  );
};

export default ReadinessCard;
