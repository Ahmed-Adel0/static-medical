import { DoctorStats } from "../../../../../../../public/data/data.types";

function StatItem({ value, label }: { value: number; label: string }) {
  const formatted = value >= 1000 ? `${(value / 1000).toFixed(1)}K+` : `${value}+`;
  return (
    <div
      className="flex flex-col items-center justify-center p-4 rounded-2xl text-center transition-all duration-200 hover:-translate-y-0.5"
      style={{
        background: 'color-mix(in srgb, var(--color-surface-raised) 70%, transparent)',
        border: '1px solid color-mix(in srgb, var(--color-brand-action) 12%, transparent)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
      }}
    >
      <span
        className="text-3xl sm:text-4xl font-extrabold"
        style={{
          background: `linear-gradient(135deg, var(--color-brand-action), var(--color-interactive-primary))`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        {formatted}
      </span>
      <span className="mt-1 text-xs sm:text-sm font-medium uppercase tracking-wide" style={{ color: 'var(--color-text-muted)' }}>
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