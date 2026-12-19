import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate } from 'react-router-dom'
import { OnboardingLayout } from '../../../layouts/OnboardingLayout'
import { BackButton } from '../../../components/navigation/Navigation'
import { Button, Icon } from '../../../components/ui/Controls'
import {
  NumberStepper,
  TextArea,
  TextField,
} from '../../../components/forms/Fields'
import girl from '../../../assets/onboarding/girl.jpg'
import boy from '../../../assets/onboarding/boy.jpg'

const portraits = { girl, boy }
export function ChildProfileSetupPage() {
  const { t } = useTranslation('onboarding')
  const navigate = useNavigate()
  const { state } = useLocation()
  const [age, setAge] = useState(6)
  const [gender, setGender] = useState('girl')
  const [avatar, setAvatar] = useState('girl')
  const [photo, setPhoto] = useState('')
  const picker = useRef<HTMLInputElement>(null)
  useEffect(
    () => () => {
      if (photo) URL.revokeObjectURL(photo)
    },
    [photo],
  )
  return (
    <OnboardingLayout
      header={
        <header className="grid gap-gutter-md">
          <div className="flex items-center justify-between">
            <BackButton
              onBack={() =>
                navigate(
                  state?.settings
                    ? '/settings'
                    : state?.login
                      ? '/auth?mode=login'
                      : '/auth?mode=register',
                )
              }
            />
            <span className="glass rounded-full px-gutter-md py-gutter-xs text-label-md text-light-primary">
              {t('step')}
            </span>
          </div>
          <div
            className="grid grid-cols-4 gap-gutter-xs"
            role="img"
            aria-label={t('progress')}
          >
            <span className="h-2 rounded-full bg-light-primary" />
            <span className="h-2 rounded-full bg-light-primary" />
            <span className="h-2 rounded-full bg-light-primary-container" />
            <span className="h-2 rounded-full border border-white/70 bg-white/55" />
          </div>
        </header>
      }
      footer={
        <div className="pt-gutter-md">
          <Button
            className="w-full"
            onClick={() => navigate('/assessment/intro')}
          >
            {t('save')}
          </Button>
        </div>
      }
    >
      <section className="grid gap-gutter-xs">
        <h1 className="font-headline text-headline-lg">{t('child')}</h1>
        <p className="text-body-md text-light-on-surface-variant">
          {t('details')}
        </p>
      </section>
      <div className="setup-fields grid gap-gutter-lg">
        <TextField
          label={t('childName')}
          placeholder={t('nameHint')}
          autoComplete="off"
        />
        <fieldset>
          <legend className="mb-gutter-xs text-label-md">{t('gender')}</legend>
          <div className="grid grid-cols-2 gap-gutter-md">
            {Object.entries(portraits).map(([key, src]) => (
              <button
                type="button"
                key={key}
                aria-pressed={gender === key}
                onClick={() => setGender(key)}
                className="gender-option flex flex-col items-center gap-gutter-sm rounded-lg border border-white/80 bg-white/50 p-gutter-md font-headline text-title-md backdrop-blur-md hover:bg-white/70 aria-pressed:border-2 aria-pressed:border-light-primary aria-pressed:bg-white/75 aria-pressed:text-light-primary"
              >
                <img
                  src={src}
                  alt=""
                  className="size-16 rounded-full border border-white/80 object-cover"
                />
                {t(key)}
              </button>
            ))}
          </div>
        </fieldset>
        <section className="grid gap-gutter-xs">
          <span className="text-label-md">{t('age')}</span>
          <div className="age-picker glass rounded-lg px-gutter-md py-gutter-sm">
            <NumberStepper
              label={t('age')}
              min={2}
              max={12}
              unit={t('years')}
              value={age}
              onChange={setAge}
            />
          </div>
        </section>
        <section className="grid gap-gutter-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="text-label-md">{t('avatar')}</span>
            <button
              type="button"
              className="shrink-0 text-label-sm text-light-primary hover:underline"
              onClick={() => picker.current?.click()}
            >
              {t('upload')}
            </button>
            <input
              ref={picker}
              type="file"
              hidden
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file?.type.startsWith('image/')) {
                  setPhoto(URL.createObjectURL(file))
                  setAvatar('photo')
                }
                e.target.value = ''
              }}
            />
          </div>
          <div
            role="group"
            aria-label={t('avatar')}
            className="grid grid-cols-4 gap-gutter-sm"
          >
            {(['girl', 'boy', 'plant', 'sun'] as const).map((key) => (
              <button
                type="button"
                key={key}
                aria-label={t(key)}
                aria-pressed={avatar === key}
                onClick={() => setAvatar(key)}
                className={
                  'avatar-option flex items-center justify-center rounded-lg border border-white/80 p-gutter-xs backdrop-blur-md aria-pressed:border-2 aria-pressed:border-light-primary ' +
                  (key === 'plant' || key === 'sun'
                    ? 'bg-mustard-soft/80 text-light-secondary hover:bg-mustard-soft'
                    : 'bg-white/55 hover:bg-white/75 aria-pressed:bg-white/75')
                }
              >
                {key === 'girl' || key === 'boy' ? (
                  <img
                    src={portraits[key]}
                    alt=""
                    className="size-12 rounded-full object-cover"
                  />
                ) : (
                  <Icon name={key === 'plant' ? 'potted_plant' : 'wb_sunny'} />
                )}
              </button>
            ))}
            {photo && (
              <button
                type="button"
                className="avatar-option rounded-lg border border-white/80 p-1 aria-pressed:border-2 aria-pressed:border-light-primary"
                aria-pressed={avatar === 'photo'}
                onClick={() => setAvatar('photo')}
              >
                <img
                  className="mx-auto size-12 rounded-full object-cover"
                  src={photo}
                  alt={t('upload')}
                />
              </button>
            )}
          </div>
        </section>
        <TextArea label={t('notes')} rows={2} placeholder={t('notesHint')} />
      </div>
    </OnboardingLayout>
  )
}
