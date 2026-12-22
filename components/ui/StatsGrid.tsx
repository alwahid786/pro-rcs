import Heading from "@/components/ui/Heading";
import { CountUp, Stagger } from "@/components/ui/motion";
import { cn } from "@/lib/utils";

export type Stat = { value: string; label: string };

/** Big counting numbers with a label under each; every second number in saffron. */
const StatsGrid = ({ stats, className }: { stats: Stat[]; className?: string }) => (
  <Stagger as="dl" className={cn("grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4", className)}>
    {stats.map((stat, index) => (
      <div key={stat.label} className="flex flex-col gap-2">
        <dt className="sr-only">{stat.label}</dt>
        <dd>
          <Heading as="p" size="stat" className={cn("sm:text-[3.5rem]", index % 2 === 1 && "text-primary")}>
            <CountUp value={stat.value} />
          </Heading>
        </dd>
        <dd className="max-w-[11.875rem] font-sans text-sm leading-snug text-text-secondary sm:text-[15px]">{stat.label}</dd>
      </div>
    ))}
  </Stagger>
);

export default StatsGrid;
