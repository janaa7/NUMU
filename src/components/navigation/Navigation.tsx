import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Icon, IconButton } from '../ui/Controls'
import { NumuLogo } from '../branding/NumuLogo'

const destinations = {
  home: 'home',
  journey: 'map',
  assessment: 'potted_plant',
  profile: 'person',
} as const
export type Destination = keyof typeof destinations
export type NavigationProps = {
  active: Destination
  onNavigate: (key: Destination) => void
}
function Items({
  active,
  onNavigate,
  desktop = false,
}: NavigationProps & { desktop?: boolean }) {
  const { t } = useTranslation()
  return (
    <nav
      aria-label={t('nav')}
      className={desktop ? 'grid gap-2' : 'grid grid-cols-4 gap-gutter-xs'}
    >
      {(Object.keys(destinations) as Destination[]).map((key) => (
        <button
          key={key}
          type="button"
          aria-current={key === active ? 'page' : undefined}
          onClick={() => onNavigate(key)}
          className={
            'flex min-w-0 items-center rounded-md border border-transparent font-label text-light-on-surface-variant hover:text-light-on-surface aria-[current=page]:border-white/80 aria-[current=page]:bg-sage-soft/90 aria-[current=page]:text-light-primary aria-[current=page]:shadow-current ' +
            (desktop
              ? 'gap-3 p-4 text-start text-label-lg'
              : 'flex-col justify-center gap-gutter-xs py-gutter-xs text-label-sm')
          }
        >
          <Icon
            name={destinations[key]}
            filled={key === active}
            size="var(--text-title-lg)"
          />
          <span className="max-w-full">{t(key)}</span>
        </button>
      ))}
    </nav>
  )
}
export function Sidebar(props: NavigationProps) {
  return (
    <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col gap-section overflow-y-auto border-e border-white/85 bg-white/70 p-page-margin backdrop-blur-md lg:flex">
      <NumuLogo custom />
      <Items {...props} desktop />
    </aside>
  )
}
export function BottomNavigation(props: NavigationProps) {
  return (
    <div className="bottom-navigation fixed inset-x-0 bottom-0 z-20 border-t border-white/85 bg-white/70 px-gutter-md pt-gutter-sm pb-[calc(8px+env(safe-area-inset-bottom))] shadow-navigation backdrop-blur-md lg:hidden">
      <div className="mx-auto max-w-xl">
        <Items {...props} />
      </div>
    </div>
  )
}
export function BackButton({ onBack }: { onBack: () => void }) {
  const { t } = useTranslation()
  return (
    <IconButton icon="arrow_back" mirror label={t('back')} onClick={onBack} />
  )
}
export function AppHeader({
  title,
  onBack,
  action,
}: {
  title: ReactNode
  onBack?: () => void
  action?: ReactNode
}) {
  return (
    <header className="flex flex-wrap items-center gap-gutter-md">
      {onBack && <BackButton onBack={onBack} />}
      <h1 className="min-w-0 flex-1 font-headline text-headline-md">{title}</h1>
      {action}
    </header>
  )
}
