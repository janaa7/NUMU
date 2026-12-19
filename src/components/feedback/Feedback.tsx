import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Icon, IconButton } from '../ui/Controls'
export function LoadingState() {
  const { t } = useTranslation()
  return (
    <div role="status" className="flex items-center gap-2">
      <span className="flex motion-safe:animate-spin">
        <Icon name="progress_activity" />
      </span>
      {t('loading')}
    </div>
  )
}
export function EmptyState({ children }: { children: ReactNode }) {
  return (
    <div className="py-gutter-md text-center text-light-on-surface-variant">
      {children}
    </div>
  )
}
export function ErrorState({ children }: { children: ReactNode }) {
  return (
    <div
      role="alert"
      className="rounded-md bg-light-error-container p-3 text-light-on-error-container"
    >
      {children}
    </div>
  )
}
export function Toast({
  children,
  onDismiss,
}: {
  children: ReactNode
  onDismiss?: () => void
}) {
  const { t } = useTranslation()
  return (
    <div className="flex items-center justify-between rounded-lg bg-light-inverse-surface ps-4 pe-2 py-2 text-light-inverse-on-surface">
      <span role="status">{children}</span>
      {onDismiss && (
        <IconButton plain icon="close" label={t('close')} onClick={onDismiss} />
      )}
    </div>
  )
}
