import { useTranslation } from 'react-i18next'
type Progress = { label: string; value: number }
function bounds(value: number) {
  return Math.max(0, Math.min(100, value))
}
export function ProgressBar({
  label,
  value,
  color = 'bg-light-primary',
}: Progress & { color?: string }) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={bounds(value)}
      className="h-3 overflow-hidden rounded-full bg-light-surface-container"
    >
      <div
        className={'h-full rounded-full ' + color}
        style={{ width: bounds(value) + '%' }}
      />
    </div>
  )
}
export function ProgressRing({ label, value }: Progress) {
  const { i18n } = useTranslation()
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={bounds(value)}
      className="relative grid aspect-square w-24 max-w-full place-items-center rounded-full bg-sage-soft font-headline text-headline-lg text-light-primary tabular-nums"
    >
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 fill-none rtl:-scale-x-100"
        aria-hidden="true"
      >
        <circle
          cx="50"
          cy="50"
          r="48"
          strokeWidth="4"
          className="stroke-light-surface-container"
        />
        <circle
          cx="50"
          cy="50"
          r="48"
          strokeWidth="4"
          className="stroke-light-primary"
          pathLength="100"
          transform="rotate(-90 50 50)"
          strokeDasharray={bounds(value) + ' 100'}
          strokeLinecap="round"
        />
      </svg>
      {(bounds(value) / 100).toLocaleString(i18n.language, {
        style: 'percent',
      })}
    </div>
  )
}
export function StepIndicator({
  step,
  total,
}: {
  step: number
  total: number
}) {
  const { t, i18n } = useTranslation()
  const label = t('steps', {
    step: step.toLocaleString(i18n.language),
    total: total.toLocaleString(i18n.language),
  })
  return (
    <div className="grid gap-2 text-label-md">
      {label}
      <ProgressBar label={label} value={total > 0 ? (step / total) * 100 : 0} />
    </div>
  )
}
