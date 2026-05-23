import { DoctorStats } from "../../../../../../../public/data/data.types";

function StatItem({ value, label }: { value: number; label: string }) {
  const formatted = value >= 1000 ? `${(value / 1000).toFixed(1)}K+` : `${value}+`;
  return (
    <div
      className="flex flex-col items-center justify-center p-4 rounded-2xl text-center transition-all duration-200 hover:-translate-y-0.5 bg-surface-raised/70 border border-brand-action/12 backdrop-blur-md"
    >
      <span
        className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-br from-brand-action to-interactive-primary bg-clip-text text-transparent"
      >
        {formatted}
      </span>
      <span className="mt-1 text-xs sm:text-sm font-medium uppercase tracking-wide text-text-muted">
        {label}
      </span>
    </div>
  );
}

export default function DoctorStatsGrid({ stats, casesLabel, surgeriesLabel, branchesLabel }: {
  stats: DoctorStats; casesLabel: string; surgeriesLabel: string; branchesLabel: string;
}) {
  return (
    <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full">
      <StatItem value={stats.cases}     label={casesLabel} />
      <StatItem value={stats.surgeries} label={surgeriesLabel} />
      <StatItem value={stats.branches}  label={branchesLabel} />
    </div>
  );
}