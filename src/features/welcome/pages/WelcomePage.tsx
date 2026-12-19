import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { WelcomeLayout } from '../../../layouts/WelcomeLayout'
import { LanguageSwitcher } from '../../../components/navigation/LanguageSwitcher'
import { Button } from '../../../components/ui/Controls'

export function WelcomePage() {
  const { t } = useTranslation('onboarding')
  const navigate = useNavigate()
  return (
    <WelcomeLayout
      header={
        <header className="flex justify-end pt-gutter-md lg:col-span-2">
          <LanguageSwitcher compact />
        </header>
      }
      illustration={
        <img
          src="/branding/logo/numu-welcome.jpeg"
          alt="NUMU — Nurture • Understand • Monitor • Unite"
          className="size-full rounded-lg object-contain bg-white"
        />
      }
      footer={
        <>
          <Button onClick={() => navigate('/auth?mode=register')}>
            {t('register')}
          </Button>
          <Button
            variant="secondary"
            onClick={() => navigate('/auth?mode=login')}
          >
            {t('login')}
          </Button>
        </>
      }
    >
      <div className="mx-auto grid max-w-xs gap-gutter-sm text-center lg:col-start-2 lg:self-end lg:mb-gutter-lg">
        <h1 className="font-headline text-display-lg-mobile text-balance">
          {t('welcome')}
        </h1>
        <p className="text-body-lg text-pretty text-light-on-surface-variant">
          {t('intro')}
        </p>
      </div>
    </WelcomeLayout>
  )
}
