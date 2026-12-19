import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Badge,
  Button,
  Avatar,
  Modal,
  Tabs,
  Card,
  Toggle,
  Icon,
} from '../components/ui/Controls'
import {
  TextField,
  TextArea,
  RadioCard,
  NumberStepper,
  PasswordField,
} from '../components/forms/Fields'
import {
  LoadingState,
  EmptyState,
  ErrorState,
  Toast,
} from '../components/feedback/Feedback'
import {
  StepIndicator,
  ProgressRing,
  ProgressBar,
} from '../components/progress/Progress'
import { LanguageSwitcher } from '../components/navigation/LanguageSwitcher'
import {
  AppHeader,
  type Destination,
} from '../components/navigation/Navigation'
import { WelcomeLayout } from '../layouts/WelcomeLayout'
import { OnboardingLayout } from '../layouts/OnboardingLayout'
import { DashboardLayout } from '../layouts/DashboardLayout'
import { NumuLogo } from '../components/branding/NumuLogo'

export function Component() {
  const { t } = useTranslation()
  const [layout, setLayout] = useState(2)
  const [active, setActive] = useState<Destination>('home')
  const [open, setOpen] = useState(false)
  const [enabled, setEnabled] = useState(true)
  const [notice, setNotice] = useState(true)
  const [step, setStep] = useState(3)
  const header = (
    <div className="grid gap-4">
      <LanguageSwitcher />
      <Tabs
        label={t('layouts')}
        options={[t('welcome'), t('onboarding'), t('dashboard')]}
        value={layout}
        onChange={setLayout}
      />
    </div>
  )
  const sample = (
    <>
      <Card>
        <div className="grid gap-4">
          <StepIndicator step={step} total={5} />
          <NumberStepper
            label={t('progress')}
            value={step}
            min={1}
            max={5}
            onChange={setStep}
          />
          <ProgressRing label={t('progress')} value={step * 20} />
          <ProgressBar label={t('progress')} value={step * 20} />
        </div>
      </Card>
      <Button onClick={() => setOpen(true)}>
        <Icon name="open_in_new" />
        {t('open')}
      </Button>
      <Modal open={open} title={t('preview')} onClose={() => setOpen(false)}>
        <Button variant="secondary" onClick={() => setOpen(false)}>
          {t('close')}
        </Button>
      </Modal>
    </>
  )
  if (layout === 0)
    return (
      <WelcomeLayout header={header} illustration={<NumuLogo />}>
        {sample}
      </WelcomeLayout>
    )
  if (layout === 1)
    return (
      <OnboardingLayout
        header={header}
        footer={
          <Button variant="secondary" onClick={() => setLayout(2)}>
            {t('dashboard')}
          </Button>
        }
      >
        <AppHeader title={t('components')} onBack={() => setLayout(0)} />
        {sample}
      </OnboardingLayout>
    )
  return (
    <DashboardLayout active={active} onNavigate={setActive} header={header}>
      <AppHeader
        title={t('components')}
        action={
          <Badge variant={active === 'home' ? 'sage' : 'warm'}>
            {t(active)}
          </Badge>
        }
      />
      <div className="grid items-start gap-gutter-md md:grid-cols-2 xl:grid-cols-3">
        <Card>
          <div className="grid gap-4">
            <TextField label={t('name')} icon="person" autoComplete="off" />
            <PasswordField label={t('password')} autoComplete="new-password" />
            <TextArea rows={2} label={t('notes')} error={t('required')} />
          </div>
        </Card>
        <div className="grid gap-4">
          <Card>
            <div className="grid gap-3">
              <Avatar name="NUMU" />
              <Toggle
                checked={enabled}
                label={t('enabled')}
                onChange={setEnabled}
              />
              <div
                role="radiogroup"
                aria-label={t('options')}
                className="grid gap-3"
              >
                <RadioCard name="choice" label={t('first')} defaultChecked />
                <RadioCard name="choice" label={t('second')} />
              </div>
            </div>
          </Card>
          {sample}
        </div>
        <Card>
          <div className="grid gap-4">
            <h2 className="text-title-lg">{t('feedback')}</h2>
            <LoadingState />
            <EmptyState>{t('empty')}</EmptyState>
            <ErrorState>{t('error')}</ErrorState>
            {notice && (
              <Toast onDismiss={() => setNotice(false)}>{t('toast')}</Toast>
            )}
            <Button disabled>{t('preview')}</Button>
            <Button variant="text" onClick={() => setLayout(0)}>
              {t('welcome')}
            </Button>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  )
}
