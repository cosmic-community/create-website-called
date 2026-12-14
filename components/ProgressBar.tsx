interface ProgressBarProps {
  raised: number
  goal: number
  barClass?: string
}

export default function ProgressBar({
  raised,
  goal,
  barClass = 'bg-brand-green',
}: ProgressBarProps) {
  const percent = goal > 0 ? Math.min(100, Math.round((raised / goal) * 100)) : 0

  return (
    <div
      className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-100"
      role="progressbar"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Fundraising progress"
    >
      <div className={`h-full rounded-full ${barClass}`} style={{ width: `${percent}%` }} />
    </div>
  )
}