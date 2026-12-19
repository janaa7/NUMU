import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ParentLayout } from './ParentLayout'
import { child, weekly, worlds, sessions, sampleCode } from './stitchPreview'
import { Badge, Icon } from '../../components/ui/Controls'
import { NumuLogo } from '../../components/branding/NumuLogo'
import { LanguageSwitcher } from '../../components/navigation/LanguageSwitcher'
import avatar from '../../assets/onboarding/girl.jpg'

function WorldCard({
  world,
  number,
}: {
  world: (typeof worlds)[number]
  number: string
}) {
  const { t } = useTranslation('dashboard')
  const active = world.status === 'playing'
  const locked = !('score' in world)
  const body = (
    <>
      {'image' in world ? (
        <img
          src={world.image}
          alt=""
          className={
            'size-12 shrink-0 rounded-md border object-cover ' +
            (active ? 'border-light-secondary' : 'border-white/80')
          }
        />
      ) : (
        <span className="grid size-12 shrink-0 place-items-center rounded-md border border-white/80 bg-white/60 text-light-on-surface-variant">
          <Icon name={world.icon} />
        </span>
      )}
      <div className="flex-1 space-y-1">
        <div className="flex flex-wrap items-center gap-1">
          <h3 className="font-headline text-title-md">
            {number}. {t(world.id)}
          </h3>
          {world.status === 'done' && (
            <span className="flex text-light-primary">
              <Icon name="check_circle" filled size="1rem" />
            </span>
          )}
          {active && (
            <span className="rounded-full bg-terracotta-soft px-2 py-0.5 text-label-sm text-light-secondary">
              {t('current')}
            </span>
          )}
        </div>
        <p
          className={
            'text-label-sm ' +
            (locked
              ? 'text-light-on-surface-variant'
              : active
                ? 'text-light-secondary'
                : 'text-light-primary')
          }
        >
          {t(world.status, {
            score: 'score' in world ? world.score + '%' : '',
          })}
        </p>
      </div>
      <span className="flex text-light-on-surface-variant">
        <Icon name={locked ? 'lock' : 'chevron_right'} mirror={!locked} />
      </span>
    </>
  )
  const base =
    'flex items-center gap-gutter-md rounded-lg p-gutter-md backdrop-blur-md '
  if (locked)
    return (
      <div className={base + 'border border-white/75 bg-white/45 shadow-field'}>
        {body}
      </div>
    )
  return (
    <Link
      to={'/worlds/' + world.id}
      className={
        base +
        (active
          ? 'border-2 border-light-secondary bg-white/75 shadow-[0_8px_20px_rgba(0,53,84,0.07),inset_0_1px_0_rgba(255,255,255,0.95)] hover:bg-terracotta-soft/80'
          : 'border border-white/85 bg-white/70 shadow-glass hover:bg-white/85')
      }
    >
      {body}
    </Link>
  )
}

export function DashboardPage() {
  const { t, i18n } = useTranslation('dashboard')
  const fmt = new Intl.NumberFormat(i18n.language === 'ar' ? 'ar-EG' : 'en')
  const stats = [
    ['tasks', t('taskValue', { n: weekly.tasks }), 'text-light-primary'],
    ['time', t('minutes', { n: weekly.time }), 'text-light-on-surface'],
    ['accuracy', weekly.accuracy + '%', 'text-light-secondary'],
    ['hints', t('hintValue', { n: weekly.hints }), 'text-light-tertiary'],
  ] as const
  return (
    <ParentLayout
      active="home"
      header={
        <header className="grid gap-gutter-md pt-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="lg:hidden">
              <NumuLogo custom />
            </div>
            <LanguageSwitcher compact />
            <Link
              to="/child/code"
              state={{ dashboard: true }}
              className="glass inline-flex items-center gap-1 rounded-full px-4 py-1 text-label-sm text-light-primary hover:bg-white/80"
            >
              <Icon name="qr_code_2" size="1rem" />
              <bdi dir="ltr">{sampleCode}</bdi>
            </Link>
          </div>
          <article className="flex items-center gap-gutter-md rounded-xl border border-white/80 bg-white/65 p-4 shadow-panel backdrop-blur-md">
            <img
              src={avatar}
              alt=""
              className="size-16 shrink-0 rounded-full border-2 border-light-primary object-cover"
            />
            <div className="flex-1 space-y-1">
              <h1 className="font-headline text-headline-md">{t('name')}</h1>
              <p className="text-body-md text-light-on-surface-variant">
                {t('age', { age: fmt.format(child.age) })}
              </p>
            </div>
            <div className="grid justify-items-center gap-1 text-center">
              <Badge variant="sage">{t(child.world)}</Badge>
              <span className="text-label-sm text-light-secondary">
                {t('demo')}
              </span>
            </div>
          </article>
        </header>
      }
    >
      <section className="grid gap-2">
        <h2 className="font-headline text-title-lg">{t('weekly')}</h2>
        <div className="grid grid-cols-2 gap-gutter-md md:grid-cols-4">
          {stats.map(([key, value, color]) => (
            <div
              key={key}
              className="grid gap-1 rounded-lg border border-white/80 bg-white/60 p-4 shadow-glass backdrop-blur-md"
            >
              <span className="text-label-md text-light-on-surface-variant">
                {t(key)}
              </span>
              <span
                className={
                  'font-headline text-headline-md tabular-nums ' + color
                }
              >
                {value}
              </span>
            </div>
          ))}
        </div>
      </section>
      <div className="grid items-start gap-gutter-lg lg:grid-cols-[1.3fr_1fr]">
        <section className="grid gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-headline text-title-lg">{t('map')}</h2>
            <span className="text-label-md text-light-primary">
              {t('count', {
                n: fmt.format(child.position),
                total: fmt.format(worlds.length),
              })}
            </span>
          </div>
          <div className="grid gap-4 rounded-xl border border-white/80 bg-white/45 p-4 shadow-panel backdrop-blur-md">
            {worlds.map((world, i) => (
              <WorldCard
                key={world.id}
                world={world}
                number={fmt.format(i + 1)}
              />
            ))}
          </div>
        </section>
        <section className="grid gap-2">
          <h2 className="font-headline text-title-lg">{t('recent')}</h2>
          {sessions.map((s) => (
            <div
              key={s.day}
              className="glass flex items-center justify-between rounded-lg p-4"
            >
              <div className="grid gap-1">
                <span className="font-headline text-title-md">
                  {t(s.world)}
                </span>
                <span className="text-label-sm text-light-on-surface-variant">
                  {t('date', {
                    day: fmt.format(s.day),
                    minutes: fmt.format(s.minutes),
                  })}
                </span>
              </div>
              <bdi
                dir="ltr"
                className="font-headline text-title-md text-light-primary"
              >
                {s.score}%
              </bdi>
            </div>
          ))}
        </section>
      </div>
    </ParentLayout>
  )
}
