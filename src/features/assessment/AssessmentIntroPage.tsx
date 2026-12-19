import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { OnboardingLayout } from '../../layouts/OnboardingLayout'
import { Button } from '../../components/ui/Controls'
import { BackButton } from '../../components/navigation/Navigation'
import { LanguageSwitcher } from '../../components/navigation/LanguageSwitcher'
import notebook from '../../assets/assessment/notebook.jpg'
import { useAssessment } from './useAssessment'

export function AssessmentIntroPage() {
  const { t } = useTranslation('assessment')
  const navigate = useNavigate()
  const { session, update } = useAssessment()
  return (
    <OnboardingLayout
      header={
        <header className="flex items-center justify-between gap-2">
          <BackButton onBack={() => navigate('/child/setup')} />
          <span className="text-center text-label-md text-light-on-surface-variant">
            {t('intro')}
          </span>
          <LanguageSwitcher compact />
        </header>
      }
      footer={
        <div className="grid gap-gutter-sm pb-gutter-sm">
          <p className="text-center text-label-sm text-light-on-surface-variant">
            {t('temporary')}
          </p>
          <Button
            onClick={() => {
              update({ paused: false })
              navigate('/assessment/questions')
            }}
          >
            {t(session.paused ? 'resume' : 'start')}
          </Button>
        </div>
      }
    >
      <section className="my-auto flex flex-col items-center gap-gutter-lg px-gutter-xs text-center">
        <div className="w-full max-w-xs overflow-hidden rounded-xl border border-white/80 bg-white/65 p-gutter-sm shadow-panel backdrop-blur-md">
          <img
            src={notebook}
            className="h-56 w-full rounded-lg object-cover"
            alt={t('image')}
          />
        </div>
        <div className="grid max-w-sm gap-gutter-sm">
          <h1 className="font-headline text-headline-lg text-balance">
            {t('title')}
          </h1>
          <p className="text-body-lg leading-relaxed text-pretty text-light-on-surface-variant">
            {t('body')}
          </p>
        </div>
      </section>
    </OnboardingLayout>
  )
}
