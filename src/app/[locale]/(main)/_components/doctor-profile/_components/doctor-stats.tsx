import { DoctorStats } from "../../../../../../../public/data/data.types";

function StatItem({ value, label }: { value: number; label: string }) {
  const formatted = value >= 1000 ? `${(value / 1000).toFixed(1)}K+` : `${value}+`;
  return (
    <div
      className="flex flex-col items-center justify-center p-5 rounded-2xl text-center transition-all duration-300 hover:-translate-y-1 bg-surface-raised/70 border border-brand-action/12 backdrop-blur-md shadow-sm hover:shadow-md"
    >
      <span
        className="text-4xl sm:text-5xl font-black bg-gradient-to-br from-brand-action to-interactive-primary bg-clip-text text-transparent tracking-tight"
      >
        {formatted}
      </span>
      <span className="mt-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-text-muted">
        {label}
      </span>
    </div>
  );
}

export default function DoctorStatsGrid({ stats, casesLabel, surgeriesLabel, branchesLabel, experienceLabel }: {
  stats: DoctorStats; casesLabel: string; surgeriesLabel: string; branchesLabel: string; experienceLabel: string;
}) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
      <StatItem value={stats.cases}     label={casesLabel} />
      <StatItem value={stats.surgeries} label={surgeriesLabel} />
      <StatItem value={stats.branches}  label={branchesLabel} />
      <StatItem value={stats.experience} label={experienceLabel} />
    </div>
  );
}