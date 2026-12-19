import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Button, Card, Icon, Toggle } from '../../components/ui/Controls'
import { ParentLayout } from '../dashboard/ParentLayout'
import { child, sampleCode } from '../dashboard/stitchPreview'
import avatar from '../../assets/onboarding/girl.jpg'

const languages = { ar: 'العربية', en: 'English' }
const sampleEmail = 'nour.ahmed@example.com'

function SettingLabel({ icon, label }: { icon: string; label: string }) {
  return (
    <span className="flex items-center gap-gutter-sm font-headline text-title-md">
      <span className="flex text-light-primary">
        <Icon name={icon} size="1.5rem" />
      </span>
      {label}
    </span>
  )
}

function Preferences() {
  const { t, i18n } = useTranslation('settings')
  const [enabled, setEnabled] = useState(true)
  return (
    <section className="grid gap-gutter-sm">
      <h2 className="font-headline text-title-md">{t('preferences')}</h2>
      <div className="divide-y divide-white/75 overflow-hidden rounded-xl border border-white/80 bg-white/65 shadow-panel backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md p-gutter-md">
          <SettingLabel icon="translate" label={t('common:language')} />
          <div
            role="group"
            aria-label={t('common:language')}
            className="grid grid-cols-2 gap-gutter-xs rounded-md border border-white/80 bg-white/50 p-gutter-xs"
          >
            {Object.entries(languages).map(([locale, name]) => (
              <button
                type="button"
                key={locale}
                lang={locale}
                dir={i18n.dir(locale)}
                aria-pressed={i18n.language === locale}
                onClick={() => void i18n.changeLanguage(locale)}
                className="rounded-sm px-gutter-sm py-1 text-label-sm text-light-on-surface-variant aria-pressed:bg-white/90 aria-pressed:text-light-primary aria-pressed:shadow-tab"
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between gap-4 px-4 py-2">
          <SettingLabel icon="notifications" label={t('notifications')} />
          <Toggle
            compact
            checked={enabled}
            label={t('notifications')}
            onChange={setEnabled}
          />
        </div>
        {/* The export has only a #privacy placeholder. */}
        <div
          aria-disabled="true"
          role="link"
          className="flex items-center justify-between gap-4 p-4 text-light-on-surface"
        >
          <SettingLabel icon="shield" label={t('privacy')} />
          <span className="flex text-light-on-surface-variant">
            <Icon name="chevron_right" mirror size="1.5rem" />
          </span>
        </div>
      </div>
    </section>
  )
}

export function ProfileSettingsPage() {
  const { t, i18n } = useTranslation('settings')
  const navigate = useNavigate()
  const age = child.age.toLocaleString(i18n.language === 'ar' ? 'ar-EG' : 'en')
  return (
    <ParentLayout
      active="profile"
      header={
        <h1 className="mx-auto max-w-2xl pt-2 font-headline text-headline-lg">
          {t('title')}
        </h1>
      }
    >
      <div className="mx-auto grid max-w-2xl gap-gutter-lg -mt-gutter-sm">
        <Card>
          <div className="flex items-center gap-gutter-md">
            <div
              aria-hidden="true"
              className="grid size-14 shrink-0 place-items-center rounded-full bg-sage-soft font-headline text-headline-md text-light-primary"
            >
              {t('parent').charAt(0)}
            </div>
            <div className="grid min-w-0 gap-1">
              <h2 className="font-headline text-title-lg">{t('parent')}</h2>
              <bdi
                dir="ltr"
                className="text-body-md text-light-on-surface-variant"
              >
                {sampleEmail}
              </bdi>
            </div>
          </div>
        </Card>
        <section className="grid gap-gutter-sm">
          <h2 className="font-headline text-title-md">{t('children')}</h2>
          <div className="grid gap-gutter-md rounded-xl border border-white/80 bg-white/60 p-gutter-md shadow-[0_8px_24px_rgba(0,53,84,0.05),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-gutter-md">
                <img
                  className="size-12 shrink-0 rounded-full border border-light-primary object-cover"
                  src={avatar}
                  alt=""
                />
                <div className="grid">
                  <span className="font-headline text-title-md">
                    {t('dashboard:name')}
                  </span>
                  <span className="text-label-sm text-light-on-surface-variant">
                    {t('detail', { age })}:{' '}
                    <bdi dir="ltr" className="whitespace-nowrap">
                      {sampleCode}
                    </bdi>
                  </span>
                </div>
              </div>
              <Link
                to="/child/code"
                state={{ settings: true }}
                className="shrink-0 text-label-md text-light-primary hover:underline"
              >
                {t('view')}
              </Link>
            </div>
            <Button
              variant="secondary"
              className="gap-1! px-4! py-2! text-label-md!"
              onClick={() =>
                navigate('/child/setup', { state: { settings: true } })
              }
            >
              <Icon name="person_add" size="1rem" />
              {t('add')}
            </Button>
          </div>
        </section>
        <Preferences />
        <div className="grid pt-gutter-sm">
          <Button
            variant="secondary"
            className="gap-1! text-light-on-surface!"
            onClick={() => navigate('/', { replace: true })}
          >
            <Icon name="logout" mirror size="1rem" />
            {t('logout')}
          </Button>
        </div>
      </div>
    </ParentLayout>
  )
}
