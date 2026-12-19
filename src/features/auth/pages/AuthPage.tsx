import { useNavigate, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { OnboardingLayout } from '../../../layouts/OnboardingLayout'
import { BackButton } from '../../../components/navigation/Navigation'
import { NumuLogo } from '../../../components/branding/NumuLogo'
import { Button, Tabs } from '../../../components/ui/Controls'
import { TextField, PasswordField } from '../../../components/forms/Fields'
import google from '../../../assets/onboarding/google.svg'

export function AuthPage() {
  const { t } = useTranslation('onboarding')
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const login = params.get('mode') === 'login'
  // Stitch prototype navigation only. No credentials are read, sent or saved.
  const next = () => navigate('/child/setup', { state: { login } })
  return (
    <OnboardingLayout
      header={
        <header className="flex items-center justify-between">
          <BackButton onBack={() => navigate('/')} />
          <NumuLogo />
          <span className="w-11" />
        </header>
      }
      footer={
        <p className="pt-gutter-md text-center text-label-sm text-light-on-surface-variant">
          {t('privacy')}
        </p>
      }
    >
      <section className="grid gap-gutter-xs">
        <h1 className="font-headline text-headline-lg">{t('greeting')}</h1>
        <p className="text-body-md text-light-on-surface-variant">
          {t('authIntro')}
        </p>
      </section>
      <div className="auth-tabs">
        <Tabs
          label={t('mode')}
          options={[t('signup'), t('login')]}
          value={login ? 1 : 0}
          onChange={(i) =>
            setParams({ mode: i ? 'login' : 'register' }, { replace: true })
          }
        />
      </div>
      <form
        className="setup-fields flex flex-col gap-gutter-md"
        onSubmit={(e) => {
          e.preventDefault()
          next()
        }}
      >
        <TextField
          label={t('email')}
          icon="mail"
          type="email"
          autoComplete="email"
          required
          placeholder="name@example.com"
        />
        <PasswordField
          label={t('common:password')}
          autoComplete={login ? 'current-password' : 'new-password'}
          required
          placeholder={t('passwordHint')}
        />
        <button
          type="button"
          aria-disabled="true"
          className="self-end text-label-md text-light-primary"
        >
          {t('forgot')}
        </button>
        <Button type="submit" className="mt-gutter-sm">
          {t(login ? 'enter' : 'create')}
        </Button>
        <div className="my-gutter-xs flex items-center gap-gutter-md text-label-sm text-light-on-surface-variant">
          <span className="h-px flex-1 bg-white/80" />
          {t('or')}
          <span className="h-px flex-1 bg-white/80" />
        </div>
        <Button variant="secondary" onClick={next}>
          <img src={google} width={20} height={20} alt="" />
          {t('google')}
        </Button>
      </form>
    </OnboardingLayout>
  )
}
