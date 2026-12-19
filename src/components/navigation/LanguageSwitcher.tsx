import { useTranslation } from 'react-i18next'
import { selectLanguage } from '../../i18n'

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { i18n, t } = useTranslation('common')
  const target = i18n.language === 'ar' ? 'en' : 'ar'
  return (
    <div className="flex flex-wrap items-center justify-center gap-gutter-md font-label text-label-lg">
      {!compact && <span>{t('language')}</span>}
      <button
        type="button"
        aria-label={t('switchLanguage')}
        className={
          compact
            ? 'glass rounded-full px-3 py-2 text-label-md text-light-primary'
            : 'cursor-pointer rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-3 shadow-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary'
        }
        onClick={() => void selectLanguage(target)}
      >
        <span
          lang={target}
          dir={i18n.dir(target)}
          className={
            target === 'ar'
              ? "font-['IBM_Plex_Sans_Arabic']"
              : "font-['IBM_Plex_Sans']"
          }
        >
          {target === 'ar' ? 'العربية' : 'English'}
        </span>
      </button>
    </div>
  )
}
