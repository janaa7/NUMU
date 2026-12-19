import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Button, Icon } from '../../components/ui/Controls'
import { ProgressBar } from '../../components/progress/Progress'
import { BackButton } from '../../components/navigation/Navigation'
import { LanguageSwitcher } from '../../components/navigation/LanguageSwitcher'
import { exampleResults } from './stitchPreview'

const palettes = {
  blue: [
    'bg-sage-soft text-light-primary',
    'text-light-primary',
    'bg-light-primary',
  ],
  gold: [
    'bg-mustard-soft text-light-tertiary',
    'text-light-tertiary',
    'bg-mustard-warm',
  ],
  brown: [
    'bg-terracotta-soft text-light-secondary',
    'text-light-secondary',
    'bg-light-secondary',
  ],
} as const
function AreaCard({ area }: { area: (typeof exampleResults.areas)[number] }) {
  const { t } = useTranslation('assessment')
  const [circle, text, fill] = palettes[area.tone]
  return (
    <article className="grid gap-gutter-sm rounded-lg border border-white/80 bg-white/65 p-gutter-md shadow-[0_8px_24px_rgba(0,53,84,0.05),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md">
      <div className="flex items-center gap-gutter-sm font-headline text-title-md">
        <span
          className={
            'grid size-8 shrink-0 place-items-center rounded-full ' + circle
          }
        >
          <Icon name={area.icon} size="var(--text-title-md)" />
        </span>
        <h3 className="flex-1">{t(area.id)}</h3>
        <bdi dir="ltr" className={'tabular-nums ' + text}>
          {area.percent}%
        </bdi>
      </div>
      <ProgressBar label={t(area.id)} value={area.percent} color={fill} />
      <p className="text-body-md text-light-on-surface-variant">
        {t(area.id + 'Text')}
      </p>
    </article>
  )
}
export function AssessmentResultsPage() {
  const { t } = useTranslation('assessment')
  const navigate = useNavigate()
  return (
    <main className="numu-container grid min-h-dvh max-w-md! content-start items-start gap-gutter-lg py-gutter-lg md:max-w-2xl! lg:max-w-5xl! lg:grid-cols-2 lg:grid-rows-[auto_auto_1fr]">
      <header className="flex items-center justify-between gap-2 lg:col-span-2">
        <BackButton onBack={() => navigate('/assessment/questions')} />
        <h1 className="text-center font-headline text-title-lg">
          {t('summary')}
        </h1>
        <LanguageSwitcher compact />
      </header>
      <section className="flex flex-col items-center gap-gutter-md rounded-xl border border-white/80 bg-white/65 p-gutter-lg text-center shadow-panel backdrop-blur-md">
        <p className="text-label-md text-light-secondary">{t('notice')}</p>
        <bdi
          dir="ltr"
          className="grid size-24 place-items-center rounded-full border-4 border-light-primary bg-sage-soft font-headline text-headline-lg text-light-primary tabular-nums"
        >
          {exampleResults.overall}%
        </bdi>
        <div className="grid gap-gutter-xs">
          <h2 className="font-headline text-headline-md">{t('headline')}</h2>
          <p className="text-body-md text-pretty text-light-on-surface-variant">
            {t('description')}
          </p>
        </div>
      </section>
      <section className="grid gap-gutter-md lg:row-span-2">
        <h2 className="font-headline text-title-lg">{t('areas')}</h2>
        {exampleResults.areas.map((area) => (
          <AreaCard key={area.id} area={area} />
        ))}
      </section>
      <section className="grid gap-gutter-md rounded-xl border border-white/80 bg-white/55 p-gutter-md shadow-panel backdrop-blur-md">
        <div className="flex items-center gap-gutter-sm">
          <span className="flex text-light-primary">
            <Icon name="potted_plant" />
          </span>
          <div className="grid gap-gutter-xs">
            <h2 className="font-headline text-title-md">{t('nextStep')}</h2>
            <p className="text-body-md text-light-on-surface-variant">
              {t('link')}
            </p>
          </div>
        </div>
        <Button onClick={() => navigate('/child/code')}>{t('code')}</Button>
      </section>
    </main>
  )
}
