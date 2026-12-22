import { readinessReport, type ReadinessStatus } from "./data";
import { cn } from "@/lib/utils";
import { ScoreRing, Stagger } from "@/components/ui/motion";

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
    <article className="w-full max-w-lg rounded-[20px] bg-white p-5 shadow-[0_30px_80px_rgba(0,0,0,0.6)] sm:p-7 lg:short:p-6">
      <header className="flex items-start justify-between gap-4 pb-5">
        <div className="min-w-0">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.1em] text-text-secondary">{eyebrow}</p>
          <h2 className="mt-1 font-display text-xl font-extrabold tracking-[-0.03em] text-ink sm:text-[1.375rem]">{title}</h2>
          <p className="mt-0.5 font-sans text-[13px] text-text-secondary">{subtitle}</p>
        </div>

        <div className="relative size-18 shrink-0 sm:size-[5.625rem]" role="img" aria-label={`Readiness score ${score} out of 100`}>
          <ScoreRing score={score} radius={RADIUS} circumference={CIRCUMFERENCE} />
        </div>
      </header>

      <Stagger as="ul" className="divide-y divide-border border-y border-border" delay={0.7} step={0.07} y={8}>
        {rows.map((row) => {
          const status = STATUS_STYLES[row.status];
          return (
            <li key={row.label} className="flex min-h-13 items-center justify-between gap-3 py-2 lg:short:min-h-11">
              <span className="min-w-0 truncate font-sans text-sm font-medium text-ink sm:text-[15px]">{row.label}</span>
              <span className={cn("shrink-0 rounded-full px-2.5 py-1.5 font-sans text-xs leading-none font-semibold sm:text-[13px]", status.className)}>{status.label}</span>
            </li>
          );
        })}
      </Stagger>

      <footer className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl bg-ink px-4.5 py-3.5 lg:short:mt-3">
        <span className="font-sans text-sm font-semibold text-white sm:text-[14.5px]">{footer.text}</span>
        <span className="shrink-0 font-sans text-sm font-semibold text-primary sm:text-[14.5px]">{footer.meta}</span>
      </footer>
    </article>
  );
};

export default ReadinessCard;
