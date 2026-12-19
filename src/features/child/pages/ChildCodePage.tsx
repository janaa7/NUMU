import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate, useLocation } from 'react-router-dom'
import { OnboardingLayout } from '../../../layouts/OnboardingLayout'
import { Button, Icon } from '../../../components/ui/Controls'
import { BackButton } from '../../../components/navigation/Navigation'
import { LanguageSwitcher } from '../../../components/navigation/LanguageSwitcher'
import { sampleCode } from '../../dashboard/stitchPreview'

const instructions = [
  ['open', 'device', 'bg-sage-soft text-light-primary'],
  ['choose', 'enter', 'bg-mustard-soft text-light-tertiary'],
  ['follow', 'sync', 'bg-terracotta-soft text-light-secondary'],
]
export function ChildCodePage() {
  const { t, i18n } = useTranslation('dashboard')
  const navigate = useNavigate()
  const { state } = useLocation()
  const [feedback, setFeedback] = useState('')
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  useEffect(() => {
    if (feedback === 'copied') {
      const timer = setTimeout(() => setFeedback(''), 2500)
      return () => clearTimeout(timer)
    }
  }, [feedback])
  async function copy() {
    try {
      await navigator.clipboard.writeText(sampleCode)
      setFeedback('copied')
    } catch {
      setFeedback('manual')
    }
  }
  async function share() {
    if (typeof navigator.share !== 'function') {
      await copy()
      return
    }
    try {
      await navigator.share({ text: t('exampleCode') + ' ' + sampleCode })
    } catch (e) {
      if (!(e instanceof Error && e.name === 'AbortError'))
        setFeedback('manual')
    }
  }
  return (
    <OnboardingLayout
      header={
        <header className="flex items-center justify-between gap-2">
          <BackButton
            onBack={() =>
              navigate(
                state?.settings
                  ? '/settings'
                  : state?.dashboard
                    ? '/dashboard'
                    : '/assessment/results',
              )
            }
          />
          <h1 className="text-center font-headline text-title-lg">
            {t('title')}
          </h1>
          <LanguageSwitcher compact />
        </header>
      }
      footer={
        <div className="grid pt-gutter-sm">
          <Button onClick={() => navigate('/dashboard')}>
            {t('dashboard')}
          </Button>
        </div>
      }
    >
      <section className="flex flex-col items-center gap-gutter-md rounded-xl border-2 border-light-primary bg-white/70 p-gutter-lg text-center shadow-[0_8px_24px_rgba(0,53,84,0.07),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-md">
        <div className="flex items-center gap-1 rounded-full bg-sage-soft px-4 py-1 text-label-md text-light-primary">
          <Icon name="link" size="1rem" />
          {t('ready')}
        </div>
        <div className="w-full rounded-lg border border-white/85 bg-white/60 px-2 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
          <p
            dir="ltr"
            className="select-all font-mono text-mono-code text-light-primary tabular-nums"
          >
            {sampleCode}
          </p>
          <p className="mt-1 text-label-sm text-light-secondary">
            {t('exampleCode')}
          </p>
        </div>
        <div className="grid w-full grid-cols-2 gap-gutter-md">
          <Button onClick={copy} className="gap-1! px-2!">
            <Icon name="content_copy" size="1rem" />
            <span aria-live="polite">
              {t(feedback === 'copied' ? 'copied' : 'copy')}
            </span>
          </Button>
          <Button variant="secondary" onClick={share} className="gap-1! px-2!">
            <Icon name="share" size="1rem" />
            {t('share')}
          </Button>
        </div>
        {feedback === 'manual' && (
          <p role="status" className="text-body-md">
            {t('manual')}
          </p>
        )}
        <button
          type="button"
          disabled
          className="inline-flex items-center gap-1 text-label-md text-light-on-surface-variant"
        >
          <Icon name="refresh" size="1rem" />
          {t('regenerate')}
        </button>
      </section>
      <section className="grid gap-gutter-md">
        <h2 className="font-headline text-title-lg">{t('how')}</h2>
        <ol className="grid gap-2">
          {instructions.map(([heading, description, color], index) => (
            <li
              key={heading}
              className="flex items-center gap-4 rounded-lg border border-white/80 bg-white/60 p-4 shadow-[0_6px_18px_rgba(0,53,84,0.05),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md"
            >
              <span
                className={
                  'grid size-11 shrink-0 place-items-center rounded-full font-headline text-title-md ' +
                  color
                }
              >
                {(index + 1).toLocaleString(
                  i18n.language === 'ar' ? 'ar-EG' : 'en',
                )}
              </span>
              <div className="grid gap-1">
                <h3 className="font-headline text-title-md">{t(heading!)}</h3>
                <p className="text-body-md text-light-on-surface-variant">
                  {t(description!, { code: '\u2066' + sampleCode + '\u2069' })}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </OnboardingLayout>
  )
}
