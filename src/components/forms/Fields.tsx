import { useId, useState, type ComponentProps, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Icon, IconButton } from '../ui/Controls'

type Field = { label: string; error?: string }
export function FormError({
  id,
  children,
}: {
  id: string
  children: ReactNode
}) {
  return (
    <span role="alert" id={id} className="text-body-md text-light-error">
      {children}
    </span>
  )
}
function useField({ label, error }: Field, id?: string) {
  const uid = useId()
  const key = id ?? uid
  return {
    title: (
      <label htmlFor={key} className="text-label-lg">
        {label}
      </label>
    ),
    attrs: {
      id: key,
      'aria-invalid': !!error,
      'aria-describedby': error ? key + '-error' : undefined,
    },
    message: error && <FormError id={key + '-error'}>{error}</FormError>,
  }
}
type Input = Field &
  ComponentProps<'input'> & { icon?: string; action?: ReactNode }
export function TextField({ label, error, id, icon, action, ...props }: Input) {
  const field = useField({ label, error }, id)
  return (
    <div className="grid gap-gutter-sm">
      {field.title}
      <div className="relative flex items-center">
        {icon && (
          <span className="pointer-events-none absolute start-3 z-10 flex text-light-on-surface-variant">
            <Icon name={icon} />
          </span>
        )}
        <input
          {...props}
          {...field.attrs}
          className={
            'field ' + (icon ? 'ps-10 ' : '') + (action ? 'pe-14' : '')
          }
        />
        {action && (
          <div className="absolute end-0 text-light-on-surface-variant hover:text-light-on-surface">
            {action}
          </div>
        )}
      </div>
      {field.message}
    </div>
  )
}
export function PasswordField(props: Input) {
  const [show, setShow] = useState(false)
  const { t } = useTranslation()
  return (
    <TextField
      {...props}
      icon="lock"
      type={show ? 'text' : 'password'}
      action={
        <IconButton
          plain
          disabled={props.disabled}
          icon={show ? 'visibility_off' : 'visibility'}
          label={t(show ? 'hide' : 'show')}
          onClick={() => setShow(!show)}
        />
      }
    />
  )
}
export function TextArea({
  label,
  error,
  id,
  ...props
}: Field & ComponentProps<'textarea'>) {
  const field = useField({ label, error }, id)
  return (
    <div className="grid gap-gutter-sm">
      {field.title}
      <textarea {...props} {...field.attrs} className="field" />
      {field.message}
    </div>
  )
}
export function RadioCard({
  label,
  ...props
}: { label: string } & ComponentProps<'input'>) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-white/80 bg-white/60 p-gutter-md font-headline text-title-lg shadow-[0_6px_18px_rgba(0,53,84,0.05),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md hover:border-light-primary has-checked:border-2 has-checked:border-light-primary has-checked:bg-white/80 has-checked:text-light-primary has-checked:shadow-[0_8px_24px_rgba(0,53,84,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] has-disabled:cursor-not-allowed">
      {label}
      <span className="relative grid size-6 shrink-0 place-items-center">
        <input
          {...props}
          type="radio"
          className="peer absolute size-6 cursor-pointer appearance-none rounded-full border-2 border-light-outline checked:border-light-primary checked:bg-light-primary forced-colors:appearance-auto"
        />
        <span className="pointer-events-none relative hidden text-light-on-primary peer-checked:flex forced-colors:invisible">
          <Icon name="check" size="var(--text-label-md)" />
        </span>
      </span>
    </label>
  )
}
export function NumberStepper({
  value,
  min,
  max,
  unit,
  onChange,
  label,
}: {
  value: number
  min: number
  max: number
  unit?: string
  label: string
  onChange: (n: number) => void
}) {
  const { t, i18n } = useTranslation()
  return (
    <div
      role="group"
      aria-label={label}
      className="flex items-center justify-between gap-2"
    >
      <IconButton
        icon="remove"
        label={t('less')}
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
      />
      <output>
        {unit ? (
          <>
            <span className="font-headline text-headline-lg text-light-primary tabular-nums">
              {value}
            </span>{' '}
            <span className="text-body-md text-light-on-surface-variant">
              {unit}
            </span>
          </>
        ) : (
          value.toLocaleString(i18n.language)
        )}
      </output>
      <IconButton
        icon="add"
        label={t('more')}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      />
    </div>
  )
}
