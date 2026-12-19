import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ParentLayout } from '../dashboard/ParentLayout'
import { worlds, schoolDetails } from '../dashboard/stitchPreview'
import { Badge } from '../../components/ui/Controls'
import { BackButton } from '../../components/navigation/Navigation'
import { LanguageSwitcher } from '../../components/navigation/LanguageSwitcher'

const bars = [
  'bg-light-surface-container-highest',
  'bg-light-surface-container-highest',
  'bg-mustard-warm',
  'bg-light-primary-container',
  'bg-light-primary',
]
export function WorldDetailsPage() {
  const { worldId } = useParams()
  const navigate = useNavigate()
  const { t, i18n } = useTranslation('dashboard')
  const fmt = new Intl.NumberFormat(i18n.language === 'ar' ? 'ar-EG' : 'en')
  const world = worlds.find((w) => w.id === worldId)
  if (!world || !('score' in world)) return <Navigate replace to="/dashboard" />
  const details = world.id === 'school' ? schoolDetails : null
  return (
    <ParentLayout
      active="journey"
      header={
        <header className="flex items-center justify-between gap-2 pt-2">
          <BackButton onBack={() => navigate('/dashboard')} />
          <h1 className="font-headline text-title-lg">{t(world.id)}</h1>
          {details && <Badge>{t('now')}</Badge>}
          <LanguageSwitcher compact />
        </header>
      }
    >
      <div className="grid items-start gap-gutter-lg lg:grid-cols-2">
        <section className="overflow-hidden rounded-xl border border-white/80 bg-white/65 shadow-panel backdrop-blur-md">
          <img
            src={world.image}
            alt={t(world.id)}
            className="h-44 w-full object-cover md:h-64"
          />
          <div className="flex items-center justify-between gap-4 p-4">
            <div className="grid gap-1">
              <h2 className="font-headline text-headline-md">
                {t(world.id + 'Progress')}
              </h2>
              <p className="text-body-md text-light-on-surface-variant">
                {details
                  ? t('activities', {
                      n: fmt.format(details.completed),
                      total: fmt.format(details.total),
                    })
                  : t('unavailable')}
              </p>
              <p className="text-label-sm text-light-secondary">{t('demo')}</p>
            </div>
            <bdi
              dir="ltr"
              className="grid size-16 shrink-0 place-items-center rounded-full border-2 border-light-primary bg-sage-soft font-headline text-title-lg text-light-primary tabular-nums"
            >
              {world.score}%
            </bdi>
          </div>
        </section>
        {details && (
          <div className="grid gap-gutter-lg">
            <section className="grid gap-4 rounded-xl border border-white/80 bg-white/60 p-4 shadow-panel backdrop-blur-md">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-headline text-title-lg">{t('chart')}</h2>
                <span className="text-label-sm text-light-primary">
                  {t('latest', { n: fmt.format(details.sessions.length) })}
                </span>
              </div>
              <ol
                aria-label={t('chart')}
                className="grid h-36 grid-cols-5 items-end gap-2 pt-4"
              >
                {details.sessions.map((s, i) => (
                  <li
                    key={i}
                    className="flex h-full flex-col items-center justify-end gap-1 text-label-sm text-light-on-surface-variant tabular-nums last:text-light-primary"
                  >
                    <bdi dir="ltr">{s.score}%</bdi>
                    <div
                      className={'w-full rounded-t-md ' + bars[i]}
                      style={{ height: s.height + '%' }}
                    />
                    <span>{fmt.format(i + 1)}</span>
                  </li>
                ))}
              </ol>
            </section>
            <section className="grid gap-2">
              <h2 className="font-headline text-title-lg">{t('skills')}</h2>
              {details.skills.map((skill) => (
                <div
                  key={skill.id}
                  className="glass flex items-center justify-between gap-2 rounded-lg p-4 font-headline text-title-md"
                >
                  <span>{t(skill.id)}</span>
                  <bdi dir="ltr" className="text-light-primary">
                    {skill.score}%
                  </bdi>
                </div>
              ))}
            </section>
          </div>
        )}
      </div>
    </ParentLayout>
  )
}
