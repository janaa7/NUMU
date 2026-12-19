import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { OnboardingLayout } from '../../layouts/OnboardingLayout'
import { Button } from '../../components/ui/Controls'
import { RadioCard } from '../../components/forms/Fields'
import { BackButton } from '../../components/navigation/Navigation'
import { LanguageSwitcher } from '../../components/navigation/LanguageSwitcher'
import { useAssessment } from './useAssessment'
import { questions } from './stitchPreview'

function Vine({
  step,
  total,
  label,
}: {
  step: number
  total: number
  label: string
}) {
  const x = 8 + (244 * step) / total
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={step}
      aria-valuemax={total}
      className="rounded-lg border border-white/80 bg-white/65 px-gutter-md py-gutter-sm shadow-panel backdrop-blur-md"
    >
      <svg
        viewBox="0 0 260 32"
        fill="none"
        className="h-8 w-full rtl:-scale-x-100"
        aria-hidden="true"
      >
        <path
          d="M8 20C70 20 190 20 252 20"
          stroke="#D7EAFF"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d={`M8 20 Q${x / 2} 20 ${x} 18`}
          stroke="#386386"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {x >= 36 && (
          <path
            d="M36 20C32 14 26 12 22 14C24 18 30 20 36 20Z"
            fill="#5B95C4"
          />
        )}
        {x >= 72 && (
          <path
            d="M72 19C76 12 83 10 87 12C85 17 78 19 72 19Z"
            fill="#F4C95D"
            stroke="#386386"
            strokeWidth="1.2"
          />
        )}
        {[170, 220].map(
          (cx) =>
            cx > x && <circle key={cx} cx={cx} cy="20" r="3" fill="#B8CFE5" />,
        )}
        <path d="M244 14H256L254 24H246L244 14Z" fill="#5B95C4" opacity=".45" />
        <circle
          cx={x}
          cy="18"
          r="5"
          fill="#F4C95D"
          stroke="#003554"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  )
}
export function AssessmentQuestionsPage() {
  const { t, i18n } = useTranslation('assessment')
  const navigate = useNavigate()
  const {
    session: { index, answers },
    update,
  } = useAssessment()
  const question = questions[index]!
  const last = index === questions.length - 1
  const number = new Intl.NumberFormat(i18n.language === 'ar' ? 'ar-EG' : 'en')
  const current = number.format(index + 1)
  const counter = t('counter', {
    current,
    total: number.format(questions.length),
  })
  function pause() {
    update({ paused: true })
    navigate('/assessment/intro')
  }
  return (
    <OnboardingLayout
      header={
        <header className="grid gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-2 text-label-md">
            <BackButton onBack={pause} />
            <span
              aria-live="polite"
              className="text-light-on-surface-variant tabular-nums"
            >
              {counter}
            </span>
            <button
              type="button"
              onClick={pause}
              className="text-light-primary hover:underline"
            >
              {t('pause')}
            </button>
            <LanguageSwitcher compact />
          </div>
          <Vine step={index + 1} total={questions.length} label={counter} />
        </header>
      }
      footer={
        <div className="grid grid-cols-3 gap-gutter-md pt-gutter-sm">
          <Button
            variant="secondary"
            className="px-2!"
            onClick={() => (index ? update({ index: index - 1 }) : pause())}
          >
            {t('previous')}
          </Button>
          <Button
            className="col-span-2"
            onClick={() =>
              last
                ? navigate('/assessment/results')
                : update({ index: index + 1 })
            }
          >
            {t(last ? 'finish' : 'next')}
          </Button>
        </div>
      }
    >
      <section className="my-auto grid gap-gutter-lg">
        <div className="grid gap-gutter-xs">
          <span className="text-label-md text-light-secondary">
            {t(question.category ?? 'example')}
          </span>
          <h1
            id="prompt"
            className="font-headline text-headline-lg text-balance"
          >
            {t(question.prompt, { current })}
          </h1>
        </div>
        <div
          role="radiogroup"
          aria-labelledby="prompt"
          className="grid gap-gutter-md"
        >
          {question.options.map((option) => (
            <RadioCard
              key={option}
              name="answer"
              value={option}
              checked={answers[question.id] === option}
              onChange={() =>
                update({ answers: { ...answers, [question.id]: option } })
              }
              label={t(option)}
            />
          ))}
        </div>
      </section>
    </OnboardingLayout>
  )
}
